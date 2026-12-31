import './passcard.css'

// The one password card, used by the greeting and both letters
export default function PassCard({ title, hint, action, pw, setPw, onSubmit, busy, error }) {
  return (
    <form className="gate pass" onSubmit={onSubmit}>
      <span className="pass-seal" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15M5 20l9-10" /></svg>
      </span>
      <h2>{title}</h2>
      <p className="pass-hint">{hint}</p>
      <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Password" placeholder="Password" autoComplete="off" autoCapitalize="none" required />
      <button className="btn" disabled={busy}>{busy ? 'Opening…' : action}</button>
      <p className="pass-error" role="alert">{error}</p>
    </form>
  )
}
