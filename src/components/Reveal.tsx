import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/animations'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  x?: number
  blur?: boolean
}

/** Blur-fade reveal when the element scrolls into view. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  blur = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: blur ? 'blur(8px)' : 'none' }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: blur ? 'blur(0px)' : 'none' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
