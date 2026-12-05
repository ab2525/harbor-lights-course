import { beforeEach, expect, test } from 'vitest'
import { resetFaults, saveFault } from './faults.ts'
import { listOpenFaults } from './openFaults.ts'

beforeEach(resetFaults)

test('open faults carry the boat name', () => {
  saveFault({ boatId: 'b1', text: 'loose' })
  expect(listOpenFaults()[0]?.boatName).toBe('Kestrel')
})
