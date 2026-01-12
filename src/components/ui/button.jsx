"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 leading-[1.1em]",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 leading-[1.1em]",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 leading-[1.1em]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 leading-[1.1em]",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 leading-[1.1em]",
        link: "text-primary underline-offset-4 hover:underline leading-[1.1em]",
        primary:
          "rounded-sm bg-purple-800 text-white ring-offset-2 outline-1 outline-offset-2 duration-200 ease-out hover:bg-purple-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 h-8 leading-[1.1em]",
        primarySplit:
          "h-auto gap-0 p-0 rounded-sm bg-purple-800 text-white ring-offset-2 outline-1 outline-offset-2 duration-200 ease-out focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 leading-[1.1em]",
        secondaryCustom:
          "h-8 rounded-sm bg-neutral-1100/3 text-neutral-1100 ring-offset-2 duration-200 ease-out hover:bg-neutral-1100/14 focus-visible:ring-1 focus-visible:ring-neutral-1100/6 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        secondarySplit:
          "h-auto gap-0 p-0 rounded-sm bg-neutral-1100/3 text-neutral-1100 ring-offset-2 duration-200 ease-out focus-visible:ring-1 focus-visible:ring-neutral-1100/6 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        primaryLight:
          "h-8 rounded-sm bg-purple-100 text-purple-1000 ring-offset-2 duration-200 ease-out hover:bg-purple-200 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        primaryOutline:
          "h-8 rounded-sm border border-purple-600 bg-transparent text-purple-700 ring-offset-2 duration-200 ease-out hover:bg-purple-100 hover:text-purple-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:border-neutral-1100/6 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em] focus:ring-1 focus:ring-purple-900 focus:outline-none focus-visible:ring-purple-900 focus-visible:outline-none focus-visible:ring-offset-2 focus:ring-offset-2",
        secondaryOutline:
          "h-8 rounded-sm border border-neutral-1100/14 bg-transparent text-neutral-1100 ring-offset-2 duration-200 ease-out hover:bg-neutral-1100/6 hover:border-neutral-1100/31 focus-visible:ring-1 focus-visible:ring-neutral-1100 disabled:border-neutral-1100/6 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        primaryLink:
          "h-fit! rounded-sm bg-transparent p-0! text-purple-700 ring-offset-2 duration-200 ease-out hover:text-purple-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        secondaryLink:
          "h-fit rounded-sm bg-transparent p-0 text-neutral-1100 ring-offset-2 duration-200 ease-out hover:text-purple-700 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        success:
          "h-8 rounded-sm bg-green-800 text-white ring-offset-2 duration-200 ease-out hover:bg-green-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        error:
          "h-8 rounded-sm bg-red-700 text-white ring-offset-2 duration-200 ease-out hover:bg-red-800 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/14 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        errorLight:
          "h-8 rounded-sm bg-red-100 text-red-700 ring-offset-2 duration-200 ease-out hover:bg-red-200 hover:text-red-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:bg-neutral-1100/3 disabled:text-neutral-1100/31 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        errorLink:
          "h-fit rounded-sm bg-transparent p-0 text-red-700 ring-offset-2 duration-200 ease-out hover:text-red-900 focus-visible:ring-1 focus-visible:ring-purple-900 disabled:text-neutral-1100/31 disabled:opacity-100 disabled:cursor-not-allowed leading-[1.1em]",
        primaryTab:
          "font-archivo h-8 gap-1 rounded-none rounded-t-sm border-b-2 border-transparent bg-transparent px-4 py-2 text-sm leading-[1.1em] font-semibold text-neutral-700 duration-300 hover:border-neutral-1100/14 hover:text-neutral-1100 data-[state=active]:border-purple-700 data-[state=active]:text-neutral-1100",
        calendarTrigger:
          "border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600",
      },
      size: {
        default: "h-8 px-4 py-2 has-[>svg]:px-3",
        sm: "h-7 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-8",
        "icon-sm": "size-7",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

// Custom variants that need special rendering (underline, split, etc.)
const customVariants = [
  "primary",
  "primarySplit",
  "secondaryCustom",
  "secondarySplit",
  "primaryLight",
  "primaryOutline",
  "secondaryOutline",
  "primaryLink",
  "secondaryLink",
  "success",
  "error",
  "errorLight",
  "errorLink",
];

// Link variants (no size applied)
const linkVariants = ["primaryLink", "secondaryLink", "errorLink"];

function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  icon,
  iconPosition = "right",
  splitIcon,
  onSplitClick,
  underline = true,
  isOpen = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  const buttonRef = React.useRef(null);

  const handleMouseUp = () => {
    // Blur the button after click to remove focus
    buttonRef.current?.blur();
  };

  // Calendar Trigger variant with open state styling
  if (variant === "calendarTrigger") {
    return (
      <Comp
        ref={buttonRef}
        data-slot="button"
        className={cn(
          buttonVariants({ variant, size: "default", className }),
          isOpen
            ? "shadow-input-stroke border-transparent ring-1 ring-purple-600"
            : "",
        )}
        onMouseUp={handleMouseUp}
        {...props}
      >
        {children}
      </Comp>
    );
  }

  // Primary Split variant
  if (variant === "primarySplit") {
    const isDisabled = props.disabled;
    return (
      <Comp
        ref={buttonRef}
        data-slot="button"
        className={cn(
          buttonVariants({ variant, className }),
          "h-8 bg-transparent px-0 py-0",
        )}
        onMouseUp={handleMouseUp}
        {...props}
      >
        <span
          className={cn(
            "flex h-8 items-center justify-center rounded-l-sm px-4 duration-200 ease-out",
            isDisabled
              ? "bg-neutral-1100/3"
              : "bg-purple-800 hover:bg-purple-900",
          )}
          onClick={(e) => {
            e.stopPropagation();
            props.onClick?.(e);
          }}
        >
          <span className="flex items-center gap-1">
            {icon && iconPosition === "left" && icon}
            <span className="relative">
              {children}
              {underline && (
                <span className="absolute bottom-0 left-0 h-px w-3 bg-current duration-200 ease-out" />
              )}
            </span>
            {icon && iconPosition === "right" && icon}
          </span>
        </span>
        <span className="h-full w-px bg-transparent" />
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-r-sm duration-200 ease-out",
            isDisabled
              ? "bg-neutral-1100/3"
              : "bg-purple-800 hover:bg-purple-900",
          )}
          onClick={(e) => {
            e.stopPropagation();
            onSplitClick?.(e);
          }}
        >
          {splitIcon}
        </span>
      </Comp>
    );
  }

  // Secondary Split variant
  if (variant === "secondarySplit") {
    const isDisabled = props.disabled;
    return (
      <Comp
        ref={buttonRef}
        data-slot="button"
        className={cn(
          buttonVariants({ variant, className }),
          "h-8 bg-transparent px-0 py-0",
        )}
        onMouseUp={handleMouseUp}
        {...props}
      >
        <span
          className={cn(
            "flex h-8 items-center justify-center rounded-l-sm px-4 duration-200 ease-out",
            isDisabled
              ? "bg-neutral-1100/3"
              : "bg-neutral-1100/3 hover:bg-neutral-1100/14",
          )}
          onClick={(e) => {
            e.stopPropagation();
            props.onClick?.(e);
          }}
        >
          <span className="flex items-center gap-1">
            {icon && iconPosition === "left" && icon}
            <span className="relative">
              {children}
              {underline && (
                <span className="absolute bottom-0 left-0 h-px w-3 bg-current duration-200 ease-out" />
              )}
            </span>
            {icon && iconPosition === "right" && icon}
          </span>
        </span>
        <span className="h-full w-px bg-transparent" />
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-r-sm px-3 duration-200 ease-out",
            isDisabled
              ? "bg-neutral-1100/3"
              : "bg-neutral-1100/3 hover:bg-neutral-1100/14",
          )}
          onClick={(e) => {
            e.stopPropagation();
            onSplitClick?.(e);
          }}
        >
          {splitIcon}
        </span>
      </Comp>
    );
  }

  // Custom variants with underline (text only) and icon support
  if (
    customVariants.includes(variant) &&
    variant !== "primarySplit" &&
    variant !== "secondarySplit"
  ) {
    const isLinkVariant = linkVariants.includes(variant);
    return (
      <Comp
        ref={buttonRef}
        data-slot="button"
        className={cn(
          buttonVariants({
            variant,
            size: isLinkVariant ? undefined : size,
            className,
          }),
        )}
        onMouseUp={handleMouseUp}
        {...props}
      >
        <span className="flex items-center gap-1">
          {icon && iconPosition === "left" && icon}
          <span className="relative">
            {children}
            {underline && (
              <span className="absolute bottom-0 left-0 h-px w-3 bg-current duration-200 ease-out" />
            )}
          </span>
          {icon && iconPosition === "right" && icon}
        </span>
      </Comp>
    );
  }

  // Default variants
  return (
    <Comp
      ref={buttonRef}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      onMouseUp={handleMouseUp}
      {...props}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </Comp>
  );
}

export { Button, buttonVariants };
