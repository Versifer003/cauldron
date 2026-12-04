import { useEffect, useRef } from 'react'

// Floating dust: ~36 gold motes drifting up on a canvas. Pauses off-screen and for reduced motion.
export function Dust({ count = 36, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf, visible = true
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const motes = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8,
      v: 0.00012 + Math.random() * 0.00035, sway: Math.random() * Math.PI * 2, a: 0.25 + Math.random() * 0.55,
    }))
    const size = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t = 0) => {
      ctx.clearRect(0, 0, w, h)
      for (const m of motes) {
        if (!reduce) {
          m.y -= m.v * 16
          if (m.y < -0.02) { m.y = 1.02; m.x = Math.random() }
        }
        const x = (m.x + Math.sin(t / 3200 + m.sway) * 0.012) * w
        const twinkle = reduce ? 1 : 0.6 + 0.4 * Math.sin(t / 900 + m.sway * 3)
        ctx.beginPath()
        ctx.fillStyle = `rgba(222, 190, 128, ${m.a * twinkle})`
        ctx.arc(x, m.y * h, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    size(); draw(); io.observe(canvas)
    addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size) }
  }, [count])
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}

// A winged golden ball, drawn from scratch: bobs slowly, wings flutter (CSS in index.css).
export function Snitch({ className = '' }) {
  return (
    <svg viewBox="0 0 180 90" className={`snitch ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id="ball" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset="0.45" stopColor="#d9b26a" />
          <stop offset="1" stopColor="#8a6424" />
        </radialGradient>
        <linearGradient id="feather" x1="0" x2="1">
          <stop offset="0" stopColor="#f6ead0" stopOpacity="0.15" />
          <stop offset="1" stopColor="#f6ead0" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="featherR" x1="1" x2="0">
          <stop offset="0" stopColor="#f6ead0" stopOpacity="0.15" />
          <stop offset="1" stopColor="#f6ead0" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g className="wing-l">
        <path d="M78 46C58 24 26 14 4 18c16 6 26 12 34 20-12-2-22 0-30 6 16 0 30 2 40 8-8 2-14 6-18 12 18-6 34-8 48-10Z" fill="url(#feather)" stroke="#e9d6ad" strokeOpacity="0.6" strokeWidth="0.8" />
      </g>
      <g className="wing-r">
        <path d="M102 46c20-22 52-32 74-28-16 6-26 12-34 20 12-2 22 0 30 6-16 0-30 2-40 8 8 2 14 6 18 12-18-6-34-8-48-10Z" fill="url(#featherR)" stroke="#e9d6ad" strokeOpacity="0.6" strokeWidth="0.8" />
      </g>
      <circle cx="90" cy="48" r="15" fill="url(#ball)" />
      <path d="M77 44c8 4 18 4 26 0M80 54c6 3 14 3 20 0" stroke="#7a5520" strokeOpacity="0.55" strokeWidth="1" fill="none" />
    </svg>
  )
}
