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

const OrderFilter = ({ onClose, filters: initialFilters, onFiltersChange }) => {
  const [filters, setFilters] = React.useState(
    initialFilters || {
      status: {},
      channel: {},
      orderDate: { from: null, to: null },
      courier: "",
      cod: false,
      salesPerson: "",
      itemsIncluding: "",
    },
  );
  const [isOrderDateOpen, setIsOrderDateOpen] = React.useState(false);

  const handleStatusChange = (status) => {
    setFilters((prev) => ({
      ...prev,
      status: { ...prev.status, [status]: !prev.status[status] },
    }));
  };

  const handleChannelChange = (channel) => {
    setFilters((prev) => ({
      ...prev,
      channel: { ...prev.channel, [channel]: !prev.channel[channel] },
    }));
  };

  const handleReset = () => {
    const resetFilters = {
      status: {},
      channel: {},
      orderDate: { from: null, to: null },
      courier: "",
      cod: false,
      salesPerson: "",
      itemsIncluding: "",
    };
    setFilters(resetFilters);
    onFiltersChange?.(resetFilters);
  };

  const handleCancel = () => {
    setFilters(
      initialFilters || {
        status: {},
        channel: {},
        orderDate: { from: null, to: null },
        courier: "",
        cod: false,
        salesPerson: "",
        itemsIncluding: "",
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
    <div className="w-156 bg-neutral-100">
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
          <div className="mt-1 grid grid-cols-4 gap-2">
            {[
              { key: "draft", label: "Draft", color: "bg-neutral-500" },
              { key: "pending", label: "Pending", color: "bg-blue-600" },
              { key: "confirmed", label: "Confirmed", color: "bg-teal-700" },
              { key: "shipping", label: "Shipping", color: "bg-blue-600" },
              { key: "delivered", label: "Delivered", color: "bg-green-600" },
              { key: "cancelled", label: "Cancelled", color: "bg-orange-600" },
              { key: "returned", label: "Returned", color: "bg-red-600" },
              {
                key: "partially-paid",
                label: "Partially Paid",
                color: "bg-yellow-400",
              },
              { key: "paid", label: "Paid", color: "bg-green-600" },
              { key: "refunded", label: "Refunded", color: "bg-neutral-500" },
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

        {/* Channel */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Channel</span>
          <div className="mt-1 grid grid-cols-4 gap-2">
            {[
              { key: "system", label: "System" },
              { key: "facebook", label: "Facebook" },
              { key: "wooCommerce", label: "wooCommerce" },
              { key: "shopify", label: "Shopify" },
            ].map(({ key, label }) => (
              <CheckboxWithLabel
                key={key}
                label={label}
                checked={!!filters.channel[key]}
                onCheckedChange={() => handleChannelChange(key)}
              />
            ))}
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Order Date */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Order Date
          </span>
          <div className="mt-1">
            <Popover open={isOrderDateOpen} onOpenChange={setIsOrderDateOpen}>
              <PopoverTrigger variant="primary">
                <span
                  className={
                    filters.orderDate?.from
                      ? "text-neutral-1100"
                      : "text-neutral-500"
                  }
                >
                  {formatDateRange(filters.orderDate)}
                </span>
                {filters.orderDate?.from && (
                  <span
                    className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setFilters((prev) => ({ ...prev, orderDate: undefined }));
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
                  selected={filters.orderDate}
                  onSelect={(range) =>
                    setFilters((prev) => ({ ...prev, orderDate: range }))
                  }
                  numberOfMonths={2}
                  variant="primary"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <hr className="border-neutral-1100/6" />

        {/* Courier */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Courier</span>
          <div className="mt-1">
            <Select
              value={filters.courier}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, courier: value }))
              }
            >
              <SelectTrigger variant="primary" size="sm">
                <SelectValue placeholder="Select a Courier" />
              </SelectTrigger>
              <SelectContent variant="primary">
                <SelectItem value="item1">Item 1</SelectItem>
                <SelectItem value="item2">Item 2</SelectItem>
                <SelectItem value="item3">Item 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-2">
          <CheckboxWithLabel
            label="Cash on Delivery"
            checked={filters.cod}
            onCheckedChange={() =>
              setFilters((prev) => ({ ...prev, cod: !prev.cod }))
            }
            className="w-fit"
          />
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

        {/* Items Including */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Items Including
          </span>
          <div className="mt-1">
            <Select
              value={filters.itemsIncluding}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, itemsIncluding: value }))
              }
            >
              <SelectTrigger variant="primary" size="sm">
                <SelectValue placeholder="Select items" />
              </SelectTrigger>
              <SelectContent variant="primary">
                <SelectItem value="item1">Item 1</SelectItem>
                <SelectItem value="item2">Item 2</SelectItem>
                <SelectItem value="item3">Item 3</SelectItem>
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
          Object.values(filters.channel).some(Boolean) ||
          filters.orderDate?.from ||
          filters.courier ||
          filters.cod ||
          filters.salesPerson ||
          filters.itemsIncluding ? (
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

export default OrderFilter;
