import { beforeEach, expect, test } from 'vitest'
import { dueReminders } from './reminder.ts'
import { resetStore, saveEntry } from './store.ts'

beforeEach(resetStore)

test('two days before only', () => {
  saveEntry({ race: 'Mixed Eight', crew: 'A', club: 'C', email: 'a@b.c' })
  const day = new Date('2026-05-10T09:00:00Z')
  expect(dueReminders(new Date('2026-05-08T09:00:00Z'), day)).toHaveLength(1)
  expect(dueReminders(new Date('2026-05-09T09:00:00Z'), day)).toHaveLength(0)
})
