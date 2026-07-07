import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/resume'
import { EASE } from '@/lib/animations'
import SwordMark from '@/components/SwordMark'

/** Minimal fixed top bar — brand on the left, socials on the right. */
export default function TopBar() {
  return (
    <motion.header
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] bg-gradient-to-b from-void/85 via-void/40 to-transparent"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <span className="pointer-events-auto flex items-center gap-3">
          <SwordMark />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Siddarth<span className="text-gold">.</span>
          </span>
        </span>

        <div className="pointer-events-auto flex items-center gap-2">
          {[
            { href: profile.github, icon: Github, label: 'GitHub' },
            { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/[0.03] text-zinc-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-gold hover:shadow-[0_0_18px_rgba(245,158,11,0.3)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </motion.header>
  )
}
