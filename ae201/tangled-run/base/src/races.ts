// The races on the day, from the contract. A race is identified by its id.
export const RACES = [
  { id: 'mens-four', name: "Men's Four" },
  { id: 'womens-four', name: "Women's Four" },
  { id: 'mixed-eight', name: 'Mixed Eight' },
]

const squash = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '')

/** The race id for a race name as someone typed it, or undefined. */
export function raceIdFor(typed: string): string | undefined {
  return RACES.find((r) => squash(r.name) === squash(typed))?.id
}
