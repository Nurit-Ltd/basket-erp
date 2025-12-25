"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";

const PaymentsFilter = ({ onClose }) => {
  const [filters, setFilters] = React.useState({
    paymentDate: { from: null, to: null },
    depositTo: "",
    source: { system: false, facebook: false, woocommerce: false },
  });
  const [isPaymentDateOpen, setIsPaymentDateOpen] = React.useState(false);

  const handleSourceChange = (source) => {
    setFilters((prev) => ({
      ...prev,
      source: { ...prev.source, [source]: !prev.source[source] },
    }));
  };

  const handleCancel = () => onClose?.();
  const handleApplyFilter = () => onClose?.();

  const formatDateRange = (dateRange) => {
    if (dateRange?.from && dateRange?.to) {
      return `${format(dateRange.from, "dd MMM, yyyy")} - ${format(dateRange.to, "dd MMM, yyyy")}`;
    }
    if (dateRange?.from) return format(dateRange.from, "dd MMM, yyyy");
    return "DD MMM, YYYY - DD MMM, YYYY";
  };

  return (
    <div className="w-lg bg-neutral-100">
      {/* Header */}
      <div className="sticky top-0 left-0 z-20 flex items-center justify-between bg-neutral-100 py-1 pr-1 pl-4">
        <span className="text-neutral-1100 text-sm font-bold tracking-[0.02em]">
          Filter
        </span>
        <Button
          onClick={onClose}
          className="hover:border-neutral-1100/31 hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 border border-transparent bg-transparent duration-300"
        >
          <X size={20} />
        </Button>
      </div>

      {/* Filter Contents */}
      <div className="space-y-4 rounded-t-lg bg-white px-3 py-4">
        {/* Payment Date */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Payment Date
          </span>
          <div className="mt-1">
            <Popover
              open={isPaymentDateOpen}
              onOpenChange={setIsPaymentDateOpen}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isPaymentDateOpen ? "border-transparent shadow-[0_0_0_4px_#dfd8fd] ring-1 ring-purple-600" : ""}`}
                >
                  <span
                    className={
                      filters.paymentDate?.from
                        ? "text-neutral-1100"
                        : "text-neutral-500"
                    }
                  >
                    {formatDateRange(filters.paymentDate)}
                  </span>
                  <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
                    <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                  </div>
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                align="start"
              >
                <Calendar
                  mode="range"
                  selected={filters.paymentDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, paymentDate: range }))
                  }
                  numberOfMonths={2}
                  variant="purple"
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Button className="text-purple-1000 h-8 bg-purple-100 font-semibold duration-500 hover:bg-purple-200">
              <span className="relative">
                Today
                <span className="bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>
            <Button className="text-purple-1000 h-8 bg-purple-100 font-semibold duration-500 hover:bg-purple-200">
              <span className="relative">
                Yesterday
                <span className="bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>
            <Button className="text-purple-1000 h-8 bg-purple-100 font-semibold duration-500 hover:bg-purple-200">
              <span className="relative">
                This Week
                <span className="bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>
            <Button className="text-purple-1000 h-8 bg-purple-100 font-semibold duration-500 hover:bg-purple-200">
              <span className="relative">
                This Month
                <span className="bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Deposit To */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Deposit To
          </span>
          <div className="mt-1">
            <Select
              value={filters.depositTo}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, depositTo: value }))
              }
            >
              <SelectTrigger variant="purple" size="sm">
                <SelectValue placeholder="Select an account" />
              </SelectTrigger>
              <SelectContent variant="purple">
                <SelectItem value="account1">Account 1</SelectItem>
                <SelectItem value="account2">Account 2</SelectItem>
                <SelectItem value="account3">Account 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Source */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Source</span>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            {["system", "facebook", "woocommerce"].map((src) => (
              <CheckboxWithLabel
                key={src}
                label={src.charAt(0).toUpperCase() + src.slice(1)}
                variant="tag"
                checked={filters.source[src]}
                onCheckedChange={() => handleSourceChange(src)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 left-0 z-10 space-y-4 bg-white px-3 py-4">
        <hr className="border-neutral-1100/6" />
        <div className="flex items-center justify-end gap-2">
          <Button
            onClick={handleCancel}
            className="bg-neutral-1100/3 text-neutral-1100 hover:ring-neutral-1100/6 rounded-sm px-6 text-sm font-semibold duration-300 hover:ring-1"
          >
            <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
              Cancel
            </span>
          </Button>
          <Button
            onClick={handleApplyFilter}
            className="h-8 rounded-sm bg-purple-800 px-3 text-white duration-300 hover:bg-purple-900"
          >
            <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
              Apply Filter
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentsFilter;
