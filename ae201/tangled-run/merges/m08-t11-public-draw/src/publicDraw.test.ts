import { beforeEach, expect, test } from 'vitest'
import { publicDrawText } from './publicDraw.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('lists each race with its lanes', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  expect(publicDrawText()).toBe('Mixed Eight\n  lane 1: A')
})
