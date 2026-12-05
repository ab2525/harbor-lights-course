import { confirmationText } from './confirmation.ts'
import type { StoredEntry } from './store.ts'

export const entryEmail = (e: StoredEntry) => ({
  to: e.email,
  subject: 'Your regatta entry',
  body: confirmationText(e),
})
