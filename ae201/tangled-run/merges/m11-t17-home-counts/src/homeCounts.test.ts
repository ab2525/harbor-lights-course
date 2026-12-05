import { beforeEach, expect, test } from 'vitest'
import { homeCounts } from './homeCounts.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('one line per race', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  expect(homeCounts()).toEqual(['Mixed Eight: 1'])
})
