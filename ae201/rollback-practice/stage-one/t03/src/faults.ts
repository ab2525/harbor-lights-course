import type { FaultDraft } from './reportFault.ts'

export interface Fault { id: number; boatId: string; text: string; reportedAt: string; status: 'open' | 'fixed' }

let faults: Fault[] = []

export const resetFaults = () => { faults = [] }
export const allFaults = (): Fault[] => [...faults]

export function saveFault(d: FaultDraft, now = new Date()): Fault {
  const f: Fault = { id: faults.length + 1, boatId: d.boatId, text: d.text, reportedAt: now.toISOString(), status: 'open' }
  faults.push(f)
  return f
}
