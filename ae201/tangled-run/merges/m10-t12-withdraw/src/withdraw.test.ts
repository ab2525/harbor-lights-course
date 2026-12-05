import { beforeEach, expect, test } from 'vitest'
import { drawFor } from './draw.ts'
import { entryRows } from './entryList.ts'
import { resetStore, saveEntry } from './store.ts'
import { withdraw } from './withdraw.ts'

beforeEach(resetStore)

test('a withdrawn entry leaves the list and the draw', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  withdraw(1)
  expect(entryRows()).toEqual([])
  expect(drawFor('Mixed Eight')).toEqual([])
})
