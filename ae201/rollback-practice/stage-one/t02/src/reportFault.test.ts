import { expect, test } from 'vitest'
import { parseFaultForm } from './reportFault.ts'

test('trims the text and checks the boat', () => {
  expect(parseFaultForm({ boatId: 'b1', text: ' loose ' })).toEqual({ boatId: 'b1', text: 'loose' })
  expect(parseFaultForm({ boatId: 'zz', text: 'x' })).toEqual({ error: 'boat not found' })
  expect(parseFaultForm({ boatId: 'b1', text: ' ' })).toEqual({ error: 'say what is wrong' })
})
