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

const InvoiceFilters = ({
  onClose,
  filters: initialFilters,
  onFiltersChange,
}) => {
  const [filters, setFilters] = React.useState(
    initialFilters || {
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
    },
  );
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

  const handleReset = () => {
    const resetFilters = {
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
    };
    setFilters(resetFilters);
    onFiltersChange?.(resetFilters);
  };

  const handleCancel = () => {
    setFilters(
      initialFilters || {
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
    if (dateRange?.from) {
      return format(dateRange.from, "dd MMM, yyyy");
    }
    return `DD MMM, YYYY \u00A0 \u00A0 - \u00A0 \u00A0 DD MMM, YYYY`;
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
              <PopoverTrigger variant="primary">
                <span
                  className={
                    filters.invoiceDate?.from
                      ? "text-neutral-1100"
                      : "text-neutral-500"
                  }
                >
                  {formatDateRange(filters.invoiceDate)}
                </span>
                {filters.invoiceDate?.from && (
                  <span
                    className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setFilters((prev) => ({
                        ...prev,
                        invoiceDate: undefined,
                      }));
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
                  selected={filters.invoiceDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, invoiceDate: range }))
                  }
                  numberOfMonths={2}
                  variant="primary"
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
              <PopoverTrigger variant="primary">
                <span
                  className={
                    filters.dueDate?.from
                      ? "text-neutral-1100"
                      : "text-neutral-500"
                  }
                >
                  {formatDateRange(filters.dueDate)}
                </span>
                {filters.dueDate?.from && (
                  <span
                    className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setFilters((prev) => ({ ...prev, dueDate: undefined }));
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
                  selected={filters.dueDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, dueDate: range }))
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
        <div className="flex justify-between gap-1">
          {Object.values(filters.status).some(Boolean) ||
          filters.invoiceDate?.from ||
          filters.dueDate?.from ||
          filters.salesPerson ||
          Object.values(filters.source).some(Boolean) ? (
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

export default InvoiceFilters;
