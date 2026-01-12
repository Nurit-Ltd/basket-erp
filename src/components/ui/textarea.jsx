import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textareaVariants = cva(
  "min-w-0 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] focus-visible:ring-[3px] md:text-sm",
        primary:
          "font-archivo text-neutral-1100 focus-visible:shadow-input-stroke border-neutral-1100/31 focus:shadow-input-stroke min-h-16 w-full rounded-sm border bg-white p-2 text-sm tracking-[0.02em] transition-all duration-200 ease-out hover:border-transparent hover:ring-2 hover:ring-purple-600 focus:border-transparent focus:ring-1 focus:ring-purple-600 focus-visible:border-transparent focus-visible:ring-1 focus-visible:ring-purple-600 flex",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Textarea({ className, variant, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Textarea, textareaVariants };
