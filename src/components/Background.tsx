/**
 * Fixed ambient backdrop — gold and flame ambient lights over pure black,
 * with a film-grain noise layer. CSS-only, zero JS cost.
 */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full bg-primary/[0.08] blur-[150px] animate-pulse-glow" />
      <div className="absolute -bottom-48 -right-48 h-[34rem] w-[34rem] rounded-full bg-flame/[0.07] blur-[150px] animate-pulse-glow [animation-delay:2.5s]" />
      <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gold/[0.04] blur-[160px] animate-pulse-glow [animation-delay:1.2s]" />
      <div className="absolute inset-0 bg-noise opacity-[0.05]" />
    </div>
  )
}
