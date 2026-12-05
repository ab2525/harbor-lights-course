import { expect, test } from 'vitest'
import { entryEmail } from './entryEmail.ts'

test('goes to the entry address and names the crew', () => {
  const m = entryEmail({ id: 1, race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c', enteredAt: '' })
  expect(m.to).toBe('a@b.c')
  expect(m.body).toContain('A')
})
