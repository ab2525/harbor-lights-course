import { expect, test } from 'vitest'
import { validate } from './validate.ts'

const good = { race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' }

test('a good entry has no errors', () => expect(validate(good)).toEqual([]))
test('refuses missing crew, bad email, unknown race', () => {
  expect(validate({ ...good, crew: '' })).toHaveLength(1)
  expect(validate({ ...good, email: 'nope' })).toHaveLength(1)
  expect(validate({ ...good, race: 'Single Scull' })).toHaveLength(1)
})
