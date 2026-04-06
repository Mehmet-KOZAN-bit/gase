import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
}

export function buttonVariants({ variant = "default", size = "default", className }: { variant?: string, size?: string, className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50",
    {
      "bg-accent text-white hover:bg-accent-hover": variant === "default",
      "border border-border bg-transparent hover:bg-card hover:text-foreground": variant === "outline",
      "hover:bg-card hover:text-foreground": variant === "ghost",
      "text-accent underline-offset-4 hover:underline": variant === "link",
      "h-10 px-4 py-2": size === "default",
      "h-9 rounded-md px-3": size === "sm",
      "h-11 rounded-md px-8 text-base": size === "lg",
      "h-10 w-10": size === "icon",
    },
    className
  )
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
        <button
          ref={ref}
          className={buttonVariants({ variant, size, className })}
          {...props}
        />
    )
  }
)
Button.displayName = "Button"

export { Button }
