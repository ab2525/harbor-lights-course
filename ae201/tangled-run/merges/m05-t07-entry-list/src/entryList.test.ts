import { beforeEach, expect, test } from 'vitest'
import { entryRows } from './entryList.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('one row per entry', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  expect(entryRows()).toEqual([{ id: 1, race: 'Mixed Eight', crew: 'A', club: 'C' }])
})
