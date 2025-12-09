"use client";

import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  CrossIcon,
  FilterCalendarIcon,
  FilterCloseIcon,
} from "@/components/shared/svg";
import { format } from "date-fns";

const AddFiltersPage = () => {
  const [showFilter, setShowFilter] = React.useState(true);

  const [filters, setFilters] = React.useState({
    status: {
      draft: false,
      due: false,
      overdue: false,
      paid: false,
      partiallyPaid: false,
    },
    invoiceDate: {
      from: null,
      to: null,
    },
    dueDate: {
      from: null,
      to: null,
    },
    salesPerson: "",
    source: {
      system: false,
      facebook: false,
      woocommerce: false,
    },
  });

  const handleStatusChange = (status) => {
    setFilters((prev) => ({
      ...prev,
      status: {
        ...prev.status,
        [status]: !prev.status[status],
      },
    }));
  };

  const handleSourceChange = (source) => {
    setFilters((prev) => ({
      ...prev,
      source: {
        ...prev.source,
        [source]: !prev.source[source],
      },
    }));
  };

  const handleCancel = () => {
    console.log("Cancelled");
    setShowFilter(false); // Hide the filter panel on cancel
  };

  const handleApplyFilter = () => {
    console.log("Applied filters:", filters);
    setShowFilter(false); // Hide the filter panel after applying
  };

  if (!showFilter) return null; // Hide component if showFilter is false

  return (
    <div className="w-full max-w-127.5 mx-auto border-4 rounded-lg border-neutral-250 font-archivo">
      {/* Header */}
      <div className="flex items-center bg-neutral-100 rounded-lg px-4 py-6 h-8 justify-between">
        <div className="flex flex-row items-center justify-between">
          <h2 className="text-sm font-bold text-neutral-1100">Filter</h2>
        </div>
        <div
          className="w-8 h-8 flex items-center justify-center cursor-pointer"
          onClick={() => setShowFilter(false)}
        >
          <FilterCloseIcon className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-8 py-4 bg-white rounded-tl-lg rounded-tr-lg px-4">
        {/* Status */}
        <div className="space-y-2">
          <h3 className="text-sm text-neutral-1100 font-medium">Status</h3>
          <div className="flex flex-wrap gap-4">
            {[
              { key: "draft", label: "Draft", color: "bg-neutral-500" },
              { key: "due", label: "Due", color: "bg-blue-600" },
              { key: "overdue", label: "Overdue", color: "bg-yellow-400" },
              { key: "paid", label: "Paid", color: "bg-green-800" },
              { key: "partiallyPaid", label: "Partially Paid", color: "bg-orange-600" },
            ].map(({ key, label, color }) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={key}
                  checked={filters.status[key]}
                  onCheckedChange={() => handleStatusChange(key)}
                />
                <label
                  htmlFor={key}
                  className="flex items-center gap-1 text-sm text-neutral-1100 font-medium cursor-pointer"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${color}`} />
                  {label}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-250 w-full h-px px-4 my-4"></div>

        {/* Invoice Date */}
        <div className="space-y-1 mb-6">
          <h3 className="text-sm font-medium pl-2 text-neutral-1100">
            Invoice Date
          </h3>
          <Popover>
            <PopoverTrigger asChild>
              <div className="relative cursor-pointer">
                <Input
                  readOnly
                  
                  placeholder="DD MMM, YYYY  -  DD MMM, YYYY"
                  value={
                    filters.invoiceDate.from && filters.invoiceDate.to
                      ? `${format(filters.invoiceDate.from, "dd MMM, yyyy")} - ${format(
                          filters.invoiceDate.to,
                          "dd MMM, yyyy"
                        )}`
                      : ""
                  }
                  className="pr-12 placeholder:text-neutral-500 border cursor-pointer focus-visible:ring-0 border-neutral-450 rounded-sm h-8 text-sm"
                />
                <div className="w-6 h-6 bg-neutral-100 flex items-center absolute right-1 top-1/2 -translate-y-1/2 justify-center rounded-xs">
                  <FilterCalendarIcon className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto border-neutral-250 bg-white p-0">
              <Calendar
                mode="range"
                selected={filters.invoiceDate}
                onSelect={(range) => setFilters((prev) => ({ ...prev, invoiceDate: range }))}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="bg-neutral-250 w-full h-px px-4 my-4"></div>

        {/* Due Date */}
        <div className="space-y-1 mb-6">
          <h3 className="text-sm font-medium pl-2 text-neutral-1100">Due Date</h3>
          <Popover>
            <PopoverTrigger asChild>
              <div className="relative cursor-pointer">
                <Input
                  readOnly
                  placeholder="DD MMM, YYYY  -  DD MMM, YYYY"
                  value={
                    filters.dueDate.from && filters.dueDate.to
                      ? `${format(filters.dueDate.from, "dd MMM, yyyy")} - ${format(
                          filters.dueDate.to,
                          "dd MMM, yyyy"
                        )}`
                      : ""
                  }
                  className="pr-12 border placeholder:text-neutral-500 cursor-pointer focus-visible:ring-0 border-neutral-450 rounded-sm h-8 text-sm"
                />
                <div className="w-6 h-6 bg-neutral-100 flex items-center absolute right-1 top-1/2 -translate-y-1/2 justify-center rounded-xs">
                  <FilterCalendarIcon className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto border-neutral-250 bg-white p-0">
              <Calendar
                mode="range"
                selected={filters.dueDate}
                onSelect={(range) => setFilters((prev) => ({ ...prev, dueDate: range }))}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="bg-neutral-250 w-full h-px px-4 my-2"></div>

        {/* Sales Person */}
        <div className="space-y-1 mb-5">
          <h3 className="text-sm font-medium pl-2 text-neutral-1100">Sales Person</h3>
          <Select
            value={filters.salesPerson}
            onValueChange={(value) => setFilters((prev) => ({ ...prev, salesPerson: value }))}
          >
            <SelectTrigger className="h-8 text-sm w-full border-neutral-450">
              <SelectValue placeholder="Select a salesperson" />
            </SelectTrigger>
            <SelectContent className="bg-white border-neutral-250">
              <SelectItem value="john">John Doe</SelectItem>
              <SelectItem value="jane">Jane Smith</SelectItem>
              <SelectItem value="bob">Bob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-neutral-250 w-full h-px px-4 my-2"></div>

        {/* Source */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium pl-2 text-neutral-1100">Source</h3>
          <div className="flex flex-wrap gap-0.5">
            {["system", "facebook", "woocommerce"].map((src) => (
              <div key={src} className="flex items-center bg-neutral-100 rounded-sm px-3 py-2 space-x-2">
                <Checkbox
                  id={src}
                  checked={filters.source[src]}
                  onCheckedChange={() => handleSourceChange(src)}
                />
                <label
                  htmlFor={src}
                  className="text-sm font-medium text-neutral-1100 cursor-pointer capitalize"
                >
                  {src}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white w-full">
        <div className="flex justify-end border-neutral-250 py-3 mx-4 border-t bg-white gap-2">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="text-sm text-neutral-1100 bg-neutral-100 hover:bg-neutral-250 px-3 py-2 font-semibold w-24"
          >
            <span className="relative">
              Cancel
              <span className="absolute left-0 bottom-0.5 w-3 h-px bg-neutral-1100"></span>
            </span>
          </Button>

          <Button
            onClick={handleApplyFilter}
            className="bg-purple-800 hover:bg-purple-600 text-white text-sm font-semibold px-4 w-25.5"
          >
            <span className="relative">
              Apply Filter
              <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white"></span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddFiltersPage;
