"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FilterIcon } from "@/components/shared/svg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AddFilter from "@/components/scenes/sales/invoices/add-filter-modal";

const InvoicesTopStats = () => {
  const [selectedTimeFilter, setSelectedTimeFilter] = useState("All Time");
  const timeFilters = [
    "All Time",
    "This Week",
    "This Month",
    "This Year",
    "Custom",
  ];

  return (
   <div className="bg-neutral-100 py-6">
    <div className=" px-4 mb-8">
      <h3 className="text-neutral-500 text-xs font-semibold">Sales</h3>
      <h2 className="text-2xl font-semibold text-neutral-1100">Invoices</h2>
    </div>
    <div className="px-4 pb-4 ">
     <div className="bg-white rounded-2xl pt-6 px-4">
     
      <div className="flex items-center gap-0.5 bg-[rgba(9,30,66,0.03)] rounded-md p-0.5 w-fit ">
        {timeFilters.map((filter) => (
          <Button
            key={filter}
            onClick={() => setSelectedTimeFilter(filter)}
            className={cn(
              "px-2 h-6.5 rounded cursor-pointer text-xs font-semibold font-archivo transition-colors",
              selectedTimeFilter === filter
                ? "bg-white text-neutral-1100"
                : "text-neutral-700"
            )}
          >
            {filter}
          </Button>
        ))}
      </div>

      
      <div className="flex items-center px-4 justify-between mb-2">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-normal font-archivo text-neutral-1100">
            Total Sales
          </span>
          <span className="text-2xl font-light text-neutral-1100">
            $ 38,850
          </span>
        </div>

        <div className="flex border-neutral-100 border-l flex-col gap-2 pl-3">
          <span className="text-sm font-normal text-neutral-1100">
            Total Outstanding
          </span>
          <span className="text-2xl font-light text-neutral-1100">
            $ 23,500
          </span>
        </div>

        <div className="flex border-neutral-100 border-l flex-col gap-2 pl-3">
          <span className="text-sm font-normal text-neutral-1100">
            Total Overdue
          </span>
          <span className="text-2xl font-light text-neutral-1100">$ 7,100</span>
        </div>

        <div className="flex border-neutral-100 border-l flex-col gap-2 pl-3">
          <span className="text-sm font-normal text-neutral-1100">
            Total Paid
          </span>
          <span className="text-2xl font-light text-neutral-1100">
            $ 15,350
          </span>
        </div>

        <div className="flex border-neutral-100 border-l flex-col gap-2 pl-3">
          <span className="text-sm font-normal text-neutral-1100">
            Invoices Created
          </span>
          <span className="text-2xl font-light text-neutral-1100">21</span>
        </div>

        <div>
          <Image
            src={"/invoices/sales-revenue-forecast.png"}
            alt="Sales Revenue"
            width={320}
            height={128}
          />
        </div>
      </div>

      
      <div className="flex items-center gap-2 -mb-2 px-3 py-3 border-t border-neutral-100">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-8 px-3 cursor-pointer border-purple-600 text-purple-700 text-sm font-semibold hover:bg-purple-50"
            >
              <FilterIcon className="w-4 h-4" />
             <span className="relative">
               Add Filter
                <span className="absolute left-0 bottom-0.5 w-3 h-px bg-purple-700 "></span>
             </span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            side="bottom"
            className="py-0  px-0  border-none bg-transparent shadow-none min-w-124.5"
          >
            <AddFilter />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
   </div>
   </div>
  );
};

export default InvoicesTopStats;
