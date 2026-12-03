import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {applyVehicleLink} from '../public/sightline-app/vehicle-link.mjs';

const vehicles = [{id:'k808'},{id:'boxer'},{id:'piranha5'}];
const savedState = () => ({slots:{a:'k808',b:'boxer'},active:'b',dual:true,tab:'table'});

test('each published 3D exterior opens exactly one source-backed studio record', () => {
  const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
  const catalog = read('../public/data/equipment.json');
  const studio = read('../public/sightline-app/vehicles.json');
  assert.equal(new Set(studio.map(entry => entry.id)).size, studio.length);
  for (const {id} of catalog) {
    const matches = studio.filter(record => record.equipmentId === id);
    assert.equal(matches.length, 1, id);
    const [record] = matches;
    const state = savedState();
    assert(applyVehicleLink(state, studio, '?vehicle=' + id));
    assert.equal(state.slots.a, record.id);
    assert(existsSync(new URL('../public/sightline-app/' + record.image.src, import.meta.url)));
    assert(record.sources.length && record.image.author && record.image.license);
    assert(record.calibrationSpecs.length || record.weight?.value > 0);
    for (const dim of record.calibrationSpecs) {
      assert(dim.valueMm > 0 && dim.sourceIds.length);
      assert(dim.sourceIds.every(sourceId => record.sources.some(source => source.id === sourceId)));
    }
  }
  assert.equal(studio.find(v => v.equipmentId === 'patria-amv').id, 'amv');
  for (const id of ['amv', 'k808', 'piranha5', 'freccia', 'pandur2', 'terrex', 'btr82a']) {
    const state = savedState();
    assert(applyVehicleLink(state, studio, '?vehicle=' + id));
    assert.equal(state.slots.a, id);
  }
});

test('incoming vehicle opens the requested studio vehicle without mutating the saved project', () => {
  const stored = {version:2,state:savedState(),docs:{piranha5:{annotations:[{id:'saved-line'}]}}};
  const before = JSON.stringify(stored);
  const session = structuredClone(stored.state);
  assert.equal(applyVehicleLink(session,vehicles,'?vehicle=piranha5'),true);
  assert.deepEqual(session,{slots:{a:'piranha5',b:'boxer'},active:'a',dual:false,tab:'studio'});
  assert.equal(JSON.stringify(stored),before);
  const reloaded = structuredClone(stored.state);
  applyVehicleLink(reloaded,vehicles,'?vehicle=piranha5');
  assert.deepEqual(reloaded,session);
});

test('incoming second-slot vehicle keeps distinct comparison slots', () => {
  const session=savedState();
  applyVehicleLink(session,vehicles,'?vehicle=boxer');
  assert.deepEqual(session.slots,{a:'boxer',b:'k808'});
});

test('missing or unknown vehicle leaves the session selection intact', () => {
  for(const search of ['', '?vehicle=', '?vehicle=../piranha5', '?vehicle=not-a-vehicle']) {
    const session=savedState(),before=structuredClone(session);
    assert.equal(applyVehicleLink(session,vehicles,search),false);
    assert.deepEqual(session,before);
  }
});
