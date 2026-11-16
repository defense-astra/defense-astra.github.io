import test from 'node:test';
import assert from 'node:assert/strict';
import {applyVehicleLink} from '../public/sightline-app/vehicle-link.mjs';

const vehicles = [{id:'k808'},{id:'boxer'},{id:'piranha5'}];
const savedState = () => ({slots:{a:'k808',b:'boxer'},active:'b',dual:true,tab:'table'});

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
