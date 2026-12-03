// Export the existing catalogue's variant-specific silhouettes for Blender.
// Run from the repository root with node --import tsx scripts/blender-inputs.mjs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { buildVehicleModel, disposeVehicle } from "../src/vehicle3d/geometry.ts";
import { unavailableVariants, vehicleProfiles } from "../src/vehicle3d/profiles.ts";

globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(buffer => { this.result = buffer; this.onloadend?.(); });
  }
};
const output = "node_modules/.cache/astra-silhouettes";
mkdirSync(output, { recursive: true });
const variants = JSON.parse(readFileSync("public/data/variants.json", "utf8"));
const profiles = {};
for (const [id, profile] of Object.entries(vehicleProfiles)) {
  const choices = ["base", ...variants.filter(v => v.equipmentId === id && !unavailableVariants.has(v.id)).map(v => v.id)];
  profiles[id] = { ...profile, choices };
  for (const choice of choices) {
    const { root, groups } = buildVehicleModel(id, choice);
    const parts = [groups.mission];
    if (choice === "base") parts.push(groups.details);
    const glb = await new GLTFExporter().parseAsync(parts, { binary: true });
    writeFileSync(`${output}/${id}--${choice}.glb`, Buffer.from(glb));
    disposeVehicle(root);
  }
}
writeFileSync(`${output}/profiles.json`, JSON.stringify(profiles));
