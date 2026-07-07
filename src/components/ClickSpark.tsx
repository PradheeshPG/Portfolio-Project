import { useEffect, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'

interface Burst {
  id: number
  x: number
  y: number
}

let burstId = 0

/** Diable Jambe click burst — a flame ring + sparks at every click. Pure CSS animation. */
export default function ClickSpark() {
  const [bursts, setBursts] = useState<Burst[]>([])
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const onPointerDown = (e: PointerEvent) => {
      const id = ++burstId
      // cap concurrent bursts so rapid clicking stays cheap
      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }])
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id))
      }, 800)
    }
    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [reduced])

  if (reduced || bursts.length === 0) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[95] overflow-hidden">
      {bursts.map((burst) => (
        <span key={burst.id} className="absolute" style={{ left: burst.x, top: burst.y }}>
          <span className="spark-ring" />
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="spark-dot"
              style={{ '--spark-angle': `${i * 45}deg` } as CSSProperties}
            />
          ))}
        </span>
      ))}
    </div>
  )
}
