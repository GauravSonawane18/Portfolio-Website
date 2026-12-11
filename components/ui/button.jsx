import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-base font-semibold ring-offset-white transition-all duration-200",
  {
    variants: {
      variant: {
        default: "soft3d-pill-accent text-primary",
        primary: "soft3d-tile text-white",
        outline:
          "soft3d-tile text-accent shadow-[0_8px_18px_-6px_rgba(0,0,0,0.14),inset_0_0_14px_rgba(0,255,153,0.12)] hover:text-primary hover:soft3d-pill-accent",
      },
      size: {
        default: "h-[44px] px-6",
        sm: "h-[36px] px-4",
        md: "h-[44px] px-6",
        lg: "h-[48px] px-8 text-sm uppercase tracking-[2px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
