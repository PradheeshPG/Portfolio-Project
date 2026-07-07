import { CalendarDays, FileText, MapPin, Trophy } from 'lucide-react'
import { education, publications } from '@/data/resume'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              The <span className="text-gradient">training grounds</span>
            </>
          }
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute bottom-4 left-[13px] top-2 w-px bg-gradient-to-b from-primary via-gold/40 to-flame"
          />

          {education.map((entry, i) => {
            const Icon = entry.icon
            return (
              <div key={entry.institution} className="relative mb-10 pl-12 last:mb-0">
                <span aria-hidden className="absolute left-[13px] top-8 z-10 -translate-x-1/2">
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/50" />
                    <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-gold bg-void shadow-[0_0_12px_rgba(255,193,7,0.7)]" />
                  </span>
                </span>

                <Reveal x={40} y={0} delay={i * 0.12}>
                  <Card className="group p-6 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_0_40px_rgba(245,158,11,0.13)] md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-flame/20 text-gold">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold leading-snug text-white">
                            {entry.institution}
                          </h3>
                          <p className="mt-0.5 text-sm text-zinc-400">{entry.degree}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays className="h-3.5 w-3.5 text-primary" />
                              {entry.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-primary" />
                              {entry.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="gold" className="shrink-0">
                        {entry.score}
                      </Badge>
                    </div>
                  </Card>
                </Reveal>
              </div>
            )
          })}
        </div>

        {/* Research & publications */}
        <Reveal className="mx-auto mt-16 max-w-3xl" delay={0.15}>
          <Card className="relative overflow-hidden p-6 md:p-8">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-flame/[0.12] blur-[70px]"
            />
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-flame/30 bg-flame/10 text-ember shadow-[0_0_18px_rgba(255,87,34,0.2)]">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Research &amp; Publications
                </h3>
                <p className="text-xs text-zinc-500">Peer-reviewed research</p>
              </div>
            </div>
            <div className="space-y-5">
              {publications.map((publication) => (
                <div key={publication.title} className="flex gap-4">
                  <FileText className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-zinc-200">{publication.title}</p>
                      <Badge variant="flame">{publication.type}</Badge>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">
                      {publication.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
