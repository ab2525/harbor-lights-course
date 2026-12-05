import { getBoat } from './fleet.ts'
import { allFaults } from './faults.ts'

export const listOpenFaults = () =>
  allFaults()
    .filter((f) => f.status === 'open')
    .map((f) => ({ ...f, boatName: getBoat(f.boatId)?.name ?? f.boatId }))
