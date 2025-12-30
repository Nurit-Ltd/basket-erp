"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

const StatusFilterBar = ({
  className,
  options = [],
  activeValue,
  onValueChange,
  showAddView = true,
  onAddView,
}) => {
  return (
    <div className={cn("flex max-w-full", className)}>
      {options.map((item) => (
        <Button
          key={item.value}
          variant="primaryTab"
          data-active={activeValue === item.value}
          onClick={() => onValueChange?.(item.value)}
        >
          {item.icon && <item.icon />} {item.label}
          {item?.qty !== undefined && (
            <span className="bg-neutral-1100/6 rounded-sm px-1 py-0.5 text-[10px] font-medium">
              {item.qty}
            </span>
          )}
        </Button>
      ))}
      {showAddView && (
        <Button variant="primaryTab" onClick={onAddView}>
          <Plus /> Add View
        </Button>
      )}
    </div>
  );
};

export default StatusFilterBar;
