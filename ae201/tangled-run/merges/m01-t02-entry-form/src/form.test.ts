import { expect, test } from 'vitest'
import { readForm } from './form.ts'

test('trims what was typed', () => {
  const f = readForm({ race: ' Mixed Eight ', crew: ' A ', club: ' C ', email: ' a@b.c ' })
  expect(f).toEqual({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
})
