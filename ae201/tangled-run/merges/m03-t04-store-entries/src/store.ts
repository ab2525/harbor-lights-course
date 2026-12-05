import type { EntryForm } from './form.ts'

export interface StoredEntry {
  id: number
  race: string // the race name, as typed
  crew: string
  club: string
  email: string
  enteredAt: string
}

let entries: StoredEntry[] = []

export function resetStore() {
  entries = []
}

export function saveEntry(f: EntryForm, now = new Date()): StoredEntry {
  const entry = { id: entries.length + 1, race: f.race, crew: f.crew, club: f.club, email: f.email, enteredAt: now.toISOString() }
  entries.push(entry)
  return entry
}

export const allEntries = (): StoredEntry[] => [...entries]

export function removeEntry(id: number) {
  entries = entries.filter((e) => e.id !== id)
}

/** How many crews each race has. */
export function crewsPerRace(): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const e of entries) counts[e.race] = (counts[e.race] ?? 0) + 1
  return counts
}
