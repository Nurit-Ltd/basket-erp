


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

const InvoicesHeader = () => {




  return (
    <div className=" py-6">
      {/* Page Title */}
      <div className="px-4 ">
        <h3 className="text-neutral-500 text-xs font-semibold">Sales</h3>
        <h2 className="text-2xl font-semibold text-neutral-1100">Invoices</h2>
      </div>

      
    </div>
  );
};

export default InvoicesHeader;
