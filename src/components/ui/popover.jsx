"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Popover({ ...props }) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

const popoverTriggerVariants = cva("", {
  variants: {
    variant: {
      primary:
        "border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm   duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 data-[state=open]:shadow-input-stroke data-[state=open]:border-transparent data-[state=open]:ring-1 data-[state=open]:ring-purple-600 border border-neutral-1100/31 px-3 focus:ring-1 focus:ring-offset-2 focus-visible:ring-1 focus-visible:ring-offset-2 focus:ring-purple-900 focus-visible:ring-purple-900 focus:outline-none focus-visible:outline-none",
      default: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function PopoverTrigger({ className, variant, ...props }) {
  return (
    <PopoverPrimitive.Trigger
      data-slot="popover-trigger"
      className={cn(popoverTriggerVariants({ variant, className }))}
      {...props}
    />
  );
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  variant,
  ...props
}) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
          variant === "primary" &&
            "border-neutral-1100/6 pop-shadow-sm rounded-lg border-4 bg-white p-1",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({ ...props }) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
