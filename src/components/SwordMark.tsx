import { cn } from '@/lib/utils'

/** Three-blade slash mark — a quiet nod to Santoryu. */
export default function SwordMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('h-8 w-8', className)} aria-hidden>
      <rect width="64" height="64" rx="14" className="fill-panel" />
      <rect
        width="63"
        height="63"
        x="0.5"
        y="0.5"
        rx="13.5"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
      />
      <g strokeLinecap="round" strokeWidth="5" fill="none">
        <path d="M14 46 L36 16" stroke="#F59E0B" />
        <path d="M25 51 L47 21" stroke="#FFC107" />
        <path d="M36 56 L58 26" stroke="#FF5722" />
      </g>
    </svg>
  )
}
