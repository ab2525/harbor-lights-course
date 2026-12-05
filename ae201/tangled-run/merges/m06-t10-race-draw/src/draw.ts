import { allEntries } from './store.ts'

export interface Lane { lane: number; crew: string }

/** Lanes for one race, in entry order. */
export function drawFor(race: string): Lane[] {
  return allEntries().filter((e) => e.race === race).map((e, i) => ({ lane: i + 1, crew: e.crew }))
}

export function drawAll(): Record<string, Lane[]> {
  const out: Record<string, Lane[]> = {}
  for (const e of allEntries()) out[e.race] ??= drawFor(e.race)
  return out
}
