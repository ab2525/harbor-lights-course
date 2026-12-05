import { entryEmail } from './entryEmail.ts'
import { allEntries } from './store.ts'

const day = (d: Date) => d.toISOString().slice(0, 10)

export function dueReminders(today: Date, regattaDay: Date) {
  const twoBefore = new Date(regattaDay.getTime() - 2 * 86_400_000)
  return day(today) === day(twoBefore) ? allEntries().map(entryEmail) : []
}
