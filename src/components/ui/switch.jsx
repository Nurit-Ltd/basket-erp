"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const switchVariants = cva(
  "peer inline-flex shrink-0 items-center rounded-full border transition-all outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "h-5 w-8.5 border-transparent shadow-xs data-[state=unchecked]:bg-input data-[state=checked]:bg-purple-700 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        primary:
          "h-5 w-[34px] flex px-1 data-[state=unchecked]:border-neutral-1100/31 data-[state=unchecked]:bg-white data-[state=checked]:border-purple-700 data-[state=checked]:bg-purple-700 data-[state=checked]:justify-start data-[state=checked]:justify-end duration-200 ease-out [&:hover_[data-slot=switch-thumb]]:w-4  ",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const thumbVariants = cva(
  "pointer-events-none block rounded-full ring-0 transition-all",
  {
    variants: {
      variant: {
        default:
          "size-3 bg-white data-[state=unchecked]:bg-neutral-1100/31 data-[state=checked]:translate-x-4.5 data-[state=unchecked]:translate-x-0.5",
        primary:
          "relative h-3 w-3 data-[state=unchecked]:bg-neutral-1100/31 data-[state=checked]:bg-white duration-200 ease-out",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Switch({ className, variant, ...props }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(switchVariants({ variant }), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(thumbVariants({ variant }))}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
