import { useState } from 'react'
import { decryptLetter } from './crypto.js'
import PassCard from './PassCard.jsx'

export default function Gate({ onOpen }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}letters/intro.json`, { cache: 'no-store' })
      onOpen(await decryptLetter(await res.json(), pw, 'intro'))
    } catch {
      setError('That didn’t work. Check the password and try again.')
      setBusy(false)
    }
  }

  return <PassCard title="This is meant for one person." hint="If that’s you, you know the words." action="Enter" pw={pw} setPw={setPw} onSubmit={submit} busy={busy} error={error} />
}
