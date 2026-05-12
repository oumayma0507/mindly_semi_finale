import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/utilities/ui"

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl border border-transparent bg-[image:var(--mindly-gradient-primary)] font-[family-name:var(--font-zain)] font-bold text-[var(--mindly-white)] shadow-[var(--mindly-shadow-sm)] ring-offset-background transition-all duration-300 after:pointer-events-none after:absolute after:inset-0 after:bg-[var(--mindly-white)] after:opacity-0 after:transition-all after:duration-300 hover:-translate-y-[3px] hover:shadow-[var(--mindly-shadow-xl)] hover:after:opacity-[0.13] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mindly-primary-light)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-0 active:scale-[0.99] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "",
        default: "",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-[var(--mindly-border-violet)] bg-[var(--mindly-primary-soft-3)] text-[var(--mindly-primary-muted)] shadow-[var(--mindly-shadow-xs)] hover:shadow-[var(--mindly-shadow-sm)] hover:after:opacity-[0.18]",
        secondary:
          "border-[var(--mindly-border-violet)] bg-[var(--mindly-primary-soft-3)] text-[var(--mindly-primary-muted)] shadow-[var(--mindly-shadow-xs)] hover:shadow-[var(--mindly-shadow-sm)] hover:after:opacity-[0.18]",
        ghost: "border-transparent !bg-transparent text-[var(--mindly-primary-muted)] shadow-none hover:!bg-[var(--mindly-primary-soft-3)] hover:shadow-[var(--mindly-shadow-xs)]",
        link: "!border-transparent !bg-transparent text-primary !shadow-none underline-offset-4 hover:translate-y-0 hover:underline hover:!shadow-none hover:after:bg-transparent",
      },
      size: {
        default: "min-h-12 px-8 py-3 text-[16px]",
        sm: "min-h-11 px-7 py-2.5 text-[15px]",
        lg: "min-h-[52px] px-10 py-3 text-[17px]",
        icon: "h-10 w-10 rounded-xl p-0",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
