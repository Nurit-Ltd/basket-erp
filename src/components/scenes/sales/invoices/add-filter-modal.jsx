"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Label } from "@/components/ui/label";
import { CalendarIcon, X } from "lucide-react";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";

const AddFiltersPage = ({ onClose }) => {
  const [filters, setFilters] = React.useState({
    status: {
      draft: false,
      due: false,
      overdue: false,
      paid: false,
      partiallyPaid: false,
    },
    invoiceDate: { from: null, to: null },
    dueDate: { from: null, to: null },
    salesPerson: "",
    source: {
      system: false,
      facebook: false,
      woocommerce: false,
    },
  });
  const [isInvoiceDateOpen, setIsInvoiceDateOpen] = React.useState(false);
  const [isDueDateOpen, setIsDueDateOpen] = React.useState(false);

  const handleStatusChange = (status) => {
    setFilters((prev) => ({
      ...prev,
      status: { ...prev.status, [status]: !prev.status[status] },
    }));
  };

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
    if (dateRange?.from) {
      return format(dateRange.from, "dd MMM, yyyy");
    }
    return "DD MMM, YYYY - DD MMM, YYYY";
  };

  return (
    <div className="w-130 bg-neutral-100">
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
        {/* Status */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Status</span>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            {[
              { key: "draft", label: "Draft", color: "bg-neutral-500" },
              { key: "due", label: "Due", color: "bg-blue-600" },
              { key: "overdue", label: "Overdue", color: "bg-yellow-400" },
              { key: "paid", label: "Paid", color: "bg-green-800" },
              {
                key: "partiallyPaid",
                label: "Partially Paid",
                color: "bg-orange-600",
              },
            ].map(({ key, label, color }) => (
              <CheckboxWithLabel
                key={key}
                label={label}
                statusColor={color}
                checked={filters.status[key]}
                onCheckedChange={() => handleStatusChange(key)}
              />
            ))}
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Invoice Date */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Invoice Date
          </span>
          <div className="mt-1">
            <Popover
              open={isInvoiceDateOpen}
              onOpenChange={setIsInvoiceDateOpen}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isInvoiceDateOpen ? "border-transparent shadow-[0_0_0_4px_#dfd8fd] ring-1 ring-purple-600" : ""}`}
                >
                  <span
                    className={
                      filters.invoiceDate?.from
                        ? "text-neutral-1100"
                        : "text-neutral-500"
                    }
                  >
                    {formatDateRange(filters.invoiceDate)}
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
                  selected={filters.invoiceDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, invoiceDate: range }))
                  }
                  numberOfMonths={2}
                  variant="purple"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Due Date */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Due Date
          </span>
          <div className="mt-1">
            <Popover open={isDueDateOpen} onOpenChange={setIsDueDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isDueDateOpen ? "border-transparent shadow-[0_0_0_4px_#dfd8fd] ring-1 ring-purple-600" : ""}`}
                >
                  <span
                    className={
                      filters.dueDate?.from
                        ? "text-neutral-1100"
                        : "text-neutral-500"
                    }
                  >
                    {formatDateRange(filters.dueDate)}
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
                  selected={filters.dueDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, dueDate: range }))
                  }
                  numberOfMonths={2}
                  variant="purple"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Sales Person */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Sales Person
          </span>
          <div className="mt-1">
            <Select
              value={filters.salesPerson}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, salesPerson: value }))
              }
            >
              <SelectTrigger variant="purple" size="sm">
                <SelectValue placeholder="Select a salesperson" />
              </SelectTrigger>
              <SelectContent variant="purple">
                <SelectItem value="john">John Doe</SelectItem>
                <SelectItem value="jane">Jane Smith</SelectItem>
                <SelectItem value="bob">Bob Johnson</SelectItem>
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

export default AddFiltersPage;
