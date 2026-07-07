import { aboutParagraphs, quickFacts, stats } from '@/data/resume'
import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import CountUp from '@/components/CountUp'

export default function About() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Turning raw data into <span className="text-gradient">sharp decisions</span>
            </>
          }
        />

        <div className="grid items-start gap-12 lg:grid-cols-3">
          {/* Bio */}
          <div className="lg:col-span-2">
            {aboutParagraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <p className="mb-5 leading-relaxed text-zinc-400">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {/* Quick facts */}
          <Reveal delay={0.2} x={24} y={0}>
            <div className="grid gap-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.04]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_8px_rgba(255,193,7,0.8)]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      {fact.label}
                    </p>
                    <p className="truncate text-sm text-zinc-200">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <Card className="group px-6 py-7 text-center hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[0_0_36px_rgba(245,158,11,0.15)]">
                <p className="font-display text-4xl font-bold text-gradient md:text-5xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-zinc-500 md:text-sm">
                  {stat.label}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
