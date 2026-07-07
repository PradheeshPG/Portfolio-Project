import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { PAGES, type PageId } from '@/data/pages'

interface DockProps {
  active: PageId
  onNavigate: (page: PageId) => void
}

/** Floating bottom dock — the only way to move between pages. */
export default function Dock({ active, onNavigate }: DockProps) {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2"
    >
      <div className="glass flex items-center gap-0.5 rounded-full px-2 py-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.6)] sm:gap-1 sm:px-2.5 sm:py-2">
        {PAGES.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.9 }}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 sm:h-11 sm:w-11',
                isActive ? 'text-gold' : 'text-zinc-500 hover:text-zinc-100',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute inset-0 rounded-full border border-primary/40 bg-primary/15 shadow-[0_0_20px_rgba(245,158,11,0.35)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px]" />
              {/* tooltip */}
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-void/90 px-2 py-1 text-[10px] font-medium text-zinc-200 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
                {label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}
