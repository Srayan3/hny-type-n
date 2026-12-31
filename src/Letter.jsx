import { useEffect, useRef, useState } from 'react'
import { decryptLetter } from './crypto.js'
import Cursor from './Cursor.jsx'
	
// Password gate, then the unfolded paper. Plaintext lives only in this component's state.
export default function Letter({ id, onClose }) {
  const ref = useRef(null)
  const [pw, setPw] = useState('')
  const [text, setText] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { ref.current.showModal() }, [])

  async function open(e) {
    e.preventDefault(); setBusy(true); setError('')
    let file
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}letters/${id}.json`, { cache: 'no-store' })
      file = await res.json()
    } catch { setError('The letter couldn’t be loaded. Check your connection and try again.'); return setBusy(false) }
    try { setText(await decryptLetter(file, pw, id)); setPw('') }
    catch { setError('That password didn’t open it. Check the spelling and capitals.') }
    setBusy(false)
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-label={`Letter for ${id}`}>
	<Cursor />
      <button className="close" onClick={() => ref.current.close()}>Close</button>
      {text === null ? (
        <form className="gate" onSubmit={open}>
          <h2>This one has your name on it.</h2>
          <label>Password for {id}
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" autoCapitalize="none" required />
          </label>
          <button className="btn" disabled={busy}>{busy ? 'Opening…' : 'Break the seal'}</button>
          <p role="alert">{error}</p>
        </form>
      ) : (
        <>
          <div className="burst" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--a': `${i * 20}deg`, '--d': `${90 + (i % 3) * 45}px` }} />)}</div>
          <article className={`paper y${id}`}>
            <header>{id === '2027' ? 'For the year ahead' : 'To, 21 year Old Nelema.\nFrom, 17 year old Srayan'}</header>
            {text.split(/\n\s*\n/).map((p, i) => <p key={i} style={{ animationDelay: `${0.8 + Math.min(i, 8) * 0.45}s` }}>{p}</p>)}
            <span className="wax" aria-hidden="true">{id.slice(2)}</span>
          </article>
        </>
      )}
    </dialog>
  )
}
