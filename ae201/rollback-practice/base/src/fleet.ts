// The boat register. It already exists: every ticket reads and writes boats here.
export type Status = 'in service' | 'out of service'
export interface Boat { id: string; name: string; status: Status }

const seed = (): Map<string, Boat> =>
  new Map([
    ['b1', { id: 'b1', name: 'Kestrel', status: 'in service' as const }],
    ['b2', { id: 'b2', name: 'Heron', status: 'in service' as const }],
  ])

let boats = seed()

export const resetFleet = () => { boats = seed() }
export const getBoat = (id: string) => boats.get(id)
export const listBoats = () => [...boats.values()]
export const removeBoat = (id: string) => boats.delete(id)
