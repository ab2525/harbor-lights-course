import { getBoat } from './fleet.ts'

/** Book a boat. A boat that is not on file, or is out of service, cannot be booked. */
export function bookBoat(boatId: string): string {
  const boat = getBoat(boatId)
  if (!boat) throw new Error('boat not found')
  if (boat.status === 'out of service') throw new Error('boat is out of service')
  return `booked ${boat.name}`
}
