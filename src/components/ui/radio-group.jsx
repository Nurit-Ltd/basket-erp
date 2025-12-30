"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { FaCircle } from "react-icons/fa";

import { cn } from "@/lib/utils";

function RadioGroup({ className, ...props }) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

function RadioGroupItem({ className, variant = "default", ...props }) {
  if (variant === "primary") {
    return (
      <div className="group/radio relative flex h-8 w-8 cursor-pointer items-center justify-center">
        <RadioGroupPrimitive.Item
          data-slot="radio-group-item"
          className={cn(
            "border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 data-[state=unchecked]:text-neutral-1100/31 relative z-10 aspect-square size-4 shrink-0 cursor-pointer rounded-full border bg-white text-purple-700 shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        >
          <RadioGroupPrimitive.Indicator
            data-slot="radio-group-indicator"
            className="relative flex items-center justify-center"
          >
            <FaCircle className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 border-none fill-purple-700" />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
        <div className="absolute top-1/2 left-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-100 duration-300 group-hover/radio:h-8 group-hover/radio:w-8 group-hover/radio:opacity-100" />
      </div>
    );
  }

  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 data-[state=unchecked]:text-neutral-1100/31 aspect-square size-4 shrink-0 rounded-full border text-purple-700 shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <FaCircle className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 border-none fill-purple-700" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

function RadioGroupItemWithLabel({ className, label, value, ...props }) {
  return (
    <div className="group/radio flex cursor-pointer items-center">
      <div className="relative flex h-8 w-8 items-center justify-center">
        <RadioGroupPrimitive.Item
          data-slot="radio-group-item"
          id={value}
          value={value}
          className={cn(
            "border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 data-[state=unchecked]:text-neutral-1100/31 relative z-10 aspect-square size-4 shrink-0 cursor-pointer rounded-full border bg-white text-purple-700 shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        >
          <RadioGroupPrimitive.Indicator
            data-slot="radio-group-indicator"
            className="relative flex items-center justify-center"
          >
            <FaCircle className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 border-none fill-purple-700" />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
        <div className="absolute top-1/2 left-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-100 duration-300 group-hover/radio:h-8 group-hover/radio:w-8 group-hover/radio:opacity-100" />
      </div>
      <label
        htmlFor={value}
        className="text-neutral-1100 cursor-pointer text-sm font-medium tracking-[0.02em]"
      >
        {label}
      </label>
    </div>
  );
}

export { RadioGroup, RadioGroupItem, RadioGroupItemWithLabel };
