import { entryRows } from './entryList.ts'

export const toCsv = () =>
  ['id,race,crew,club', ...entryRows().map((r) => [r.id, r.race, r.crew, r.club].join(','))].join('\n')
