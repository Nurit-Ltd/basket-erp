"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useState } from "react";

const CustomersTableView = ({ className }) => {
  const CustomersTableViewOptions = [
    {
      label: "All Customers",
      value: "all",
      qty: 21,
    },
    {
      label: "Overdue",
      value: "overdue",
      qty: 3,
    },
    {
      label: "Active",
      value: "active",
      qty: 18,
    },
    {
      label: "Inactive",
      value: "inactive",
    },
    {
      label: "Add View",
      value: "addView",
    },
  ];

  const [activeView, setActiveView] = useState("all");

  return (
    <div className={cn("flex max-w-full", className)}>
      {CustomersTableViewOptions.map((item) => (
        <div key={item.value}>
          <Button
            className={cn(
              "px-4 py-2 rounded-none bg-transparent border-b-2 duration-300 text-sm font-semibold leading-[1.15em] font-archivo flex items-center gap-1 rounded-t-sm",
              activeView === item.value
                ? "border-purple-700 text-neutral-1100"
                : "hover:border-neutral-300/14 border-transparent text-neutral-700"
            )}
            onClick={() => setActiveView(item.value)}
          >
            {item.value === "addView" && <Plus />} {item.label}
            {item?.qty && (
              <span className="px-1 py-0.5 bg-neutral-200/6 text-[10px] font-medium rounded-sm">
                {item.qty}
              </span>
            )}
          </Button>
        </div>
      ))}
    </div>
  );
};

export default CustomersTableView;
