"""Build editable exterior studies and compact glTF assemblies with Blender 4.5 LTS.

From the repository root, run node --import tsx scripts/blender-inputs.mjs, then
blender -b --factory-startup --python-exit-code 1 --python scripts/model-exteriors.py.
All dimensions are visual proportions inherited from the display catalogue.
"""
import json
import math
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / "node_modules/.cache/astra-silhouettes"
PROFILES = json.loads((INPUT / "profiles.json").read_text())
TAU = math.tau

# Nose break, shoulder taper, top-corner chamfer, side bays, top-coat colour.
# These artistic profiles distinguish the bodywork even with the roof layer hidden.
BODY = {
    "stryker":       (.26, .77, .15, 4, "706e50"),
    "boxer":         (.23, .83, .19, 4, "73795f"),
    "patria-amv":    (.28, .66, .22, 5, "727d63"),
    "vbci":          (.20, .83, .12, 4, "817b61"),
    "m1a2-abrams":   (.30, .77, .13, 7, "b3a082"),
    "leopard-2a7":   (.25, .89, .11, 6, "617064"),
    "challenger-3":  (.27, .75, .15, 6, "697068"),
    "leclerc-xlr":   (.22, .81, .10, 6, "827767"),
    "t90m":          (.24, .81, .15, 6, "737654"),
    "m2a2-bradley":  (.27, .82, .10, 5, "ad9977"),
    "cv90":          (.31, .72, .17, 5, "6c765c"),
    "puma-ifv":      (.26, .79, .18, 5, "74765f"),
    "gepard":        (.23, .86, .14, 6, "68715c"),
    "caesar-8x8":    (.16, .88, .09, 3, "777a60"),
    "m113":          (.23, .96, .05, 3, "7b8063"),
}


