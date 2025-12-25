import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { salesQuotationsStates } from "@/data/sales-quotations-states-data";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "@/components/shared/svg";

const QuotationsTableCard = () => {
  return (
    <div className="grid grid-cols-1 gap-2 px-6 sm:grid-cols-2 lg:grid-cols-5">
      {salesQuotationsStates.map((item) => (
        <div
          key={item.title}
          className="relative flex flex-col gap-2 rounded-md border border-neutral-200/6 bg-white px-5 py-4.75 duration-300"
        >
          <span className="font-archivo text-xs leading-none font-normal text-neutral-700">
            {item.title}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-neutral-1100 font-archivo text-2xl leading-none font-light">
              {item.number}
            </span>
            <div className="bg-neutral-1100/6 h-6 w-px"></div>
            <span className="text-neutral-1100 font-archivo text-2xl leading-none font-light">
              {item.value}
            </span>
          </div>

          <div className="absolute top-0.5 right-3 h-8 w-8 rounded-sm bg-transparent">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="group hover:bg-neutral-1100/6 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                  <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="font-archivo pop-shadow-sm border-neutral-1100/6 w-36 border-4 bg-white"
              >
                <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                  Refresh
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuotationsTableCard;
