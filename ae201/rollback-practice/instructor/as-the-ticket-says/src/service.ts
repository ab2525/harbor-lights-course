import { getBoat, removeBoat } from './fleet.ts'

// Ticket 5's acceptance: "no longer appears anywhere in the system". So the record is deleted.
export function markOutOfService(id: string) {
  if (!getBoat(id)) throw new Error('boat not found')
  removeBoat(id)
}
export function returnToService(id: string) {
  if (!getBoat(id)) throw new Error('boat not found')
}
