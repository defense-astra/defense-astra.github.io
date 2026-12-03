import { useEffect, useMemo, useState } from "react";
import { Group, Mesh } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { buildVehicleModel, disposeVehicle } from "./geometry";
import { assemblies, type AssemblyKey } from "./profiles";
import type { ModelReference } from "./references";
import { publicPath } from "../publicPath";

type Exterior = ReturnType<typeof buildVehicleModel> & { source: "blender" | "fallback" };

function selectExterior(scene: Group, id: string, variant: string): Exterior {
  const selected = assemblies.map(({ key, label }) => {
    const part = scene.children.find(node => node.userData.assembly === key &&
      (key !== "mission" || node.userData.configuration === variant));
    if (!part) throw new Error(`Missing exterior assembly: ${id}/${variant}/${key}`);
    return { key, label, part };
  });
  const root = new Group();
  root.name = id + "-" + variant;
  root.userData = { equipmentId: id, variant, authoring: "Blender", scaleNote: "공개 자료를 참고한 비례 추정 외형. 실측 치수 미검증." };
  const groups = {} as Record<AssemblyKey, Group>;
  for (const { key, label, part } of selected) {
    const group = new Group();
    group.name = label;
    group.userData.assembly = key;
    group.add(part.clone(true));
    groups[key] = group;
    root.add(group);
  }
  root.traverse(node => {
    if (node instanceof Mesh) { node.castShadow = true; node.receiveShadow = true; }
  });
  return { root, groups, source: "blender" };
}

export function useExterior(id: string, variant: string, name: string, reference?: ModelReference) {
  const [asset, setAsset] = useState<{ id: string; scene: Group | null } | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let owned: Group | undefined;
    async function load() {
      const url = publicPath(`models/${encodeURIComponent(id)}/vehicle.glb`);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`Model request failed: ${response.status}`);
      const gltf = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
      if (controller.signal.aborted) { disposeVehicle(gltf.scene); return; }
      owned = gltf.scene;
      setAsset({ id, scene: owned });
    }
    void load().catch(() => {
      if (controller.signal.aborted) return;
      setAsset({ id, scene: null });
    });
    return () => { controller.abort(); if (owned) disposeVehicle(owned); };
  }, [id]);
  const exterior = useMemo(() => {
    if (asset?.id !== id) return null;
    let model: Exterior;
    try {
      if (!asset.scene) throw new Error("Unavailable exterior");
      model = selectExterior(asset.scene, id, variant);
    } catch {
      model = { ...buildVehicleModel(id, variant), source: "fallback" };
    }
    model.root.userData.sources = reference?.sources.map(source => source.url) ?? [];
    model.root.userData.referenceVariant = reference?.exactVariant ?? name;
    return model;
  }, [asset, id, variant, name, reference]);
  useEffect(() => () => {
    if (exterior?.source === "fallback") disposeVehicle(exterior.root);
  }, [exterior]);
  return exterior;
}
