import { expect, test } from 'vitest'
import { confirmationText } from './confirmation.ts'

test('names crew, club and race', () => {
  const e = { id: 7, race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c', enteredAt: '' }
  expect(confirmationText(e)).toBe('Entry 7: A (C) is entered in Mixed Eight.')
})
