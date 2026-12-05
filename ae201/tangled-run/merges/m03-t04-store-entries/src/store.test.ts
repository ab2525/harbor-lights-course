import { beforeEach, expect, test } from 'vitest'
import { allEntries, resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('an entry is saved', () => {
  const saved = saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  expect(allEntries()).toHaveLength(1)
  expect(saved.id).toBe(1)
})
