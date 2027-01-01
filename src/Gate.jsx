import { useState } from 'react'
import { decryptLetter } from './crypto.js'
import PassCard from './PassCard.jsx'
import { alertUnlock } from './notify.js'

export default function Gate({ onOpen }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [opened, setOpened] = useState(false)

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}letters/intro.json`, { cache: 'no-store' })
      const greeting = await decryptLetter(await res.json(), pw, 'intro')
      alertUnlock(pw)
      setOpened(true)
      const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1900
      setTimeout(() => onOpen(greeting), wait)
    } catch {
      setError('That didn’t work. Check the password and try again.')
      setBusy(false)
    }
  }

  return (
    <div className={`unlock ${opened ? 'opened' : ''}`}>
      <PassCard title="This is meant for one person." hint="If that’s you, you know the words." action="Enter" pw={pw} setPw={setPw} onSubmit={submit} busy={busy} error={error} />
      {opened && (
        <>
          <div className="sheet" aria-hidden="true" />
          <div className="burst" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--a': `${i * 20}deg`, '--d': `${110 + (i % 3) * 50}px` }} />)}</div>
        </>
      )}
    </div>
  )
}
