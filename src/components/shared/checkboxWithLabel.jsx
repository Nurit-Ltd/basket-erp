import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

/**
 * CheckboxWithLabel - Reusable checkbox component with optional label and status indicator
 *
 * @param {Object} props
 * @param {boolean} props.checked - Controlled checked state
 * @param {function} props.onCheckedChange - Change handler (receives boolean)
 * @param {boolean} props.defaultChecked - Initial checked state for uncontrolled mode
 * @param {string} props.label - Optional label text
 * @param {string} props.statusColor - Optional status dot color (e.g., "bg-green-600", "bg-red-600")
 * @param {string} props.textColor - Optional text color class (e.g., "text-purple-800", "text-neutral-1100")
 * @param {string} props.variant - "default" | "tag" - tag variant has bordered pill style
 * @param {string} props.className - Additional classes for the wrapper
 */
const CheckboxWithLabel = ({
  checked: controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  label,
  statusColor,
  textColor,
  variant = "default",
  className = "",
}) => {
  const isControlled = controlledChecked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const checked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = () => {
    const newValue = !checked;
    if (!isControlled) {
      setInternalChecked(newValue);
    }
    onCheckedChange?.(newValue);
  };

  // Base variant: just checkbox with hover effect (no label)
  if (!label) {
    return (
      <div
        onClick={handleToggle}
        className="group/checkbox relative flex h-8 w-8 cursor-pointer items-center justify-center [&_label>span]:z-10"
      >
        <Checkbox
          checked={checked}
          onCheckedChange={handleToggle}
          onClick={(e) => e.stopPropagation()}
          className={`border-neutral-1100/31 relative z-10 h-4 w-4 cursor-pointer rounded ${className} ${checked ? "[&_svg]:text-white" : ""}`}
        />
        <div className="absolute top-1/2 left-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600 opacity-0 duration-200 ease-out group-hover/checkbox:h-8 group-hover/checkbox:w-8 group-hover/checkbox:opacity-10"></div>
      </div>
    );
  }

  // Tag variant: bordered pill style with background
  if (variant === "tag") {
    return (
      <div
        onClick={handleToggle}
        className={`group flex cursor-pointer items-center gap-2 rounded-sm border py-2 pr-3 pl-2 duration-300 ${
          checked
            ? "border-purple-600 bg-neutral-100 hover:bg-purple-100"
            : "border-transparent bg-neutral-100 hover:bg-purple-100"
        } ${className}`}
      >
        <Checkbox
          checked={checked}
          onCheckedChange={handleToggle}
          onClick={(e) => e.stopPropagation()}
          className="bounded-xs border-neutral-1100/31 cursor-pointer bg-white"
        />
        <Label
          className={`cursor-pointer text-sm leading-none font-medium tracking-[0.02em] duration-300 ${
            textColor
              ? textColor
              : checked
                ? "text-purple-800"
                : "text-neutral-1100 group-hover:text-purple-800"
          }`}
        >
          {label}
        </Label>
      </div>
    );
  }

  // Default: with label variant (and optional status dot)
  return (
    <div
      onClick={handleToggle}
      className={`group flex cursor-pointer items-center ${className}`}
    >
      <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-transparent [&_label>span]:z-10">
        <Checkbox
          checked={checked}
          className={`border-neutral-1100/31 pointer-events-none z-10 h-4 w-4 rounded-xs bg-white ${checked ? " [&_svg]:text-white" : ""}`}
        />
        <div className="absolute top-1/2 left-1/2 z-0 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-100 duration-300 group-hover:h-8 group-hover:w-8 group-hover:opacity-100" />
      </div>
      <Label
        className={`flex cursor-pointer items-center gap-1 text-sm leading-none font-medium tracking-[0.02em] ${textColor || "text-neutral-1100"}`}
      >
        {statusColor && (
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusColor}`}
          />
        )}
        {label}
      </Label>
    </div>
  );
};

export default CheckboxWithLabel;
