import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = -100, y = -100, rx = x, ry = y, frame, seen = false

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!seen) { rx = x; ry = y; seen = true }
    }
    const follow = () => {
      const speed = still ? 1 : 0.14 // lower = longer delay
      rx += (x - rx) * speed
      ry += (y - ry) * speed
      dot.current.style.transform = `translate(${x}px, ${y}px)`
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      frame = requestAnimationFrame(follow)
    }

    addEventListener('pointermove', move)
    follow()
    return () => {
      removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  )
}