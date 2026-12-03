/** Apply a validated incoming vehicle to this session without writing saved projects. */
export function applyVehicleLink(state, vehicles, search) {
  const requestedId = new URLSearchParams(search).get('vehicle');
  if (!requestedId) return false;
  const target = vehicles.find(vehicle => vehicle.id === requestedId || vehicle.equipmentId === requestedId);
  if (!target) return false;

  const previousPrimary = state.slots.a;
  state.slots.a = target.id;
  if (state.slots.b === target.id) {
    state.slots.b = previousPrimary !== target.id
      ? previousPrimary
      : vehicles.find(vehicle => vehicle.id !== target.id)?.id || target.id;
  }
  state.active = 'a';
  state.dual = false;
  state.tab = 'studio';
  return true;
}
