import { useEffect, useState } from 'react'
export function remaining(target, now) {
  const s = Math.max(0, Math.ceil((target - now) / 1000))
  return { done: s === 0, days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}
export function useCountdown(target) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(t) }, [])
  return remaining(target, now)
}
