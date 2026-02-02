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

const CreditNotesFilter = ({
  onClose,
  filters: initialFilters,
  onFiltersChange,
}) => {
  const [filters, setFilters] = React.useState(
    initialFilters || {
      status: {},
      date: { from: null, to: null },
      salesPerson: "",
      createdBy: "",
    },
  );
  const [isDateOpen, setIsDateOpen] = React.useState(false);

  const handleStatusChange = (status) => {
    setFilters((prev) => ({
      ...prev,
      status: { ...prev.status, [status]: !prev.status[status] },
    }));
  };

  const handleReset = () => {
    const resetFilters = {
      status: {},
      date: { from: null, to: null },
      salesPerson: "",
      createdBy: "",
    };
    setFilters(resetFilters);
    onFiltersChange?.(resetFilters);
  };

  const handleCancel = () => {
    setFilters(
      initialFilters || {
        status: {},
        date: { from: null, to: null },
        salesPerson: "",
        createdBy: "",
      },
    );
    onClose?.();
  };
  const handleApplyFilter = () => {
    onFiltersChange?.(filters);
    onClose?.();
  };

  const formatDateRange = (dateRange) => {
    if (dateRange?.from && dateRange?.to) {
      return `${format(dateRange.from, "dd MMM, yyyy")} - ${format(dateRange.to, "dd MMM, yyyy")}`;
    }
    if (dateRange?.from) return format(dateRange.from, "dd MMM, yyyy");
    return `DD MMM, YYYY \u00A0 \u00A0 - \u00A0 \u00A0 DD MMM, YYYY`;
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
          className="hover:border-neutral-1100/31 hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 border border-transparent bg-transparent duration-200 ease-out"
        >
          <X size={20} />
        </Button>
      </div>

      {/* Filter Contents */}
      <div className="space-y-4 rounded-t-lg bg-white px-3 py-4">
        {/* Status */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Status</span>
          <div className="mt-1 grid grid-cols-3 gap-2">
            {[
              { key: "claimed", label: "Claimed", color: "bg-blue-600" },
              {
                key: "not-claimed",
                label: "Not Claimed",
                color: "bg-yellow-400",
              },
              {
                key: "partially-claimed",
                label: "Partially Claimed",
                color: "bg-magenta-600",
              },
            ].map(({ key, label, color }) => (
              <CheckboxWithLabel
                key={key}
                label={label}
                statusColor={color}
                checked={!!filters.status[key]}
                onCheckedChange={() => handleStatusChange(key)}
              />
            ))}
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Date */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Date</span>
          <div className="mt-1">
            <Popover open={isDateOpen} onOpenChange={setIsDateOpen}>
              <PopoverTrigger variant="primary">
                <span
                  className={
                    filters.date?.from
                      ? "text-neutral-1100"
                      : "text-neutral-500"
                  }
                >
                  {formatDateRange(filters.date)}
                </span>
                {filters.date?.from && (
                  <span
                    className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setFilters((prev) => ({ ...prev, date: undefined }));
                    }}
                  >
                    <X className="size-5" />
                  </span>
                )}
                <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
                  <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                </div>
              </PopoverTrigger>
              <PopoverContent
                className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                align="start"
              >
                <Calendar
                  mode="range"
                  selected={filters.date}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, date: range }))
                  }
                  numberOfMonths={2}
                  variant="primary"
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
              <SelectTrigger variant="primary" size="sm">
                <SelectValue placeholder="Select a salesperson" />
              </SelectTrigger>
              <SelectContent variant="primary">
                <SelectItem value="john">John Doe</SelectItem>
                <SelectItem value="jane">Jane Smith</SelectItem>
                <SelectItem value="bob">Bob Johnson</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Created By */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Created By
          </span>
          <div className="mt-1">
            <Select
              value={filters.createdBy}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, createdBy: value }))
              }
            >
              <SelectTrigger variant="primary" size="sm">
                <SelectValue placeholder="Select an user" />
              </SelectTrigger>
              <SelectContent variant="primary">
                <SelectItem value="user1">User 1</SelectItem>
                <SelectItem value="user2">User 2</SelectItem>
                <SelectItem value="user3">User 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 left-0 z-10 space-y-4 bg-white px-3 py-4">
        <hr className="border-neutral-1100/6" />
        <div className="flex justify-between gap-1">
          {Object.values(filters.status).some(Boolean) ||
          filters.date?.from ||
          filters.salesPerson ||
          filters.createdBy ? (
            <Button
              variant="secondaryLink"
              className="font-semibold"
              onClick={handleReset}
            >
              Reset Filter
            </Button>
          ) : (
            <div />
          )}
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="secondaryCustom"
              onClick={handleCancel}
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleApplyFilter}
              className="px-3"
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditNotesFilter;
