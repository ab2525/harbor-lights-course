import { getBoat } from './fleet.ts'

export interface FaultDraft { boatId: string; text: string }

/** Read the form. A fault is about a boat on file (contract rule 1). */
export function parseFaultForm(raw: FaultDraft): FaultDraft | { error: string } {
  const text = raw.text.trim()
  if (!getBoat(raw.boatId)) return { error: 'boat not found' }
  if (!text) return { error: 'say what is wrong' }
  return { boatId: raw.boatId, text }
}
