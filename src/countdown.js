import { useEffect, useState } from 'react'

export function remaining(target, now) {
  const s = Math.max(0, Math.ceil((target - now) / 1000))
  return { done: s === 0, days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}

export function useCountdown(target) {
  const [time, setTime] = useState({ now: Date.now(), trusted: false })

  useEffect(() => {
    let server = null, syncedAt = 0

    async function sync() {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}?t=${Date.now()}`, { method: 'HEAD', cache: 'no-store' })
        const date = Date.parse(res.headers.get('date'))
        if (Number.isNaN(date)) return
        server = date + Number(res.headers.get('age') || 0) * 1000
        syncedAt = performance.now() // unaffected by clock changes
      } catch { /* offline: stays locked */ }
    }

    sync()
    addEventListener('focus', sync)
    const timer = setInterval(() => setTime(server === null
      ? { now: Date.now(), trusted: false }
      : { now: server + performance.now() - syncedAt, trusted: true }), 250)
    return () => { clearInterval(timer); removeEventListener('focus', sync) }
  }, [])

  const left = remaining(target, time.now)
  return { ...left, done: time.trusted && left.done }
}