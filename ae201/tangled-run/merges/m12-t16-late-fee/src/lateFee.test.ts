import { expect, test } from 'vitest'
import { lateFee } from './lateFee.ts'

test('no fee on the deadline, 15 after it', () => {
  expect(lateFee('2026-05-01T00:00:00.000Z', '2026-05-01T00:00:00.000Z')).toBe(0)
  expect(lateFee('2026-05-02T00:00:00.000Z', '2026-05-01T00:00:00.000Z')).toBe(15)
})