def linear(rgb):
    return tuple(((int(rgb[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))


def coat(name, color, metal, roughness):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = roughness
    return mat


def palette(hex_code):
    paint = linear(hex_code)
    specs = {
        "paint": (paint, .18, .63), "panel": (tuple(c * .78 for c in paint), .16, .69),
        "edge": (tuple(c * 1.25 for c in paint), .23, .51),
        "rubber": (linear("2c3030"), .02, .88), "tread": (linear("373a39"), .04, .8),
        "dark": (linear("252d30"), .30, .58), "steel": (linear("666964"), .65, .48),
        "glass": (linear("435f66"), .33, .20), "lamp": (linear("dfd7bc"), .16, .24),
        "red": (linear("aa483e"), .13, .38), "white": (linear("dcd9cb"), .12, .62),
        "canvas": (tuple(c * .66 for c in paint), .01, .94),
    }
    return {k: coat("Studio / " + k, *params) for k, params in specs.items()}


def assembly(name, key):
    obj = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(obj)
    obj.empty_display_size = .18
    obj["assembly"] = key
    return obj


class Surface:
    """Accumulate disconnected editable mesh islands in an assembly by material."""
    def __init__(self, parent, mats):
        self.parent, self.mats = parent, mats
        self.batches = {}

    def mesh(self, material, vertices, faces, smooth=False):
        verts, polys, smoothing = self.batches.setdefault(material, ([], [], []))
        offset = len(verts)
        verts.extend(vertices)
        polys.extend(tuple(offset + i for i in face) for face in faces)
        smoothing.extend([smooth] * len(faces))

    def loft(self, rings, material, smooth=False, capped=True):
        n = len(rings[0])
        faces = [(j*n+i, j*n+(i+1)%n, (j+1)*n+(i+1)%n, (j+1)*n+i)
                 for j in range(len(rings)-1) for i in range(n)]
        if capped:
            faces.extend([tuple(reversed(range(n))), tuple(range((len(rings)-1)*n, len(rings)*n))])
        self.mesh(material, [v for ring in rings for v in ring], faces, smooth)

    def box(self, center, sizes, mat, angle=0):
        x, y, z = center
        a, b, c = (s / 2 for s in sizes)
        cs, sn = math.cos(angle), math.sin(angle)
        rings = [[(x + dx*cs - dz*sn, y+dy, z+dx*sn + dz*cs)
                  for dx, dy in [(-a,-b),(a,-b),(a,b),(-a,b)]] for dz in (-c,c)]
        self.loft(rings, mat)

    def wheel_section(self, x, y, z, profile, mat, facets=40, smooth=True):
        # The profile is a closed radial cross-section around the wheel axle.
        rings = [[(x+r*math.cos(i*TAU/facets), y+d, z+r*math.sin(i*TAU/facets))
                  for i in range(facets)] for d,r in [*profile, profile[0]]]
        self.loft(rings, mat, smooth, capped=False)

    def finish(self):
        for key, (verts, faces, smoothing) in self.batches.items():
            mesh = bpy.data.meshes.new(self.parent.name + " / " + key)
            mesh.from_pydata(verts, [], faces)
            mesh.materials.append(self.mats[key])
            mesh.polygons.foreach_set("use_smooth", smoothing)
            mesh.update()
            obj = bpy.data.objects.new(mesh.name, mesh)
            bpy.context.scene.collection.objects.link(obj)
            obj.parent = self.parent
            # Orient each separate closed shell consistently after mirrored placements.
            bm = bmesh.new()
            bm.from_mesh(mesh)
            bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.00002)
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
            bm.to_mesh(mesh)
            bm.free()


def body_ring(x, half, bottom, top, chamfer):
    shoulder = min(chamfer * 1.55, (top-bottom)*.32)
    return [(x,y,z) for y,z in [(-half*.78,bottom),(half*.78,bottom),
            (half,bottom+(top-bottom)*.26),(half,top-shoulder),(half-chamfer,top),
            (-half+chamfer,top),(-half,top-shoulder),(-half,bottom+(top-bottom)*.26)]]


def side_panel(layer, x, y, z, length, height, side, mat, thick=.065):
    a, b = length/2, height/2
    bevel = min(.12, b*.45)
    outline = [(-a+bevel,-b),(a-bevel,-b),(a,-b+bevel),(a,b-bevel*.6),
               (a-bevel*.6,b),(-a+bevel*.6,b),(-a,b-bevel*.6),(-a,-b+bevel)]
    layer.loft([[(x+dx*s, y+side*d, z+dz*s) for dx,dz in outline]
                for d,s in [(0,.97),(thick*.7,1),(thick,.98)]], mat)


def deck_fittings(trim, identity, length, width, roof, lower, nose):
    """Sit the panel seams, stepped bezels and grab loops on the actual sloped surface."""
    start=(.5-nose)*length
    run=.465*length-start
    slope=(lower+(roof-lower)*.57-roof)/run
    angle=math.atan(slope)
    def item(t,y,l,w,h,mat,lift=0):
        x=start+t*run
        trim.box((x,y,roof+(x-start)*slope+lift+h*.49),(l,w,h),mat,angle)
    wheeled=identity in ("boxer","stryker","patria-amv","vbci")
    for side in (-1,1):
        y=side*width*.32
        item(.62,y,.32,.40,.065,"dark")
        item(.62,y,.28,.34,.09,"panel",.036)
        item(.655,y,.18,.26,.035,"glass",.12)
        item(.70,y,.064,.22,.035,"lamp",.137)
        for offset in (-.16,.16):
            item(.62,y+offset,.32,.028,.055,"edge",.104)
        for t in (.18,.30):
            item(t,side*width*.30,.06,.045,.079,"steel")
        item(.24,side*width*.30,run*.12+.07,.035,.03,"edge",.069)
    if wheeled or identity=="m113":
        lateral=-width*.13
        item(.37,lateral,run*.58,width*.29,.024,"dark")
        item(.37,lateral,run*.56,width*.28,.026,"panel",.024)
        for n in range(8):
            item(.17+n*.057,lateral,run*.018,width*.235,.03,"edge",.051)
        item(.44,width*.15,run*.62,width*.17,.02,"panel")
        item(.44,width*.15,run*.59,width*.16,.017,"paint",.018)
    else:
        for s in (-1,1):
            item(.59,s*width*.15,run*.55,width*.19,.02,"panel")
            item(.59,s*width*.15,run*.52,width*.18,.022,"paint",.018)


def roof_luggage(trim, x, y, roof):
    # A softly rounded rolled canvas cover with folded ends and two bindings.
    profile=[(-.43,.065),(-.395,.105),(-.34,.135),(-.22,.127),
             (-.14,.136),(.02,.127),(.12,.135),(.27,.128),(.39,.108),(.43,.06)]
    rings=[]
    for dx,r in profile:
        rings.append([(x+dx,y+r*math.cos(i*TAU/16),roof+.122+r*.84*math.sin(i*TAU/16)) for i in range(16)])
    trim.loft(rings,"canvas",smooth=True)
    for dx in (-.21,.22):
        trim.loft([[(x+dx+e,y+.135*math.cos(i*TAU/16),roof+.122+.115*math.sin(i*TAU/16))
                    for i in range(16)] for e in (-.024,.024)],"dark")


def truck_body(hull, trim, p):
    hull.box((0,0,1.06),(10.15,1.48,.37),"dark")
    hull.box((-1.05,0,1.42),(6.98,2.44,.19),"panel")
    stations = [(1.92,1.19,1.48,3.12),(2.08,1.28,1.44,3.19),
                (3.99,1.26,1.44,3.19),(4.53,1.2,1.52,3.01),(4.77,1.1,1.59,2.02)]
    hull.loft([body_ring(*v,.12) for v in stations], "paint")
    for s in (-1,1):
        # Glazing laid directly on the sloped cab front, with a central mullion.
        for mat,span,top,bottom,offset in [("dark",.50,2.98,2.32,.012),("glass",.455,2.93,2.38,.025)]:
            outline=[(s*.55-span,bottom),(s*.55+span,bottom),
                     (s*.55+span,top),(s*.55-span,top)]
            trim.loft([[(4.53+(3.01-z)*.24/.99+offset+d,y,z) for y,z in outline]
                       for d in (0,.018)],mat)
        side_panel(trim,3.38,s*1.278,2.35,1.36,1.38,s,"panel",.035)
        side_panel(trim,3.44,s*1.315,2.74,1.14,.55,s,"dark",.024)
        side_panel(trim,3.44,s*1.343,2.74,1.035,.46,s,"glass",.018)
        trim.box((2.96,s*1.337,2.30),(.21,.045,.045),"steel")
        for x in (-3.54,-.22,1.0):
            side_panel(hull,x,s*.98,1.85,1.0,.65,s,"panel",.27)
            trim.box((x,s*1.27,2.04),(.19,.035,.045),"steel")
        trim.box((3.39,s*1.27,2.31),(.22,.06,.04),"dark")
        trim.box((3.66,s*1.31,1.54),(1.26,.24,.07),"panel")
        trim.box((4.78,s*.82,1.82),(.08,.38,.21),"dark")
        trim.box((4.83,s*.82,1.82),(.03,.29,.12),"lamp")
    hull.box((4.86,0,1.44),(.24,2.5,.22),"panel")
    for i in range(7):
        trim.box((4.66,0,1.86+i*.055),(.13,1.24,.024),"dark")


def body(hull, trim, identity, p):
    length, width, roof = (p[k] for k in ("length","width","roof"))
    family = p["family"]
    if family == "truck":
        truck_body(hull,trim,p)
        return
    nose, taper, chamfer, bays, _ = BODY[identity]
    lower = .79 if family=="wheeled" else .68
    # Ruled cross-sections form a continuous glacis, shoulder and lower body.
    stations = [(-.5,.89,lower+.17,roof-.13),(-.465,.97,lower,roof),
                (.04,.98,lower,roof),(.5-nose,.94,lower,roof),
                (.465,taper,lower+.09,lower+(roof-lower)*.57),
                (.5,taper*.86,lower+.18,lower+(roof-lower)*.46)]
    hull.loft([body_ring(x*length,width*.5*w,bot,top,chamfer) for x,w,bot,top in stations],"paint")
    deck_fittings(trim,identity,length,width,roof,lower,nose)
    if identity=="boxer":
        hull.loft([body_ring(x*length,width*w,.98,roof+.065,.18)
                   for x,w in [(-.499,.43),(-.465,.49),(.075,.485),(.11,.43)]],"panel")
    deck=roof+(.065 if identity=="boxer" else 0)
    roof_luggage(trim,-length*.32,-width*.31,deck)
    if family in ("wheeled","carrier"):
        # Paired hinged lids with an inset lip along the rear roof.
        for s in (-1,1):
            trim.box((-length*.27,s*width*.139,deck+.04),(length*.20,width*.23,.08),"dark")
            trim.box((-length*.27,s*width*.139,deck+.09),(length*.195,width*.224,.035),"paint")
            for dx in (-.057,.057):
                trim.box((length*(-.27+dx),s*width*.243,deck+.124),(.17,.08,.05),"edge")
            trim.box((-length*.22,s*width*.085,deck+.13),(.14,.04,.034),"steel")
    for s in (-1,1):
        if identity=="m113":
            trim.box((-length*.08,s*width*.478,roof-.12),(length*.64,.06,.06),"edge")
            for i in range(3):
                side_panel(trim,-length*.33+i*.72,s*width*.47,roof-.39,.55,.32,s,"canvas")
        else:
            start,end = (-.43,.11) if identity=="boxer" else (-.43,.30)
            pitch=(end-start)*length/bays
            tracked = family!="wheeled"
            level = 1.32 if family in ("tank","radar") else roof-(.37 if tracked else .43)
            height = .48 if family=="tank" else min(.70,max(.36,roof-1.26))
            for i in range(bays):
                x=start*length + (i+.5)*pitch
                y=s*(width*(.5 if tracked else .485))
                side_panel(hull,x,y,level,pitch-.025,height,s,"panel" if i%3==0 else "paint")
                for dx in (-.35,.35):
                    trim.box((x+dx*pitch,y+s*.071,level+height*.28),(.047,.02,.042),"edge")
                trim.box((x,y+s*.078,level+height*.46),(pitch*.43,.033,.032),"edge")
                if i%2==0:
                    side_panel(trim,x,y+s*.067,level-.018,pitch*.75,height*.70,s,"panel",.025)
                    for dx in (-.24,.24):
                        trim.box((x+pitch*dx,y+s*.105,level+.025),(.06,.035,.085),"steel")
        if family in ("tank","radar","ifv"):
            for n in range(6):
                bay=length*.135
                x=length*(-.379+n*.136)
                hull.box((x,s*width*.43,1.58),(bay,width*.23,.095),"panel")
                trim.box((x,s*width*.445,1.64),(bay*.94,width*.18,.036),"paint")
            # Canvas bundles on the back corners give the bins a softer silhouette.
            side_panel(trim,-length*.38,s*width*.39,roof+.10,.69,.24,s,"canvas",.18)
            for dx in (-.21,.21):
                trim.box((-length*.38+dx,s*(width*.39+.08),roof+.225),(.05,.19,.035),"dark")
        # Twin rear reflectors in recessed bezels, plus rear step.
        trim.box((-length*.501,s*width*.33,1.18),(.09,.24,.15),"dark")
        trim.box((-length*.51,s*width*.33,1.18),(.04,.18,.09),"red")
    if family in ("wheeled","ifv","carrier"):
        trim.box((-length*.51,0,.91),(.20,width*.55,.07),"steel")
    if identity=="challenger-3":
        for s in (-1,1):
            trim.wheel_section(-length*.51,s*.85,1.59,[(-.36,.23),(-.34,.30),(.34,.30),(.36,.23),(.36,.01),(-.36,.01)],"panel")


def wheels(run, x, y, z, radius, half, s, tire):
    r=radius
    if tire:
        # Crown and sidewall are turned surfaces; the tread changes direction at the centre.
        profile=[(-half*.95,r*.52),(-half*1.04,r*.74),(-half*.94,r*.87),
                 (-half*.62,r*.966),(0,r*.98),(half*.62,r*.966),
                 (half*.94,r*.87),(half*1.04,r*.74),(half*.95,r*.52)]
        run.wheel_section(x,y,z,profile,"rubber",48)
        for k in range(32):
            for side in (-1,1):
                a=TAU*(k+(.28 if side<0 else 0))/32
                # Each lug follows the crown with a shallow diagonal shoulder.
                rings=[]
                for dy,shift,depth in [(.04,.0,.994),(.58,.028,1.0),(.94,.055,.91)]:
                    ring=[]
                    for ang,h in [(-.054,-.018),(.054,-.018),(.054,.016),(-.054,.016)]:
                        t=a+ang+shift
                        ring.append((x+(r*depth+h)*math.cos(t),y+side*dy*half,z+(r*depth+h)*math.sin(t)))
                    rings.append(ring)
                run.loft(rings,"tread")
    else:
        run.wheel_section(x,y,z,[(-half,r*.72),(-half,r*.95),(-half*.84,r),
                          (half*.84,r),(half,r*.95),(half,r*.72)],"rubber",32)
    face=y+s*half
    rim=r*(.58 if tire else .83)
    run.wheel_section(x,face,z,[(s*d,rim*rr) for d,rr in
                      [(-.06,.03),(-.06,.99),(.03,1),(.052,.91),(.016,.76),(.002,.65),(.052,.52),(.065,.04)]],"paint",32)
    run.wheel_section(x,face+s*.04,z,[(s*d,rim*rr) for d,rr in
                      [(0,.03),(0,.39),(.047,.38),(.076,.30),(.08,.025)]],"panel",20)
    for k in range(8):
        a=k*TAU/8
        run.wheel_section(x+math.cos(a)*rim*.60,face+s*.02,z+math.sin(a)*rim*.60,
                          [(0,.005),(0,.027),(s*.037,.024),(s*.037,.004)],"steel",6,False)


def track(run, length, width, side, count):
    span=length*.5-.78
    y=side*(width*.5-.20)
    end=.48
    def point(t):
        # Parallel lower and upper runs connected by continuous return arcs.
        arc=math.pi*end
        if t<2*span: return (-span+t,1.13,0)
        t-=2*span
        if t<arc:
            a=t/end
            return (span+end*math.sin(a),.65+end*math.cos(a),-a)
        t-=arc
        if t<2*span: return (span-t,.17,math.pi)
        a=(t-2*span)/end
        return (-span-end*math.sin(a),.65-end*math.cos(a),math.pi-a)
    perimeter=4*span+TAU*end
    n=round(perimeter/.21)
    path=[point(i*perimeter/n) for i in range(n)]
    rings=[]
    for x,z,a in path:
        rings.append([(x-math.sin(a)*h,y+dy,z+math.cos(a)*h)
                      for dy,h in [(-.25,-.045),(.25,-.045),(.25,.04),(-.25,.04)]])
    run.loft([*rings,rings[0]],"dark",capped=False)
    for x,z,a in path:
        run.box((x,y,z),(.185,.59,.095),"steel",a)
        run.box((x-math.sin(a)*.055,y,z+math.cos(a)*.055),(.13,.41,.045),"tread",a)
    for i in range(count):
        wheels(run,-span+.32+i*(2*span-.64)/(count-1),y,.62,.415,.215,side,False)
    for x in (-span-.12,span+.12):
        wheels(run,x,y,.72,.315,.205,side,False)


def chassis(p, id_, mats):
    hull=Surface(assembly("Bodywork","hull"),mats)
    run=Surface(assembly("Undercarriage","running"),mats)
    trim=Surface(assembly("Exterior fittings","details"),mats)
    body(hull,trim,id_,p)
    width=p["width"]
    for side in (-1,1):
        if p["family"] in ("wheeled","truck"):
            axles = ([-3.8,-2.3,2.15,3.65] if p["family"]=="truck" else
                     [x*p["length"] for x in (-.355,-.145,.145,.355)])
            for x in axles:
                y=side*(width*.5-.09)
                wheels(run,x,y,.71,.64,.235,side,True)
                # Folded three-facet fender and a hanging rubber flap.
                for dx,z,a in [(-.59,1.33,.46),(0,1.46,0),(.59,1.33,-.46)]:
                    hull.box((x+dx,y,z),(.37 if dx else .90,.54,.075),"panel",a)
                trim.box((x-.76,y,.97),(.052,.45,.53),"rubber",-.09)
        else:
            track(run,p["length"],width,side,p["wheels"])
    for surface in (hull,run,trim):
        surface.finish()
    return trim.parent


def refine(obj, mats):
    # Weld the source triangles, dissolve planar diagonals and soften exposed edges.
    mesh=obj.data
    name=mesh.materials[0].name.split(".")[0]
    mesh.materials[0]=mats.get(name,mats["paint"])
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.00005)
    bmesh.ops.dissolve_limit(bm,angle_limit=.001,verts=bm.verts[:],edges=bm.edges[:])
    bm.to_mesh(mesh)
    bm.free()
    bevel=obj.modifiers.new("Edge highlights","BEVEL")
    bevel.width=.019 if name in ("paint","panel","edge") else .006
    bevel.segments=2
    normals=obj.modifiers.new("Planar face normals","WEIGHTED_NORMAL")
    normals.keep_sharp=True


def build(id_, p):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats=palette(BODY[id_][-1])
    trim=chassis(p,id_,mats)
    choices=[]
    for choice in p["choices"]:
        before=set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(INPUT/f"{id_}--{choice}.glb"))
        imported=set(bpy.data.objects)-before
        for obj in imported:
            if obj.type=="MESH":
                refine(obj,mats)
        for obj in imported:
            if obj.get("assembly")=="details":
                for child in list(obj.children):
                    child.parent=trim
                bpy.data.objects.remove(obj,do_unlink=True)
            elif obj.get("assembly")=="mission":
                obj.name="Roof / "+choice
                obj["configuration"]=choice
                choices.append(obj)
    out=ROOT/"public/models"/id_
    out.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(out/"vehicle.glb"),export_extras=True,
                              export_apply=True,export_texcoords=False,export_yup=True)
    for obj in choices:
        if obj["configuration"]!="base":
            for child in [obj,*obj.children_recursive]:
                child.hide_set(True)
                child.hide_render=True
    bpy.ops.object.select_all(action="DESELECT")
    # Open the source in a front-quarter view, with the default outfit visible.
    for area in bpy.context.screen.areas:
        if area.type=="VIEW_3D":
            space=area.spaces.active
            space.overlay.show_overlays=False
            space.shading.color_type="MATERIAL"
            space.region_3d.view_rotation=Vector((-1.1,1.4,-.75)).to_track_quat("-Z","Y")
            space.region_3d.view_distance=p["length"]*1.55
            space.region_3d.view_location=(0,0,p["roof"]*.7)
    source=ROOT/"blender/exteriors"
    source.mkdir(parents=True,exist_ok=True)
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(source/f"{id_}.blend"),compress=True)
    print("EXTERIOR",id_,len(choices),(out/"vehicle.glb").stat().st_size,flush=True)


selected = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else PROFILES
for identity in selected:
    build(identity, PROFILES[identity])
