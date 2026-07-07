import { useState, type FormEvent } from 'react'
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '@/data/resume'
import { Button } from '@/components/ui/button'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import Magnetic from '@/components/Magnetic'

const CONTACT_ROWS = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Github, label: 'GitHub', value: `@${profile.githubHandle}`, href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinName, href: profile.linkedin },
]

const inputClasses =
  'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none transition-all duration-300 focus:border-primary/60 focus:bg-primary/[0.03] focus:shadow-[0_0_20px_rgba(245,158,11,0.12)]'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'your website'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">legendary</span>
            </>
          }
          description="Open to data analyst and AI/ML roles, freelance analytics work, and research collaborations. My inbox is the fastest route."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Contact details */}
          <div className="space-y-3">
            {CONTACT_ROWS.map((row, i) => {
              const Icon = row.icon
              const inner = (
                <>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.08] text-gold transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_18px_rgba(245,158,11,0.3)]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      {row.label}
                    </p>
                    <p className="truncate text-sm text-zinc-200 transition-colors group-hover:text-gold">
                      {row.value}
                    </p>
                  </div>
                </>
              )
              const classes =
                'group flex w-full items-center gap-4 rounded-2xl border border-line bg-white/[0.02] px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.03]'
              return (
                <Reveal key={row.label} delay={i * 0.08} x={-24} y={0}>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className={classes}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={classes}>{inner}</div>
                  )}
                </Reveal>
              )
            })}
          </div>

          {/* Message form */}
          <Reveal x={24} y={0} delay={0.1}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    className={inputClasses}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className={inputClasses}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-zinc-400">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell me about the role, the project, or the problem…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <Magnetic className="mt-6 w-full">
                <Button type="submit" size="lg" className="group w-full">
                  Send Message
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </Magnetic>
              <p className="mt-3 text-center text-[11px] text-zinc-600">
                Opens your email client — no data is stored on this site.
              </p>
            </form>
          </Reveal>
        </div>

        <p className="mt-16 text-center text-[11px] text-zinc-600">
          © {new Date().getFullYear()} Siddarth V · Forged with React &amp; TypeScript
        </p>
      </div>
    </section>
  )
}
