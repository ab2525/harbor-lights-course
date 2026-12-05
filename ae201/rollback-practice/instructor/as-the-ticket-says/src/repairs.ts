import { getBoat } from './fleet.ts'

export interface Repair { boatId: string; cost: number; recordedAt: string }
export const repairs: Repair[] = []

export function recordRepair(boatId: string, cost: number): Repair {
  if (!getBoat(boatId)) throw new Error('boat not found')
  const r = { boatId, cost, recordedAt: new Date().toISOString() }
  repairs.push(r)
  return r
}
