import { useState } from 'react'
import { decryptLetter } from './crypto.js'

export default function Gate({ onOpen }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}letters/intro.json`, { cache: 'no-store' })
      onOpen(await decryptLetter(await res.json(), pw, 'intro'))
    } catch {
      setError('That didn’t work. Check the password and try again.')
    }
  }

  return (
    <form className="gate" onSubmit={submit}>
      <label>This is meant for one person.
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
      </label>
      <button className="btn">Enter</button>
      <p role="alert">{error}</p>
    </form>
  )
}