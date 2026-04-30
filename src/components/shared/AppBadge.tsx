'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utilities/ui'

export const appBadgeCtaClass =
  "inline-flex min-h-12 min-w-[245px] items-center justify-center rounded-[18px] border border-transparent bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] px-6 py-3 text-[15px] font-bold text-[var(--mindly-white)] shadow-[0_14px_32px_rgba(137,94,248,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(137,94,248,0.34)] active:scale-[0.98]"

export const appBadgeCtaCompactClass =
  "inline-flex items-center justify-center rounded-[14px] border border-transparent bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] px-4 py-2 text-[13px] font-bold text-[var(--mindly-white)] shadow-[0_10px_24px_rgba(137,94,248,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(137,94,248,0.30)] active:scale-[0.98]"

export const appBadgeCtaSecondaryClass =
  "inline-flex min-h-12 min-w-[245px] items-center justify-center rounded-[18px] border border-[var(--mindly-lavender-700)] bg-white px-6 py-3 text-[15px] font-bold text-[var(--mindly-primary-muted)] shadow-[0_14px_32px_rgba(137,94,248,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--mindly-lavender-900)] hover:text-[var(--mindly-primary)] hover:shadow-[0_18px_42px_rgba(137,94,248,0.24)] active:scale-[0.98]"

export const sectionBadgeClass =
  "inline-flex items-center gap-2 rounded-full border border-[var(--mindly-primary)]/35 bg-white px-5 py-2 font-[family-name:var(--font-zain)] text-[13.5px] font-bold leading-none text-[var(--mindly-primary)] shadow-[0_8px_24px_rgba(137,94,248,0.08)]"

export const sectionBadgeDotClass =
  "h-2 w-2 rounded-full bg-[var(--mindly-primary)]"

export const sectionBadgeUpperClass =
  `${sectionBadgeClass} uppercase tracking-[0.18em]`

const appBadgeVariants = cva(
  'inline-flex items-center gap-2 border border-[var(--mindly-lavender-700)] bg-[var(--mindly-lavender-300)] font-[family-name:var(--font-zain)] font-bold leading-none text-[var(--mindly-primary-muted)]',
  {
    variants: {
      variant: {
        soft: 'border-[var(--mindly-lavender-700)] bg-[var(--mindly-lavender-300)] text-[var(--mindly-primary-muted)]',
        outline: 'border-[var(--mindly-lavender-700)] bg-white/70 text-[var(--mindly-primary-muted)]',
      },
      size: {
        xs: 'px-3 py-1 text-[11px]',
        sm: 'px-3.5 py-1.5 text-[12px]',
        md: 'px-4 py-2 text-[13px]',
        lg: 'px-4.5 py-2.5 text-[14px]',
      },
      casing: {
        normal: '',
        upper: 'uppercase',
      },
      radius: {
        full: 'rounded-full',
        pill: 'rounded-full',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'soft',
      size: 'md',
      casing: 'normal',
      radius: 'full',
    },
  },
)

type AppBadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof appBadgeVariants> & {
    asChild?: boolean
    dot?: boolean
    dotClassName?: string
    icon?: ReactNode
  }

export function AppBadge({
  asChild = false,
  className,
  dot,
  dotClassName,
  icon,
  variant,
  size,
  casing,
  radius,
  children,
  ...props
}: AppBadgeProps) {
  const Comp = asChild ? Slot : 'span'

  if (asChild) {
    return (
      <Comp
        className={cn(appBadgeVariants({ variant, size, casing, radius }), className)}
        {...props}
      >
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={cn(appBadgeVariants({ variant, size, casing, radius }), className)}
      {...props}
    >
      {dot && <span className={cn('h-2 w-2 rounded-full bg-current', dotClassName)} />}
      {icon}
      {children}
    </Comp>
  )
}
