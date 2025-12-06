import * as React from "react";
import { cn } from "@/lib/utils";
import { CheckTickIcon } from "../shared/svg";


const Checkbox = React.forwardRef(
  (
    {
      className,
      checked,
      onCheckedChange,
      onChange,
      defaultChecked,
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;

    const handleChange = (e) => {
      const value = e.target.checked;
      onChange?.(e);
      onCheckedChange?.(value);
    };

    return (
      <label className="relative inline-flex items-center">
       
        <input
          type="checkbox"
          ref={ref}
          {...(isControlled
            ? { checked, onChange: handleChange }
            : { defaultChecked, onChange: handleChange })}
          className={cn(
           
            "appearance-none",

           
            "h-4 w-4 rounded-sm border border-[rgba(9,30,66,0.31)] bg-white",

           
            "checked:bg-purple-700 checked:border-purple-700",

            
            "transition-all",

           
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600",

            className
          )}
          {...props}
        />

        
        {(isControlled ? checked : defaultChecked) && (
          <span className="absolute inset-0 flex items-center justify-center text-white pointer-events-none">
            <CheckTickIcon className="w-2.5 h-2.5  " />
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
