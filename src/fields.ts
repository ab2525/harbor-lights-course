// The shared field list: the booking form renders one input per entry.
// Every ticket that adds a booking field edits this array, so two such
// tickets on separate branches collide here (Lab 11).
export type Field = {
  name: string
  label: string
  type: 'text' | 'email' | 'number' | 'date'
}

export const fields: Field[] = [
  { name: 'guestName', label: 'Guest name', type: 'text' },
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'partySize', label: 'Party size', type: 'number' },
]
