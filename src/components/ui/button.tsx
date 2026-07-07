import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-primary to-gold text-void shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(245,158,11,0.55)]',
        outline:
          'border border-line bg-white/[0.02] text-zinc-200 backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary/60 hover:text-white hover:shadow-[0_0_24px_rgba(245,158,11,0.22)]',
        ghost: 'text-zinc-300 hover:bg-white/5 hover:text-white',
        flame:
          'bg-gradient-to-r from-flame to-ember text-white shadow-[0_0_24px_rgba(255,87,34,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(255,87,34,0.5)]',
      },
      size: {
        default: 'h-11 px-6 text-sm',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function spawnRipple(event: React.MouseEvent<HTMLElement>) {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  const diameter = Math.max(rect.width, rect.height)
  const span = document.createElement('span')
  span.className = 'ripple'
  span.style.width = span.style.height = `${diameter}px`
  span.style.left = `${event.clientX - rect.left - diameter / 2}px`
  span.style.top = `${event.clientY - rect.top - diameter / 2}px`
  el.appendChild(span)
  window.setTimeout(() => span.remove(), 650)
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onMouseDown, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => {
          spawnRipple(e)
          onMouseDown?.(e)
        }}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
