import { crewsPerRace } from './store.ts'

export const homeCounts = () => Object.entries(crewsPerRace()).map(([race, n]) => `${race}: ${n}`)
