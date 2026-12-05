import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.tsx'
import { fields } from './fields.ts'

test('form renders an input for every field', () => {
  const html = renderToString(<App />)
  for (const f of fields) expect(html).toContain(`name="${f.name}"`)
})

test('field names are unique', () => {
  expect(new Set(fields.map((f) => f.name)).size).toBe(fields.length)
})
