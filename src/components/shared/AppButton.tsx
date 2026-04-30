'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utilities/ui'

const appButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[18px] bg-[linear-gradient(90deg,var(--mindly-primary),var(--mindly-primary-light))] text-center font-[family-name:var(--font-zain)] text-[15px] font-bold leading-none tracking-normal text-[var(--mindly-white)] shadow-[0_14px_32px_rgba(137,94,248,0.26)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mindly-primary-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mindly-bg)] disabled:pointer-events-none disabled:opacity-60 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(137,94,248,0.34)] active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          '',
      },
      size: {
        sm: 'px-4 py-2 text-[13px]',
        md: 'px-6 py-3 text-[15px]',
        lg: 'px-8 py-3.5 text-[16px]',
      },
      fullWidth: {
        true: 'w-full px-6 py-3.5',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  },
)

type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof appButtonVariants> & {
    asChild?: boolean
  }

export function AppButton({ className, variant, size, fullWidth, asChild = false, ...props }: AppButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn(appButtonVariants({ variant, size, fullWidth }), className)} {...props} />
}
