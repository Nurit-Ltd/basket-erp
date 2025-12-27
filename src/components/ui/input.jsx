import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  "min-w-0 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        primary:
          "font-archivo text-neutral-1100 focus-visible:shadow-input-stroke border-neutral-1100/31 focus:shadow-input-stroke h-8 w-full max-w-50 rounded-sm border bg-white pr-9 text-sm tracking-[0.02em] transition-all duration-200 ease-out hover:border-transparent hover:ring-2 hover:ring-purple-600 focus:border-transparent focus:ring-1 focus:ring-purple-600 focus-visible:border-transparent focus-visible:ring-1 focus-visible:ring-purple-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Input({
  className,
  type,
  variant,
  ...props
}) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(inputVariants({ variant, className }))}
      {...props} />
  );
}

export { Input, inputVariants }
