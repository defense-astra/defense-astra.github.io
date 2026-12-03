import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

// Pass the base URL of a running public build, e.g. http://127.0.0.1:4188/versions/v8/.
const base = new URL(process.argv[2]);
const equipment = JSON.parse(readFileSync("public/data/equipment.json", "utf8"));
const variants = JSON.parse(readFileSync("public/data/variants.json", "utf8"));
const excluded = new Set(["abrams-sepv4-cancelled", "leopard-2a8", "vbci-mkii"]);
const folder = process.env.EXTERIOR_QA_DIR ?? "node_modules/.cache/exterior-qa";
mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
const errors = [];
const checks = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const models = [];
  page.on("request", request => {
    if (request.url().endsWith("/vehicle.glb")) models.push(request.url());
  });
  page.on("pageerror", error => errors.push(error.message));
  // External editorial photos are independently hosted; exercise local UI and model requests.
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.protocol.startsWith("http") && url.origin !== base.origin ? route.abort() : route.continue();
  });
  for (const item of equipment) {
    await page.goto(new URL("equipment/" + item.id + "/", base).href, { waitUntil: "domcontentloaded" });
    const section = page.locator("#vehicle-3d");
    const stage = section.locator(".model-stage");
    await stage.scrollIntoViewIfNeeded();
    const select = section.locator(".model-variant-label select");
    const available = await select.locator("option:not(:disabled)").evaluateAll(opts => opts.map(o => o.value));
    const expected = ["base", ...variants.filter(v => v.equipmentId === item.id && !excluded.has(v.id)).map(v => v.id)];
    assert.deepEqual(available.toSorted(), expected.toSorted());
    for (const choice of available) {
      await select.selectOption(choice);
      await section.locator(`[data-model-source="blender"][data-configuration="${choice}"] canvas`).waitFor();
      await stage.scrollIntoViewIfNeeded();
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const capture = await stage.screenshot({ path: join(folder, item.id + "--" + choice + ".png") });
      assert(capture.length > 7500, item.id + "/" + choice + " screenshot too small");
      checks.push({ id: item.id, choice, screenshotBytes: capture.length });
    }
    console.log(item.id, available.length);
  }
  assert.equal(models.length, equipment.length, "A variant change re-requested its vehicle model");
  await page.goto(base.href);
  await page.locator(".search-box input").fill("Boxer");
  await page.locator(".equipment-row").filter({ hasText: "Boxer" }).first().dblclick();
  await page.waitForURL(/\/equipment\/boxer\/?(?:\?|$)/);
  await page.setViewportSize({ width: 390, height: 844 });
  const panel = page.locator("#vehicle-3d");
  const stage = panel.locator(".model-stage");
  await panel.locator(".model-variant-label select").selectOption("boxer-ambulance");
  await panel.locator('[data-model-source="blender"][data-configuration="boxer-ambulance"] canvas').waitFor();
  const box = await stage.boundingBox();
  assert(box.x >= 0 && box.x + box.width <= 391);
  await stage.scrollIntoViewIfNeeded();
  await stage.screenshot({ path: join(folder, "mobile-boxer.png") });
  await panel.getByRole("button", { name: "측면", exact: true }).click();
  await panel.getByRole("button", { name: "3D 확대" }).click();
  await panel.getByRole("button", { name: "자동 회전" }).click();
  await panel.getByRole("button", { name: "회전 멈춤" }).click();
  await panel.locator(".model-assembly-row button").first().click();
  await panel.locator(".model-part-popover").waitFor();
  await panel.locator(".model-assembly-row input").first().uncheck();
  assert.equal(await panel.locator(".model-part-popover").count(), 0);
  const downloading = page.waitForEvent("download");
  await panel.locator(".model-download").first().click();
  const download = await downloading;
  const bytes = readFileSync(await download.path());
  assert.equal(bytes.toString("ascii", 0, 4), "glTF");
  const gltf = JSON.parse(bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)));
  assert(gltf.nodes.some(n => n.extras?.authoring === "Blender" && n.extras?.variant === "boxer-ambulance"));
  assert.deepEqual([...new Set(gltf.nodes.map(n => n.extras?.assembly).filter(Boolean))].sort(), ["details","hull","mission","running"]);
  assert.deepEqual(gltf.nodes.map(n => n.extras?.configuration).filter(Boolean), ["boxer-ambulance"]);
  assert.equal(checks.length, 42);
  assert.deepEqual(errors, []);
  await page.route("**/models/boxer/vehicle.glb", route => route.fulfill({ status: 404, body: "" }));
  await page.reload();
  await panel.locator('[data-model-source="fallback"] canvas').waitFor();
  assert(await panel.getByText("Blender 모델을 불러올 수 없어", { exact: false }).isVisible());
  writeFileSync(join(folder,"verification.json"), JSON.stringify({ url: base.href, checks, mobile: box.width, downloadBytes: bytes.length, errors }, null, 2));
  console.log("PASS", checks.length, "configurations; mobile width",box.width,"complete GLB",bytes.length);
} finally {
  await browser.close();
}
