import { BadgeCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { certifications } from '@/data/resume'
import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Certifications"
          title={
            <>
              Proof of <span className="text-gradient">discipline</span>
            </>
          }
          description="Credentials from Cisco, IBM COGNOS, GUVI, and an intensive Python bootcamp — each one a deliberate rep in the training log."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, i) => {
            const Icon = certification.icon
            const flame = certification.accent === 'flame'
            return (
              <Reveal key={certification.title} delay={(i % 3) * 0.1}>
                <Card
                  className={cn(
                    'group h-full p-6 hover:-translate-y-1.5',
                    flame
                      ? 'hover:border-flame/40 hover:shadow-[0_0_36px_rgba(255,87,34,0.16)]'
                      : 'hover:border-primary/40 hover:shadow-[0_0_36px_rgba(245,158,11,0.15)]',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3',
                        flame
                          ? 'border-flame/30 bg-flame/10 text-ember'
                          : 'border-primary/30 bg-primary/10 text-gold',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <BadgeCheck
                      className={cn(
                        'h-5 w-5 opacity-60 transition-opacity duration-300 group-hover:opacity-100',
                        flame ? 'text-ember' : 'text-gold',
                      )}
                    />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold leading-snug text-white">
                    {certification.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-500">{certification.issuer}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
