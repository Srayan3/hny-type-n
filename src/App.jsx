import { useState } from 'react'
import Letter from './Letter.jsx'
import Magic, { Sprig } from './Magic.jsx'
import Capsule from './Capsule.jsx'
import { config } from './config.js'
import Cursor from './Cursor.jsx'
import Gate from './Gate.jsx'

const stars = Array.from({ length: 70 }, (_, i) => ({ left: `${(i * 37.7) % 100}%`, top: `${(i * 61.3) % 100}%`, animationDelay: `${(i % 11) * -0.6}s` }))

export default function App() {
  const [stage, setStage] = useState('intro') // intro | opening | main
  const [letter, setLetter] = useState(null)
  const [greeting, setGreeting] = useState(null)
  const start = () => { setStage('opening'); setTimeout(() => setStage('main'), 1500) }
  const drift = (e) => {
    const s = document.documentElement.style
    s.setProperty('--px', `${(e.clientX / innerWidth - 0.5) * -16}px`)
    s.setProperty('--py', `${(e.clientY / innerHeight - 0.5) * -16}px`)
  }
  return (
    <div onPointerMove={drift}>
      <div className="sky" aria-hidden="true">
        {stars.map((s, i) => <i key={i} className={i % 9 === 0 ? 'fly' : ''} style={s} />)}
      </div>
      <Magic />
	<Cursor />
      <Sprig side="left" /><Sprig side="right" />
      {stage !== 'main' ? (
        <main className={`intro ${stage}`}>
          {greeting === null ? <Gate onOpen={setGreeting} /> : (
            <>
              <h1>{greeting.split('\n')[0]}</h1>
              <p>{greeting.split('\n').slice(1).join(' ')}</p>
              <div className="env" aria-hidden="true"><span className="flap" /><span className="seal" /></div>
              <button className="btn" onClick={start} disabled={stage === 'opening'}>Open your little surprise</button>
            </>
          )}
        </main>
        
        
      ) : (
        <main className="main">
          <p className="lead">One for now, one for later.</p>
          <section>
            <h2>2027</h2>
            <p className="sub">Something for the new year.</p>
            <button className="card" onClick={() => setLetter('2027')} aria-label="Open the 2027 letter">
              <span className="env"><span className="flap" /><span className="seal" /></span>
            </button>
            <p>Open it fr fr.</p>
          </section>
          <Capsule onOpen={() => setLetter('2030')} />
          <footer>
            <p className="aside">{config.aside}</p>
            <p>Made to be opened across time.</p>
            <small>Capsule sealed {config.created}</small>
          </footer>
        </main>
      )}
      {letter && <Letter id={letter} onClose={() => setLetter(null)} />}
    </div>
  )
}
