import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/utilities/ui"

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl border border-transparent bg-[linear-gradient(90deg,#895EF8_0%,#A987FF_100%)] font-[family-name:var(--font-zain)] font-bold text-white shadow-[0_8px_28px_rgba(137,94,248,0.42)] ring-offset-background transition-all duration-300 after:pointer-events-none after:absolute after:inset-0 after:bg-white/0 after:transition-all after:duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_40px_rgba(137,94,248,0.54)] hover:after:bg-white/[0.13] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA5E7] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-0 active:scale-[0.99] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-[#cfc0f5] bg-[#f0ebff] text-[#6a4de0] shadow-[0_8px_20px_rgba(183,114,213,0.18)] hover:shadow-[0_14px_34px_rgba(183,114,213,0.28)] hover:after:bg-white/[0.18]",
        secondary:
          "border-[#cfc0f5] bg-[#f0ebff] text-[#6a4de0] shadow-[0_8px_20px_rgba(183,114,213,0.18)] hover:shadow-[0_14px_34px_rgba(183,114,213,0.28)] hover:after:bg-white/[0.18]",
        ghost: "border-transparent !bg-transparent text-[#6a4de0] shadow-none hover:!bg-[#f0ebff] hover:shadow-[0_8px_20px_rgba(183,114,213,0.18)]",
        link: "!border-transparent !bg-transparent text-primary !shadow-none underline-offset-4 hover:translate-y-0 hover:underline hover:!shadow-none hover:after:bg-transparent",
      },
      size: {
        default: "min-h-12 px-8 py-3 text-[16px]",
        sm: "min-h-11 px-7 py-2.5 text-[15px]",
        lg: "min-h-[52px] px-10 py-3 text-[17px]",
        icon: "h-10 w-10 rounded-xl p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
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
