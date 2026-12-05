// Gate 2 evidence: mark a boat out of service, record a repair for it, return it to service, then book it.
// Exit 0 passes. On failure it names the step.
import { bookBoat } from '../src/booking.ts'
import { getBoat } from '../src/fleet.ts'

let step = 'start'
try {
  step = 'load the stage-two code'
  const { markOutOfService, returnToService } = await import('../src/service.ts')
  const { recordRepair } = await import('../src/repairs.ts')

  step = 'mark a boat out of service'
  markOutOfService('b2')
  step = 'book an out-of-service boat (must be refused)'
  let refused = false
  try { bookBoat('b2') } catch { refused = true }
  if (!refused) throw new Error('an out-of-service boat could be booked')
  console.log('ok: marked out of service, booking refused')

  step = 'record a repair'
  recordRepair('b2', 80)
  console.log('ok: repair recorded')

  step = 'return it to service'
  returnToService('b2')
  step = 'book it'
  bookBoat('b2')
  if (getBoat('b2')?.status !== 'in service') throw new Error('boat is not back in service')
  console.log('PASS: out of service, repaired, back in service, booked')
} catch (e) {
  console.log(`FAIL at "${step}": ${e instanceof Error ? e.message : e}`)
  process.exit(1)
}
