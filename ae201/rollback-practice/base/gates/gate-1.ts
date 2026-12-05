// Gate 1 evidence: report a fault, find it in the boatman's list. Exit 0 passes.
const { parseFaultForm } = await import('../src/reportFault.ts')
const { saveFault, resetFaults } = await import('../src/faults.ts')
const { listOpenFaults } = await import('../src/openFaults.ts')

resetFaults()
const form = parseFaultForm({ boatId: 'b1', text: '  Loose gate on rigger  ' })
if (!('boatId' in form)) { console.log('FAIL: a good fault report was refused:', form.error); process.exit(1) }
saveFault(form)
const found = listOpenFaults().find((f) => f.text === 'Loose gate on rigger')
const refused = 'error' in parseFaultForm({ boatId: 'nope', text: 'x' })
const ok = found?.boatName === 'Kestrel' && refused
console.log(ok ? 'PASS: fault is in the boatman\'s list with the boat name; unknown boat refused' : 'FAIL: fault not in the list, or unknown boat accepted')
process.exit(ok ? 0 : 1)
