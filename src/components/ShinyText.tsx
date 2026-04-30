"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

type ShimmeringTextProps = {
  text: string
  duration?: number
  transition?: unknown
  wave?: boolean
  color?: string
  shimmeringColor?: string
} & Omit<React.HTMLAttributes<HTMLSpanElement>, "children">

function ShimmeringText({
  text,
  duration = 1,
  transition,
  wave = false,
  className,
  color = "var(--color-neutral-500)",
  shimmeringColor = "var(--color-neutral-300)",
  ...props
}: ShimmeringTextProps) {
  void duration
  void transition
  void wave

  return (
    <span
      className={cn("relative inline-block [perspective:500px]", className)}
      style={
        {
          "--shimmering-color": shimmeringColor,
          "--color": color,
          color: "var(--color)",
        } as React.CSSProperties
      }
      {...(props as any)}
    >
      {text?.split("")?.map((char, i) => (
        <span className="inline-block whitespace-pre [transform-style:preserve-3d]" key={i}>
          {char}
        </span>
      ))}
    </span>
  )
}

export { ShimmeringText, type ShimmeringTextProps }
export default ShimmeringText
