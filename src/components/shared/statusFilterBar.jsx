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
          className={cn(
            "font-archivo flex h-8 items-center gap-1 rounded-none rounded-t-sm border-b-2 bg-transparent px-4 py-2 text-sm leading-none font-semibold duration-300",
            activeValue === item.value
              ? "text-neutral-1100 border-purple-700"
              : "hover:border-neutral-1100/14 hover:text-neutral-1100 border-transparent text-neutral-700",
          )}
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
        <Button
          className={cn(
            "font-archivo hover:border-neutral-1100/14 hover:text-neutral-1100 flex h-8 items-center gap-1 rounded-none rounded-t-sm border-b-2 border-transparent bg-transparent px-4 py-2 text-sm leading-[1.15em] font-semibold text-neutral-700 duration-300",
          )}
          onClick={onAddView}
        >
          <Plus /> Add View
        </Button>
      )}
    </div>
  );
};

export default StatusFilterBar;
