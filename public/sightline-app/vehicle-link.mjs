/** Apply a validated incoming vehicle to this session without writing saved projects. */
export function applyVehicleLink(state, vehicles, search) {
  const requestedId = new URLSearchParams(search).get('vehicle');
  if (!requestedId || !vehicles.some(vehicle => vehicle.id === requestedId)) return false;

  const previousPrimary = state.slots.a;
  state.slots.a = requestedId;
  if (state.slots.b === requestedId) {
    state.slots.b = previousPrimary !== requestedId
      ? previousPrimary
      : vehicles.find(vehicle => vehicle.id !== requestedId)?.id || requestedId;
  }
  state.active = 'a';
  state.dual = false;
  state.tab = 'studio';
  return true;
}
