"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { SidebarChevronDown } from "../shared/svg";

const SelectContext = React.createContext(null);

function Select({
  onOpenChange,
  value,
  defaultValue,
  onValueChange,
  required,
  ...props
}) {
  const triggerRef = React.useRef(null);
  const lastInteractionRef = React.useRef("keyboard");
  const [open, setOpen] = React.useState(false);

  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleValueChange = React.useCallback(
    (val) => {
      if (!isControlled) {
        setInternalValue(val);
      }
      onValueChange?.(val);
    },
    [isControlled, onValueChange],
  );

  const setTriggerNode = React.useCallback((node) => {
    triggerRef.current = node;
  }, []);

  const markPointer = React.useCallback(() => {
    lastInteractionRef.current = "pointer";
  }, []);

  const markKeyboard = React.useCallback(() => {
    lastInteractionRef.current = "keyboard";
  }, []);

  const isPointerInteraction = React.useCallback(
    () => lastInteractionRef.current === "pointer",
    [],
  );

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = () => {
      lastInteractionRef.current = "pointer";
    };

    const handleKeyDown = () => {
      lastInteractionRef.current = "keyboard";
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open]);

  const handleOpenChange = React.useCallback(
    (nextOpen) => {
      setOpen(nextOpen);
      onOpenChange?.(nextOpen);

      if (!nextOpen && lastInteractionRef.current === "pointer") {
        requestAnimationFrame(() => {
          triggerRef.current?.blur?.();
        });
      }
    },
    [onOpenChange],
  );

  const contextValue = React.useMemo(
    () => ({
      setTriggerNode,
      markPointer,
      markKeyboard,
      isPointerInteraction,
      value: currentValue,
      onValueChange: handleValueChange,
      required,
    }),
    [
      setTriggerNode,
      markPointer,
      markKeyboard,
      isPointerInteraction,
      currentValue,
      handleValueChange,
      required,
    ],
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <SelectPrimitive.Root
        data-slot="select"
        onOpenChange={handleOpenChange}
        value={currentValue}
        onValueChange={handleValueChange}
        required={required}
        {...props}
      />
    </SelectContext.Provider>
  );
}

function SelectGroup({ ...props }) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ ...props }) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

const SelectTrigger = React.forwardRef(function SelectTrigger(
  {
    className,
    size = "default",
    variant = "default",
    children,
    onPointerDownCapture,
    onKeyDownCapture,
    ...props
  },
  forwardedRef,
) {
  const selectContext = React.useContext(SelectContext);

  const setRefs = React.useCallback(
    (node) => {
      selectContext?.setTriggerNode?.(node);

      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [selectContext, forwardedRef],
  );

  const handlePointerDownCapture = (event) => {
    selectContext?.markPointer?.();
    onPointerDownCapture?.(event);
  };

  const handleKeyDownCapture = (event) => {
    selectContext?.markKeyboard?.();
    onKeyDownCapture?.(event);
  };

  const showClear = !selectContext?.required && !!selectContext?.value;

  const handleClear = (e) => {
    e.preventDefault();
    e.stopPropagation();
    selectContext?.onValueChange?.("");
  };

  return (
    <SelectPrimitive.Trigger
      ref={setRefs}
      data-slot="select-trigger"
      data-size={size}
      data-variant={variant}
      onPointerDownCapture={handlePointerDownCapture}
      onKeyDownCapture={handleKeyDownCapture}
      className={cn(
        "border-input [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none placeholder:text-sm focus-visible:ring-1 focus-visible:ring-purple-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-neutral-500 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "relative",
        // Primary variant styles
        variant === "primary" &&
          "border-neutral-1100/31 text-neutral-1100 [&_div]:text-neutral-1100 data-[state='open']:shadow-input-stroke relative h-8! w-full rounded-sm bg-white transition-all duration-200 ease-out hover:border-transparent hover:ring-2 hover:ring-purple-600 data-[state='open']:border-transparent data-[state='open']:ring-1 data-[state='open']:ring-purple-600 [&_div]:last:rounded-xs [&_div]:last:bg-neutral-100 [&_span>div]:bg-transparent!",
        className,
      )}
      {...props}
    >
      {children}
      {showClear && (
        <span
          className="absolute top-1/2 right-8 z-10 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
          onClick={handleClear}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <X className="size-5" />
        </span>
      )}
      <SelectPrimitive.Icon asChild>
        <div
          className={cn(
            "bg-neutral-1100/6 flex h-6.5 w-6.5 items-center justify-center rounded-xs",
            variant === "primary" &&
              "absolute top-1/2 right-0.75 -translate-y-1/2 bg-neutral-100",
          )}
        >
          <SidebarChevronDown
            className={cn(
              "text-neutral-1100 size-4",
              variant === "primary" && "text-purple-700",
            )}
          />
        </div>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
});

SelectTrigger.displayName = "SelectTrigger";

function SelectContent({
  className,
  children,
  position = "popper",
  align = "center",
  variant = "default",
  onCloseAutoFocus,
  ...props
}) {
  const selectContext = React.useContext(SelectContext);

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-variant={variant}
        onCloseAutoFocus={(event) => {
          if (selectContext?.isPointerInteraction?.()) {
            event.preventDefault();
          }
          onCloseAutoFocus?.(event);
        }}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-32 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
          "group",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          // Primary variant styles
          variant === "primary" &&
            "border-neutral-1100/6 pop-shadow-sm rounded-lg border-4 bg-white font-semibold transition-all *:space-y-0.5",
          className,
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper" &&
              "h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width) scroll-my-1",
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("text-muted-foreground px-2 py-1.5 text-xs", className)}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        // Primary variant styles
        "group-data-[variant=primary]:cursor-pointer group-data-[variant=primary]:duration-300 group-data-[variant=primary]:focus:bg-purple-100 group-data-[variant=primary]:data-[state=checked]:bg-purple-100 group-data-[variant=primary]:data-[state=checked]:text-purple-700 group-data-[variant=primary]:data-[state=checked]:focus:bg-purple-200 group-data-[variant=primary]:data-[state=checked]:focus:text-purple-700",
        className,
      )}
      {...props}
    >
      <span className="absolute right-2 flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({ className, ...props }) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({ className, ...props }) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
