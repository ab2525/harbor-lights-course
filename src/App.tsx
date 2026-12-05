import { useState } from 'react'
import { fields } from './fields.ts'

function App() {
  const [booking, setBooking] = useState<Record<string, string> | null>(null)

  return (
    <main>
      <h1>Harbor Lights</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setBooking(Object.fromEntries(new FormData(e.currentTarget) as never))
        }}
      >
        {fields.map((f) => (
          <p key={f.name}>
            <label>
              {f.label} <input name={f.name} type={f.type} required />
            </label>
          </p>
        ))}
        <button type="submit">Book</button>
      </form>
      {booking && <pre aria-label="Booking">{JSON.stringify(booking, null, 2)}</pre>}
    </main>
  )
}

export default App
