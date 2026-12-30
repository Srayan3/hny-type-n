import { useState } from 'react'
import { useCountdown } from './countdown.js'
import { config } from './config.js'

export default function Capsule({ onOpen }) {
  const t = useCountdown(config.unlockAt)
  const [nudge, setNudge] = useState(0)
  const [opening, setOpening] = useState(false)
  function tap() {
    if (!t.done) return setNudge((n) => n + 1)
    setOpening(true)
    setTimeout(() => { setOpening(false); onOpen() }, 1600)
  }
  return (
    <section className={`future ${t.done ? 'unlocked' : ''} ${opening ? 'opening' : ''}`}>
      <h2>To the future, 2030.</h2>
      <p className="sub">Some stuffs are meant to wait.</p>
      <button key={nudge} className={`jar ${nudge ? 'shake' : ''}`} onClick={tap} aria-label={t.done ? 'Open the 2030 capsule' : '2030 capsule, locked'}>
        <span className="halo" /><span className="lid" /><span className="glass"><span className="env small" /></span>
        <span className="lock">{t.done ? 'Unlocked' : 'Sealed'}</span>
      </button>
      {t.done ? <p>The wait is over. Tap the capsule.</p> : (
        <>
          <div className="count" role="timer">
            {['days', 'hours', 'minutes', 'seconds'].map((u) => (
              <div key={u}><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" /><circle className="arc" cx="18" cy="18" r="16" pathLength="100" strokeDasharray={`${u === 'days' ? Math.min(100, t.days / 11) : (t[u] / (u === 'hours' ? 24 : 60)) * 100} 100`} /></svg><b key={u === 'seconds' ? t.seconds : u}>{String(t[u]).padStart(2, '0')}</b><span>{u}</span></div>
            ))}
          </div>
          <p>This letter is waiting for 1 January 2030.</p>
          <p className="note" role="status">{nudge ? 'Not yet. Future you gets this one. Go make a few more memories first.' : ''}</p>
        </>
      )}
    </section>
  )
}
