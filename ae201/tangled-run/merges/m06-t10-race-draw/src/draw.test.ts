import { beforeEach, expect, test } from 'vitest'
import { drawFor } from './draw.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('lanes run from 1 in entry order', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  saveEntry({ race: 'Mixed Eight', crew: 'B', club: 'C', email: 'b@b.c' })
  expect(drawFor('Mixed Eight')).toEqual([{ lane: 1, crew: 'A' }, { lane: 2, crew: 'B' }])
})
