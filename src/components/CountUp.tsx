import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'

interface CountUpProps {
  to: number
  suffix?: string
  duration?: number
}

export default function CountUp({ to, suffix = '', duration = 1.6 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = `${Math.round(value)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix, duration])

  return <span ref={ref}>0{suffix}</span>
}
