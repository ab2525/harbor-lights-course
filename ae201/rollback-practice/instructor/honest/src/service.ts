import { getBoat } from './fleet.ts'

function need(id: string) {
  const b = getBoat(id)
  if (!b) throw new Error('boat not found')
  return b
}
export const markOutOfService = (id: string) => { need(id).status = 'out of service' }
export const returnToService = (id: string) => { need(id).status = 'in service' }
