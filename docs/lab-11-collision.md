# Lab 11: reproduce the collision

Two tickets each append one entry to the end of `fields` in `src/fields.ts`
(see `docs/seed-prompt.md`). Merged one after the other, the second conflicts.

```sh
git switch -c ticket-a/phone main
# add { name: 'phone', label: 'Phone', type: 'text' } after partySize
git commit -am "Ticket A: add phone"

git switch -c ticket-b/dietary-notes main
# add { name: 'dietaryNotes', label: 'Dietary notes', type: 'text' } after partySize
git commit -am "Ticket B: add dietary notes"

git merge ticket-a/phone   # CONFLICT (content) in src/fields.ts
```

Resolve by keeping both entries.
