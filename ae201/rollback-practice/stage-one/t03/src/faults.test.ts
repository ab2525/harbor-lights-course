import { beforeEach, expect, test } from 'vitest'
import { allFaults, resetFaults, saveFault } from './faults.ts'

beforeEach(resetFaults)

test('a saved fault is open and has an id', () => {
  const f = saveFault({ boatId: 'b1', text: 'loose' })
  expect(f).toMatchObject({ id: 1, status: 'open' })
  expect(allFaults()).toHaveLength(1)
})
