"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight, X } from "lucide-react";
import { Input } from "../ui/input";
import { SearchIcon } from "./svg";

const CustomizeKpiModal = ({ onClose }) => {
  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-neutral-100 p-0 shadow-none">
      <div className="h-full">
        {/* Header */}

        <div className="flex items-center justify-between p-6">
          <h2 className="text-neutral-1100 text-xl leading-none font-semibold">
            Customize KPI
          </h2>

          <Button
            onClick={onClose}
            className="h-8 w-8 rounded-sm bg-transparent text-red-700 transition-all duration-200 ease-out hover:bg-red-100"
          >
            <X />
          </Button>
        </div>

        {/* Search */}

        <form className="relative">
          <Input className="h-8 w-full rounded-none border-2 border-transparent bg-white shadow-none transition-all duration-200 ease-out hover:border-purple-600 focus-visible:shadow-[0_0_0_4px_var(--color-purple-200)] focus-visible:ring-1 focus-visible:ring-purple-600" />
          <Button className="text-neutral-1100 absolute top-0.5 right-px bottom-0.5 left-auto aspect-square h-auto cursor-pointer rounded-xs bg-neutral-100 px-0! py-0!">
            <SearchIcon />
          </Button>
        </form>
      </div>

      {/* Close Button */}

      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-19 left-0 z-50 h-10 w-10 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default CustomizeKpiModal;
