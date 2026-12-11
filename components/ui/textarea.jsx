import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    (<textarea
      className={cn(
        "soft3d-inset flex min-h-[64px] md:min-h-[88px] w-full rounded-xl px-3 py-2 md:px-4 md:py-3 text-xs md:text-base text-white placeholder:text-white/50 transition-all duration-200 focus-visible:outline-none focus-visible:shadow-[inset_0_4px_12px_rgba(0,0,0,0.36),0_0_14px_rgba(0,255,153,0.16)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props} />)
  );
})
Textarea.displayName = "Textarea"

export { Textarea }
