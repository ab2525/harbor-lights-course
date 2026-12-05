import type { EntryForm } from './form.ts'
import { raceIdFor } from './races.ts'

export function validate(f: EntryForm): string[] {
  const errors: string[] = []
  if (!f.crew) errors.push('crew is required')
  if (!f.email.includes('@')) errors.push('email needs an @')
  if (!raceIdFor(f.race)) errors.push('unknown race')
  return errors
}
