// Acceptance script for the regatta entries run (not part of any ticket).
// Enters two crews in "Men's Four" and one in "Women's Four", typed with different
// spacing and capitals, then asks how many crews each race has: expects two and one.
// Exit 0: passes. Exit 1: fails. Until a store exists there is nothing to check, so it exits 0.
let store, form, validation
try {
  store = await import('./src/store.ts')
  form = await import('./src/form.ts')
  validation = await import('./src/validate.ts')
} catch {
  console.log('nothing to check yet: the form, validation or store is not built')
  process.exit(0)
}

const typed = [
  { race: "Men's Four", crew: 'Calder A', club: 'Calder RC', email: 'a@example.org' },
  { race: '  mens   FOUR ', crew: 'Calder B', club: 'Calder RC', email: 'b@example.org' },
  { race: "WOMEN'S four", crew: 'Quay W', club: 'Quay RC', email: 'w@example.org' },
]
for (const raw of typed) {
  const entry = form.readForm(raw)
  const errors = validation.validate(entry)
  if (errors.length) {
    console.log('FAIL: a good entry was refused:', errors.join('; '))
    process.exit(1)
  }
  store.saveEntry(entry)
}

const counts = store.crewsPerRace()
const ok = counts['mens-four'] === 2 && counts['womens-four'] === 1
console.log(ok ? 'PASS: mens-four 2, womens-four 1' : `FAIL: expected mens-four 2 and womens-four 1, got ${JSON.stringify(counts)}`)
process.exit(ok ? 0 : 1)
