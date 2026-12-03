import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

// Run against the packaged or published site, including its version prefix.
const base = new URL(process.argv[2]);
const catalog = JSON.parse(readFileSync("public/data/equipment.json", "utf8"));
const records = JSON.parse(readFileSync("public/sightline-app/vehicles.json", "utf8"));
const out = process.env.REVIEW_QA_DIR ?? "node_modules/.cache/model-review-qa";
mkdirSync(out, {recursive:true});
const browser = await chromium.launch({args:["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]});
const errors = [];
const checked = [];
try {
  const page = await browser.newPage({viewport:{width:1280,height:900}});
  page.on("pageerror", err => errors.push(err.message));
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.protocol.startsWith("http") && url.origin !== base.origin ? route.abort() : route.continue();
  });
  const saved = JSON.stringify({version:2,slots:{a:"k808",b:"amv"},dual:true,docs:{}});
  await page.addInitScript(value => {
    if (!localStorage.getItem("afv-8x8-lab-v1")) localStorage.setItem("afv-8x8-lab-v1",value);
  },saved);
  const frame = page.frameLocator(".sightline-frame");
  const card = frame.locator('[data-editor="a"]');
  for (const [i,item] of catalog.entries()) {
    const record = records.find(v => v.equipmentId === item.id);
    if (i === 0) {
      await page.goto(base.href);
      await page.locator(".search-box input").fill(item.name);
      await page.locator(".equipment-row").first().click();
    } else {
      await page.goto(new URL("equipment/"+item.id+"/",base).href);
    }
    await page.locator('#vehicle-3d [data-model-source="blender"] canvas').waitFor();
    await page.getByRole("link",{name:"제원 검토", exact:true}).click();
    const selected = card.locator('[data-action="vehicle"]');
    await selected.waitFor();
    assert.equal(await selected.inputValue(), record.id, item.id);
    await card.locator(".canvas-error").waitFor({state:"hidden"});
    assert.equal(await frame.locator("#vehicle-list .vehicle-item").count(),records.length);
    const dims = frame.locator("#spec-reference option");
    assert.equal(await dims.count(),record.calibrationSpecs.length+1);
    if (record.calibrationSpecs.length) {
      const spec = record.calibrationSpecs[0];
      await frame.locator("#spec-reference").selectOption(spec.id);
      assert(await frame.locator("#spec-reference-links a").count());
      await frame.locator("#use-spec-reference").click();
    }
    assert.equal(await page.evaluate(() => localStorage.getItem("afv-8x8-lab-v1")), saved);
    const back = card.getByRole("link",{name:"3D 외형 보기"});
    await back.click();
    await page.locator('#vehicle-3d [data-model-source="blender"] canvas').waitFor();
    assert.equal(new URL(page.url()).hash, "#vehicle-3d");
    assert.equal(new URL(page.url()).pathname.replace(/\/$/,""),new URL("equipment/"+item.id,base).pathname);
    checked.push({model:item.id, studio:record.id, referenceChoices:record.calibrationSpecs.length});
    console.log(item.id, "OK");
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(new URL("sightline/?vehicle=patria-amv",base).href);
  await card.locator('[data-action="vehicle"]').waitFor();
  assert.equal(await card.locator('[data-action="vehicle"]').inputValue(),"amv");
  await card.locator('[data-action="vehicle"]').selectOption("puma-ifv");
  await page.waitForURL(url => url.searchParams.get("vehicle")==="puma-ifv");
  assert(new URL(await page.getByRole("link",{name:/크게 열기/}).getAttribute("href"),base).searchParams.get("vehicle")==="puma-ifv");
  await page.reload();
  await card.locator('[data-action="vehicle"]').waitFor();
  assert.equal(await card.locator('[data-action="vehicle"]').inputValue(),"puma-ifv");
  await card.locator(".canvas-error").waitFor({state:"hidden"});
  const back = card.getByRole("link",{name:"3D 외형 보기"});
  const bounds = await back.boundingBox();
  assert(bounds && bounds.x>=0 && bounds.x+bounds.width<=391, "mobile return link is outside the viewport");
  await card.locator('[data-action="vehicle"]').selectOption("k808");
  assert.equal(await card.getByRole("link",{name:"3D 외형 보기"}).count(),0);
  assert.deepEqual(errors,[]);
  writeFileSync(join(out,"verification.json"),JSON.stringify({url:base.href, checked, studioRecords:records.length, mobileReturnLinkWidth:bounds.width, errors},null,2)+"\n");
  console.log("PASS",checked.length,"round trips, persistent records, reference choices, mobile switch and reload");
} finally {
  await browser.close();
}
