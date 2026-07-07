import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Soft golden spotlight that trails the pointer — the lightweight
 * replacement for the old custom cursor. One node, transform-only,
 * native cursor stays visible. Desktop only; respects reduced motion.
 */
export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 3
    let x = targetX
    let y = targetY
    let raf = 0

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }
    const loop = () => {
      x += (targetX - x) * 0.09
      y += (targetY - y) * 0.09
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [reduced])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[3] h-[640px] w-[640px] rounded-full mix-blend-screen"
      style={{
        background:
          'radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, rgba(255, 87, 34, 0.05) 38%, transparent 68%)',
      }}
    />
  )
}
