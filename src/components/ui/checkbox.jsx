import * as React from "react";
import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef(
  (
    {
      className,
      checked,
      onCheckedChange, // shadcn style handler
      onChange,        // native handler
      defaultChecked,
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;

    // Unified handler
    const handleChange = (e) => {
      const value = e.target.checked;

      // Call both if provided
      onChange?.(e);
      onCheckedChange?.(value);
    };

    return (
      <input
        type="checkbox"
        ref={ref}
        {...(isControlled
          ? { checked, onChange: handleChange }
          : { defaultChecked, onChange: handleChange })}
        className={cn(
          "h-4 w-4 shrink-0 rounded-sm border border-[rgba(9,30,66,0.31)] bg-white ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 checked:bg-[#DFD8FD] checked:border-purple-600",
          className
        )}
        {...props}
      />
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
