import { removeEntry } from './store.ts'

export const withdraw = (id: number) => removeEntry(id)
