import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { ArrowRight, Award, BadgeCheck, Download } from 'lucide-react'
import { EASE } from '@/lib/animations'
import { profile } from '@/data/resume'
import type { PageId } from '@/data/pages'
import { useTypewriter } from '@/hooks/useTypewriter'
import { Button } from '@/components/ui/button'
import Magnetic from '@/components/Magnetic'
import ParticleField from '@/components/ParticleField'
import TiltCard from '@/components/TiltCard'
import portrait from '@/assets/sid.jpeg'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 26, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: EASE },
  },
}

/** Circular rotating "My Projects" call-to-action. */
function ProjectsOrbit({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="View my projects"
      className="group relative h-28 w-28 shrink-0 sm:h-32 sm:w-32"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id="orbit-path"
            d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
            fill="none"
          />
        </defs>
        <text
          className="fill-zinc-400 uppercase transition-colors duration-300 group-hover:fill-gold"
          style={{ fontSize: '8px', letterSpacing: '2.4px' }}
        >
          <textPath href="#orbit-path">· My Projects · My Projects </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-gold backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_28px_rgba(245,158,11,0.45)]">
        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </button>
  )
}

interface HeroProps {
  onNavigate: (page: PageId) => void
}

export default function Hero({ onNavigate }: HeroProps) {
  const typed = useTypewriter(profile.roles)
  const reduced = useReducedMotion()

  // Mouse parallax for the ambient blobs
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 40, damping: 20 })
  const smy = useSpring(my, { stiffness: 40, damping: 20 })
  const goldX = useTransform(smx, (v) => v * 36)
  const goldY = useTransform(smy, (v) => v * 24)
  const flameX = useTransform(smx, (v) => v * -28)
  const flameY = useTransform(smy, (v) => v * -18)

  useEffect(() => {
    if (reduced) return
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2)
      my.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my, reduced])

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-24 lg:pt-16">
      {/* Layered backdrop */}
      <div aria-hidden className="absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]" />
        <motion.div
          style={{ x: goldX, y: goldY }}
          className="absolute left-[6%] top-[14%] h-[26rem] w-[26rem] rounded-full bg-primary/[0.15] blur-[130px]"
        />
        <motion.div
          style={{ x: flameX, y: flameY }}
          className="absolute bottom-[8%] right-[4%] h-[24rem] w-[24rem] rounded-full bg-flame/[0.13] blur-[130px]"
        />
        {/* Diable Jambe watermark */}
        <span className="pointer-events-none absolute -left-[2%] bottom-0 select-none font-display text-[30vw] font-bold leading-none text-white/[0.016]">
          火
        </span>
        <ParticleField />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left — intro */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-7">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-xs font-medium tracking-wide text-gold backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Open to Data &amp; AI roles
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Siddarth <span className="text-gradient">V</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex min-h-11 items-center font-display text-2xl font-semibold text-zinc-200 sm:text-4xl"
          >
            <span>
              I&apos;m <span className="text-gradient">{typed}</span>
            </span>
            <span className="ml-1.5 inline-block h-7 w-[3px] animate-blink rounded-full bg-gold sm:h-9" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500"
          >
            B.Tech AI &amp; Data Science <span className="text-gold">@ United Institute of Technology</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
          >
            {profile.headline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-7">
            <ProjectsOrbit onClick={() => onNavigate('projects')} />
            <Magnetic>
              <Button asChild size="lg">
                <a href={profile.resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right — portrait */}
        <motion.div
          initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem]"
        >
          <TiltCard max={6}>
            {/* rotating conic glow ring */}
            <div
              aria-hidden
              className="absolute -inset-[3px] rounded-[1.8rem] bg-[conic-gradient(from_0deg,#F59E0B,#FF5722,#FFD54F,#F59E0B)] opacity-60 blur-[6px] animate-spin-slow"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-panel">
              <img
                src={portrait}
                alt="Siddarth V"
                className="h-full w-full object-cover object-[22%_28%] transition-transform duration-700 hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-lg font-semibold text-white">Siddarth V</p>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
                  Data · AI · Insights
                </p>
              </div>
            </div>
          </TiltCard>

          {/* floating credential chips */}
          <motion.div
            className="glass absolute -right-6 top-6 hidden items-center gap-2 rounded-2xl px-4 py-2.5 sm:flex"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Award className="h-4 w-4 text-gold" />
            <span className="text-xs font-medium text-zinc-200">IJARESM Published</span>
          </motion.div>
          <motion.div
            className="glass absolute -left-6 bottom-8 hidden items-center gap-2 rounded-2xl px-4 py-2.5 sm:flex"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <BadgeCheck className="h-4 w-4 text-ember" />
            <span className="text-xs font-medium text-zinc-200">IBM Certified Analytics</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
