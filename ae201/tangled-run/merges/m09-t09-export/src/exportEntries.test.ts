import { beforeEach, expect, test } from 'vitest'
import { toCsv } from './exportEntries.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('header then one line per entry', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  expect(toCsv()).toBe('id,race,crew,club\n1,Mixed Eight,A,C')
})
