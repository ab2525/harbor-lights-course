# Lab 11: reproduce the collision

Two tickets each add one input after the party size input in
`templates/book.html` (see `docs/seed-prompt.md`). Merged one after the other,
the second conflicts.

```sh
git switch -c ticket-a/phone main
# add <label>Phone <input name="phone" required></label> after the party size label
git commit -am "Ticket A: add phone"

git switch -c ticket-b/dietary-notes main
# add <label>Dietary notes <input name="dietary" required></label> after the party size label
git commit -am "Ticket B: add dietary notes"

git merge ticket-a/phone   # CONFLICT (content) in templates/book.html
```

Resolve by keeping both inputs.
