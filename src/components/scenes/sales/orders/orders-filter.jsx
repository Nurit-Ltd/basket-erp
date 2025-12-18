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
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, CrossIcon } from "@/components/shared/svg";
import { format } from "date-fns";
import { Label } from "@/components/ui/label";

const OrderFilter = () => {
  const [showFilter, setShowFilter] = React.useState(true);
  const [cod, setCod] = React.useState(false);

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
    setShowFilter(false);
  };

  const handleApplyFilter = () => {
    console.log("Applied filters:", filters);
    setShowFilter(false);
  };

  if (!showFilter) return null;

  return (
    <div className="scrollbar-hide border-neutral-1100/6 font-archivo mx-auto w-full max-w-156 overflow-y-auto rounded-lg border-4">
      <div className="flex h-8 items-center justify-between rounded-lg bg-neutral-100 px-4 py-6">
        <div className="flex flex-row items-center justify-between">
          <h2 className="text-neutral-1100 text-sm font-bold">Filter</h2>
        </div>
        <div
          className="flex h-8 w-8 cursor-pointer items-center justify-center"
          onClick={() => setShowFilter(false)}
        >
          <CrossIcon className="h-4 w-4" />
        </div>
      </div>

      <div className="space-y-8 rounded-tl-lg rounded-tr-lg bg-white px-4 py-4">
        <div className="space-y-2">
          <h3 className="text-neutral-1100 text-sm font-medium">Status</h3>
          <div className="grid grid-cols-4 gap-3">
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
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={key}
                  checked={!!filters.status[key]}
                  onCheckedChange={() => handleStatusChange(key)}
                  className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                />

                <Label
                  htmlFor={key}
                  className="text-neutral-1100 flex cursor-pointer items-center gap-1 text-sm font-medium"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
                  {label}
                </Label>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-neutral-1100/6 h-px w-full px-4"></div>
        <div className="space-y-2">
          <h3 className="text-neutral-1100 text-sm font-medium">Channel</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { key: "system", label: "System" },
              { key: "facebook", label: "Facebook" },
              { key: "wooCommerce", label: "wooCommerce" },
              { key: "shopify", label: "Shopify" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={key}
                  checked={filters.status[key]}
                  onCheckedChange={() => handleStatusChange(key)}
                  className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                />
                <Label
                  htmlFor={key}
                  className="flex cursor-pointer items-center gap-1 text-sm font-medium text-neutral-700"
                >
                  {label}
                </Label>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-neutral-1100/6 h-px w-full px-4"></div>
        <div className="mb-6 space-y-1">
          <h3 className="text-neutral-1100 pl-2 text-sm font-medium">
            Order Date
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
                          "dd MMM, yyyy",
                        )}`
                      : ""
                  }
                  className="border-neutral-1100/31 h-8 cursor-pointer rounded-sm border pr-12 text-sm placeholder:text-neutral-500 focus-visible:ring-0"
                />
                <div className="absolute top-1/2 right-1 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                  <CalendarIcon className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="border-neutral-1100/6 w-auto bg-white p-0">
              <Calendar
                mode="range"
                selected={filters.invoiceDate}
                onSelect={(range) =>
                  setFilters((prev) => ({ ...prev, invoiceDate: range }))
                }
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="bg-neutral-1100/6 my-4 h-px w-full px-4"></div>
        <div className="mb-5 space-y-1">
          <h3 className="text-neutral-1100 pl-2 text-sm font-medium">
            Courier
          </h3>
          <Select>
            <SelectTrigger className="border-neutral-1100/31 h-8 w-full text-sm">
              <SelectValue placeholder="Select a Courier" />
            </SelectTrigger>
            <SelectContent className="border-neutral-1100/6 text-neutral-1100 bg-white">
              <SelectItem value="john">item 1</SelectItem>
              <SelectItem value="jane">item 2</SelectItem>
              <SelectItem value="bob">item 3</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="cod"
            checked={cod}
            onCheckedChange={setCod}
            className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
          />
          <Label
            htmlFor="cod"
            className="flex cursor-pointer items-center gap-1 text-sm font-medium text-neutral-700"
          >
            Cash on Delivery
          </Label>
        </div>
        <div className="bg-neutral-1100/6 -mt-4 mb-4 h-px w-full px-4"></div>
        <div className="mb-5 space-y-1">
          <h3 className="text-neutral-1100 pl-2 text-sm font-medium">
            Sales Person
          </h3>
          <Select
            value={filters.salesPerson}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, salesPerson: value }))
            }
          >
            <SelectTrigger className="border-neutral-1100/31 h-8 w-full text-sm">
              <SelectValue placeholder="Select a salesperson" />
            </SelectTrigger>
            <SelectContent className="border-neutral-1100/6 bg-white">
              <SelectItem value="john">John Doe</SelectItem>
              <SelectItem value="jane">Jane Smith</SelectItem>
              <SelectItem value="bob">Bob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-neutral-1100/6 my-4 h-px w-full px-4"></div>

        <div className="space-y-1">
          <h3 className="text-neutral-1100 pl-2 text-sm font-medium">
            Items Including
          </h3>
          <Select>
            <SelectTrigger className="border-neutral-1100/31 h-8 w-full text-sm">
              <SelectValue placeholder="Select a salesperson" />
            </SelectTrigger>
            <SelectContent className="border-neutral-1100/6 bg-white">
              <SelectItem value="john">John Doe</SelectItem>
              <SelectItem value="jane">Jane Smith</SelectItem>
              <SelectItem value="bob">Bob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="w-full bg-white">
        <div className="border-neutral-1100/6 mx-4 flex justify-end gap-2 border-t bg-white py-3">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="text-neutral-1100 hover:bg-neutral-1100/6 w-24 bg-neutral-100 px-3 py-2 text-sm font-semibold"
          >
            <span className="relative">
              Cancel
              <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
            </span>
          </Button>

          <Button
            onClick={handleApplyFilter}
            className="w-25.5 bg-purple-800 px-4 text-sm font-semibold text-white hover:bg-purple-600"
          >
            <span className="relative">
              Apply Filter
              <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderFilter;
