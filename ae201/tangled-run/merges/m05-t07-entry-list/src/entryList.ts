import { allEntries } from './store.ts'

export interface Row { id: number; race: string; crew: string; club: string }

export const entryRows = (): Row[] => allEntries().map(({ id, race, crew, club }) => ({ id, race, crew, club }))
