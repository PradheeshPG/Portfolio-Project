import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/animations'
import { skillGroups } from '@/data/resume'
import { Card } from '@/components/ui/card'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              The <span className="text-gradient">arsenal</span>
            </>
          }
          description="Every tool has been battle-tested in an internship, a project, or a paper — nothing here is shelf decoration."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon
            const flame = group.accent === 'flame'
            return (
              <Reveal key={group.title} delay={(groupIndex % 3) * 0.1}>
                <Card
                  className={cn(
                    'group h-full p-6 hover:-translate-y-1.5',
                    flame
                      ? 'hover:border-flame/40 hover:shadow-[0_0_40px_rgba(255,87,34,0.16)]'
                      : 'hover:border-primary/40 hover:shadow-[0_0_40px_rgba(245,158,11,0.14)]',
                  )}
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-500 group-hover:scale-110',
                        flame
                          ? 'border-flame/30 bg-flame/10 text-ember shadow-[0_0_18px_rgba(255,87,34,0.2)]'
                          : 'border-primary/30 bg-primary/10 text-gold shadow-[0_0_18px_rgba(245,158,11,0.2)]',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                  </div>

                  <div className="space-y-4">
                    {group.skills.map((skill, skillIndex) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="text-zinc-300">{skill.name}</span>
                          <span
                            className={cn(
                              'text-xs font-semibold',
                              flame ? 'text-ember' : 'text-gold',
                            )}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{
                              duration: 1.1,
                              delay: 0.15 + skillIndex * 0.08,
                              ease: EASE,
                            }}
                            className={cn(
                              'h-full rounded-full',
                              flame
                                ? 'bg-gradient-to-r from-flame to-ember shadow-[0_0_10px_rgba(255,138,80,0.5)]'
                                : 'bg-gradient-to-r from-primary via-gold to-sun shadow-[0_0_10px_rgba(255,193,7,0.5)]',
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
