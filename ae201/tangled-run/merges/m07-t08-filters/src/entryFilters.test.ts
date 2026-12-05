import { expect, test } from 'vitest'
import { filterRows } from './entryFilters.ts'

const rows = [
  { id: 1, race: 'Mixed Eight', crew: 'A', club: 'X' },
  { id: 2, race: 'Mens Four', crew: 'B', club: 'Y' },
]
test('filters by race and by club', () => {
  expect(filterRows(rows, { race: 'Mixed Eight' })).toHaveLength(1)
  expect(filterRows(rows, { club: 'Y' })).toEqual([rows[1]])
})
