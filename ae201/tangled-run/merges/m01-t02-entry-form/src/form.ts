export interface EntryForm {
  race: string // as typed
  crew: string
  club: string
  email: string
}

export function readForm(raw: EntryForm): EntryForm {
  return { race: raw.race.trim(), crew: raw.crew.trim(), club: raw.club.trim(), email: raw.email.trim() }
}
