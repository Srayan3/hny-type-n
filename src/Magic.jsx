import { useEffect, useRef } from 'react'

// One canvas: drifting motes and leaves, shooting stars, cursor/touch trail and tap bursts
export default function Magic() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, x = c.getContext('2d'), r = Math.random
    const colors = ['#7FA3C4', '#7FA3C4', '#D6BB83', '#F4EBDD']
    let w, h, raf, meteor, sparks = [], motes = []
    const size = () => {
      const d = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0)
      motes = Array.from({ length: w < 600 ? 40 : 80 }, (_, i) => ({ x: r() * w, y: r() * h, s: 1 + r() * 2.5, v: .15 + r() * .35, p: r() * 7, leaf: i % 8 === 0, c: colors[i % 4] }))
    }
    const shape = (q, leaf, a) => {
      x.save(); x.translate(q.x, q.y); x.rotate(q.p); x.globalAlpha = a; x.fillStyle = q.c; x.shadowColor = q.c; x.shadowBlur = 10
      x.beginPath()
      if (leaf) { x.moveTo(-q.s * 3, 0); x.quadraticCurveTo(0, -q.s * 2, q.s * 3, 0); x.quadraticCurveTo(0, q.s * 2, -q.s * 3, 0) }
      else x.arc(0, 0, q.s, 0, 7)
      x.fill(); x.restore()
    }
    const spark = (e, n, force) => {
      for (let i = 0; i < n; i++) sparks.push({ x: e.clientX, y: e.clientY, dx: (r() - .5) * force, dy: (r() - .5) * force, s: 1 + r() * 2.5, p: r() * 7, life: 1, leaf: r() < .3, c: colors[i % 3 === 0 ? 2 : 0] })
      sparks = sparks.slice(-220)
    }
    const move = (e) => spark(e, 2, 1.6), down = (e) => spark(e, 26, 7)
    const draw = (t) => {
      x.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.y -= m.v; m.x += Math.sin(t / 1400 + m.p) * .3; m.p += m.leaf ? .006 : 0
        if (m.y < -10) { m.y = h + 10; m.x = r() * w }
        shape(m, m.leaf, .35 + .35 * Math.sin(t / 700 + m.p))
      }
      sparks = sparks.filter((s) => (s.life -= .022) > 0)
      for (const s of sparks) { s.x += s.dx; s.y += s.dy; s.dy += .035; s.p += .08; shape(s, s.leaf, s.life) }
      if (!meteor && r() < .004) meteor = { x: r() * w, y: r() * h * .4, life: 1 }
      if (meteor) {
        const g = x.createLinearGradient(meteor.x, meteor.y, meteor.x - 110, meteor.y - 45)
        g.addColorStop(0, `rgba(244,235,221,${meteor.life})`); g.addColorStop(1, 'transparent')
        x.strokeStyle = g; x.lineWidth = 1.5; x.beginPath(); x.moveTo(meteor.x, meteor.y); x.lineTo(meteor.x - 110, meteor.y - 45); x.stroke()
        meteor.x += 9; meteor.y += 3.7; if ((meteor.life -= .018) <= 0) meteor = null
      }
      raf = requestAnimationFrame(draw)
    }
    size(); raf = requestAnimationFrame(draw)
    addEventListener('resize', size); addEventListener('pointermove', move); addEventListener('pointerdown', down)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', down) }
  }, [])
  return <canvas ref={ref} className="magic" aria-hidden="true" />
}

export function Sprig({ side }) {
  return (
    <svg className={`sprig ${side}`} viewBox="0 0 100 300" aria-hidden="true">
      <path className="stem" d="M20 300C50 220 30 130 75 10" />
      {[[34, 250, -50], [38, 215, 40], [40, 180, -55], [44, 140, 35], [52, 100, -60], [58, 65, 30], [75, 12, -15]].map(([a, b, d]) => (
        <path key={b} d="M0 0Q14 -13 34 0Q14 13 0 0" transform={`translate(${a} ${b}) rotate(${d < 0 ? d - 90 : d - 40})`} />
      ))}
    </svg>
  )
}
