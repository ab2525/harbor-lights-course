import type { StoredEntry } from './store.ts'

export const confirmationText = (e: StoredEntry) => `Entry ${e.id}: ${e.crew} (${e.club}) is entered in ${e.race}.`
