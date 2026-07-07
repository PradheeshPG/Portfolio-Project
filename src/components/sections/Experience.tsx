import { CalendarDays, ChevronRight, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { experience } from '@/data/resume'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where the blade was <span className="text-gradient">sharpened</span>
            </>
          }
          description="Internships where I shipped real models, worked with real data, and learned what production AI actually demands."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* timeline spine */}
          <div
            aria-hidden
            className="absolute bottom-4 left-[13px] top-2 w-px bg-gradient-to-b from-primary via-gold/40 to-flame md:left-1/2 md:-translate-x-1/2"
          />

          {experience.map((job, i) => {
            const leftSide = i % 2 === 0
            return (
              <div
                key={job.company}
                className="relative mb-12 pl-12 last:mb-0 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
              >
                {/* timeline node */}
                <span
                  aria-hidden
                  className="absolute left-[13px] top-8 z-10 -translate-x-1/2 md:left-1/2"
                >
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/50" />
                    <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-gold bg-void shadow-[0_0_12px_rgba(255,193,7,0.7)]" />
                  </span>
                </span>

                <Reveal
                  x={leftSide ? -40 : 40}
                  y={0}
                  className={cn(leftSide ? 'md:col-start-1' : 'md:col-start-2')}
                >
                  <Card className="group p-6 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[0_0_40px_rgba(245,158,11,0.14)] md:p-7">
                    <div className="mb-4 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-flame/20 font-display text-sm font-bold text-gold">
                        {job.monogram}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold leading-snug text-white">
                          {job.role}
                        </h3>
                        <p className="text-sm font-medium text-gold">{job.company}</p>
                      </div>
                    </div>

                    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-primary" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        {job.location}
                      </span>
                    </div>

                    <ul className="mb-5 space-y-2.5">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-zinc-400">
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </Card>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
