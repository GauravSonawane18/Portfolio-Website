import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    (<input
      type={type}
      className={cn(
        "soft3d-inset flex w-full min-w-0 h-[30px] md:h-[42px] rounded-xl font-light px-3 py-1.5 md:px-4 md:py-3 text-xs md:text-base text-white placeholder:text-white/50 outline-none transition-all duration-200 focus:shadow-[inset_0_4px_12px_rgba(0,0,0,0.36),0_0_14px_rgba(0,255,153,0.16)]",
        className
      )}
      ref={ref}
      {...props} />)
  );
})
Input.displayName = "Input"

export { Input }
