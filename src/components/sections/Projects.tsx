import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/animations'
import { projects, type Project } from '@/data/resume'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import TiltCard from '@/components/TiltCard'

const TRAFFIC_BARS = [38, 58, 46, 72, 55, 84, 66, 92]
// indices of the "attention" patches in the 4x4 ViT grid
const VIT_HOT_PATCHES = [5, 6, 9, 10]

/** Hand-built preview art per project — no stock screenshots, all CSS/SVG. */
function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative h-full min-h-[15rem] overflow-hidden rounded-xl border border-line bg-onyx">
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
        <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
        <div
          className={cn(
            'absolute inset-0',
            project.id === 'stroke-vit' &&
              'bg-gradient-to-br from-flame/[0.14] via-transparent to-primary/[0.12]',
            project.id === 'traffic-analysis' &&
              'bg-gradient-to-br from-primary/[0.12] via-transparent to-gold/[0.08]',
            project.id === 'sales-forecast' &&
              'bg-gradient-to-br from-gold/[0.1] via-transparent to-flame/[0.12]',
          )}
        />

        {/* Stroke ViT — CT patch grid with attention highlights + scan line */}
        {project.id === 'stroke-vit' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
            <div className="relative">
              <span className="absolute -top-7 left-0 rounded bg-gold px-1.5 py-0.5 text-[9px] font-bold text-void">
                ViT attention · CT scan
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'h-8 w-8 rounded-[5px] border sm:h-9 sm:w-9',
                      VIT_HOT_PATCHES.includes(i)
                        ? 'border-gold/70 bg-gold/25 shadow-[0_0_14px_rgba(255,193,7,0.35)]'
                        : 'border-line bg-white/[0.03]',
                    )}
                  />
                ))}
              </div>
              <motion.div
                aria-hidden
                className="absolute inset-x-[-10px] h-px bg-gradient-to-r from-transparent via-ember to-transparent"
                animate={{ top: ['2%', '98%', '2%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
              patch embedding → classification
            </span>
          </div>
        )}

        {/* Traffic analysis — animated bar chart */}
        {project.id === 'traffic-analysis' && (
          <div className="absolute inset-0 flex flex-col justify-end px-10 pb-10 pt-6">
            <div className="flex h-full items-end justify-center gap-2.5">
              {TRAFFIC_BARS.map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.07, ease: EASE }}
                  className={cn(
                    'w-5 rounded-t-md sm:w-6',
                    i === TRAFFIC_BARS.length - 1
                      ? 'bg-gradient-to-t from-flame/50 to-ember/90 shadow-[0_0_16px_rgba(255,138,80,0.3)]'
                      : 'bg-gradient-to-t from-primary/40 to-gold/90',
                  )}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 border-t border-line pt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
              <span>sessions</span>
              <span className="text-gold">·</span>
              <span>sources</span>
              <span className="text-gold">·</span>
              <span>duration</span>
            </div>
          </div>
        )}

        {/* Sales forecasting — history line + dashed forecast */}
        {project.id === 'sales-forecast' && (
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <svg viewBox="0 0 300 150" className="w-full max-w-[20rem]">
              {[30, 70, 110].map((y) => (
                <line key={y} x1="8" y1={y} x2="292" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              ))}
              <motion.path
                d="M10,118 C 45,108 65,112 95,88 S 150,62 180,66"
                fill="none"
                stroke="#FFC107"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: EASE }}
              />
              <motion.path
                d="M180,66 C 210,70 240,44 290,30"
                fill="none"
                stroke="#FF8A50"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 7"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 1.2 }}
              />
              <circle cx="180" cy="66" r="4.5" fill="#FFC107" opacity="0.95" />
              <circle cx="180" cy="66" r="9" fill="none" stroke="#FFC107" strokeWidth="1" opacity="0.4" />
              <text x="60" y="140" className="fill-zinc-500" style={{ fontSize: '9px', letterSpacing: '1.5px' }}>
                HISTORY
              </text>
              <text x="228" y="140" fill="#FF8A50" style={{ fontSize: '9px', letterSpacing: '1.5px' }}>
                FORECAST
              </text>
            </svg>
          </div>
        )}
      </div>

      {/* hover sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  )
}

function ProjectContent({ project, featured }: { project: Project; featured?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        {project.subtitle}
      </p>
      <h3
        className={cn(
          'font-display font-bold tracking-tight text-white',
          featured ? 'text-3xl' : 'text-xl',
        )}
      >
        {project.title}
      </h3>
      {project.note && (
        <Badge variant="flame" className="mt-2 w-fit">
          {project.note}
        </Badge>
      )}
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

      <ul className="mt-4 space-y-2">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2 text-[13px] leading-relaxed text-zinc-500">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
            {bullet}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        <Button asChild size="sm" variant="outline">
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </Button>
      </div>
    </div>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Three blades, <span className="text-gradient">three builds</span>
            </>
          }
          description="Medical-imaging deep learning, behavioral analytics, and forecasting — each build taken end to end, from raw data to decision."
        />

        {/* Featured project */}
        <Reveal>
          <TiltCard max={4} className="group mb-8">
            <div className="grid gap-6 rounded-2xl border border-line bg-panel/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/35 hover:shadow-[0_0_60px_rgba(245,158,11,0.12)] lg:grid-cols-5 lg:p-8">
              <div className="lg:col-span-3">
                <ProjectVisual project={featured} />
              </div>
              <div className="lg:col-span-2">
                <ProjectContent project={featured} featured />
              </div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Remaining projects */}
        <div className="grid gap-8 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.12}>
              <TiltCard max={6} className="group h-full">
                <div className="flex h-full flex-col gap-6 rounded-2xl border border-line bg-panel/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/35 hover:shadow-[0_0_50px_rgba(245,158,11,0.12)]">
                  <ProjectVisual project={project} />
                  <ProjectContent project={project} />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
