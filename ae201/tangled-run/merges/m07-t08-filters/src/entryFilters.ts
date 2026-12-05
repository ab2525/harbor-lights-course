import type { Row } from './entryList.ts'

export const filterRows = (rows: Row[], by: { race?: string; club?: string }) =>
  rows.filter((r) => (!by.race || r.race === by.race) && (!by.club || r.club === by.club))
