"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { AdjustmentInfoIcon } from "@/components/shared/svg";

const DocumentSummaryCard = ({
  currencyCode = "BDT",
  subTotal = 0,
  total = 0,
  summaryDiscount,
  onSummaryDiscountChange,
  summaryDiscountType,
  onSummaryDiscountTypeChange,
  shippingCharges,
  onShippingChargesChange,
  shippingChargesType,
  onShippingChargesTypeChange,
  adjustment,
  onAdjustmentChange,
  activeDropdown,
  onDropdownOpen,
  onDropdownClose,
}) => {
  const parseValue = (val) => {
    if (val === null || val === undefined) return 0;
    if (typeof val === "number") return Number.isFinite(val) ? val : 0;
    const parsed = parseFloat(String(val).replaceAll(",", "").trim());
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const parsedSubTotal = parseValue(subTotal);

  const discountAmount =
    summaryDiscountType === "%"
      ? (parsedSubTotal * parseValue(summaryDiscount)) / 100
      : parseValue(summaryDiscount);

  const shippingAmount =
    shippingChargesType === "%"
      ? (parsedSubTotal * parseValue(shippingCharges)) / 100
      : parseValue(shippingCharges);

  const adjustmentAmount = parseValue(adjustment);

  return (
    <div className="border-neutral-1100/3 w-full max-w-129 rounded-lg border">
      <div className="rounded-lg bg-white">
        <div className="space-y-2 p-6">
          <h3 className="text-neutral-1100 text-lg font-semibold">Summary</h3>

          <div className="text-neutral-1100 mt-3.5 flex h-8 w-full items-center justify-between">
            <span className="text-sm font-bold">Sub Total</span>
            <span className="text-sm font-bold">
              {Number(subTotal || 0).toFixed(2)}
            </span>
          </div>

          <div className="text-neutral-1100 grid grid-cols-[minmax(200,1fr)_minmax(175px,1fr)_minmax(0,1fr)] gap-2">
            <div className="flex items-center">
              <span className="w-50 text-sm">Discount</span>
            </div>
            <div className="relative w-full max-w-37.5">
              <Input
                variant="primary"
                type="number"
                min="0"
                max={summaryDiscountType === "%" ? "100" : undefined}
                placeholder="0.00"
                value={summaryDiscount}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || value === "-") {
                    onSummaryDiscountChange?.("");
                    return;
                  }
                  const numValue = parseFloat(value);

                  // Only enforce 0-100 limit for percentage type
                  if (summaryDiscountType === "%") {
                    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
                      onSummaryDiscountChange?.(value);
                    } else if (!isNaN(numValue) && numValue > 100) {
                      onSummaryDiscountChange?.("100");
                    } else if (!isNaN(numValue) && numValue < 0) {
                      onSummaryDiscountChange?.("0");
                    }
                  } else {
                    // For fixed type, only enforce minimum of 0
                    if (!isNaN(numValue) && numValue >= 0) {
                      onSummaryDiscountChange?.(value);
                    } else if (!isNaN(numValue) && numValue < 0) {
                      onSummaryDiscountChange?.("0");
                    }
                  }
                }}
                className="border-neutral-1100/31 h-8 w-full [appearance:textfield] rounded-sm px-3 pr-14 text-left text-sm placeholder:text-neutral-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <Select
                value={summaryDiscountType}
                onValueChange={(value) => onSummaryDiscountTypeChange?.(value)}
                open={activeDropdown === "summaryDiscountType"}
                onOpenChange={(open) => {
                  if (open) onDropdownOpen?.("summaryDiscountType");
                  else onDropdownClose?.("summaryDiscountType");
                }}
                required
              >
                <SelectTrigger className="text-neutral-1100 absolute top-1/2 right-0.75 flex h-6.5! w-full max-w-12.5 -translate-y-1/2 items-center justify-between gap-1 rounded-sm border-none bg-neutral-200 px-2 text-sm duration-200 ease-out hover:bg-neutral-300 [&_div]:h-3 [&_div]:last:w-3 [&_div]:last:bg-transparent">
                  <div className="flex items-center gap-1">
                    <SelectValue placeholder="%" />
                  </div>
                </SelectTrigger>

                <SelectContent
                  align="end"
                  variant="primary"
                  className="border-none bg-white"
                >
                  <SelectItem value="%">%</SelectItem>
                  <SelectItem value="fixed">Fixed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center">
              <span className="ml-auto text-right text-sm">
                {Number(discountAmount || 0).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-[minmax(200,1fr)_minmax(175px,1fr)_minmax(0,1fr)] gap-2">
            <div className="flex items-center">
              <span className="text-sm">Shipping Charges</span>
            </div>

            <div className="relative w-full max-w-37.5">
              <Input
                variant="primary"
                type="number"
                min="0"
                placeholder="0.00"
                value={shippingCharges}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || value === "-") {
                    onShippingChargesChange?.("");
                    return;
                  }
                  const numValue = parseFloat(value);

                  // Only enforce minimum of 0
                  if (!isNaN(numValue) && numValue >= 0) {
                    onShippingChargesChange?.(value);
                  } else if (!isNaN(numValue) && numValue < 0) {
                    onShippingChargesChange?.("0");
                  }
                }}
                className="border-neutral-1100/31 h-8 w-full [appearance:textfield] rounded-sm px-3 pr-14 text-left text-sm placeholder:text-neutral-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <Select
                value={shippingChargesType}
                onValueChange={(value) => onShippingChargesTypeChange?.(value)}
                open={activeDropdown === "shippingChargesType"}
                onOpenChange={(open) => {
                  if (open) onDropdownOpen?.("shippingChargesType");
                  else onDropdownClose?.("shippingChargesType");
                }}
                required
              >
                <SelectTrigger className="text-neutral-1100 absolute top-1/2 right-0.75 flex h-6.5! w-full max-w-12.5 -translate-y-1/2 items-center justify-between gap-1 rounded-sm border-none bg-neutral-200 px-2 text-sm duration-200 ease-out hover:bg-neutral-300 [&_div]:h-3 [&_div]:last:w-3 [&_div]:last:bg-transparent">
                  <div className="flex items-center gap-1">
                    <SelectValue placeholder="%" />
                  </div>
                </SelectTrigger>

                <SelectContent
                  variant="primary"
                  align="end"
                  className="border-none bg-white"
                >
                  <SelectItem value="%">%</SelectItem>
                  <SelectItem value="fixed">Fixed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center">
              <span className="text-neutral-1100 ml-auto text-right text-sm">
                {Number(shippingAmount || 0).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-[minmax(200,1fr)_minmax(175px,1fr)_minmax(0,1fr)] gap-2">
            <div className="flex items-center gap-1">
              <Input
                variant="primary"
                type="text"
                placeholder="Adjustment"
                className="border-neutral-1100/31 text-neutral-1100 placeholder:text-neutral-1100 h-8 rounded-sm px-3 text-sm"
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button className="bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-sm">
                    <AdjustmentInfoIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-neutral-1100 max-w-64 text-white">
                  <p>
                    Add any other +ve or -ve charges that need to be applied to
                    adjust the total amount of the transaction Eg. +10 or -10.
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="flex items-center gap-2">
              <Input
                variant="primary"
                type="number"
                placeholder="0.00"
                value={adjustment}
                onChange={(e) => onAdjustmentChange?.(e.target.value)}
                className="border-neutral-1100/31 h-8 [appearance:textfield] px-3 text-right text-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>
            <div className="flex items-center">
              <span className="text-neutral-1100 ml-auto text-right text-sm">
                {Number(adjustmentAmount || 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between rounded-lg rounded-tl-none rounded-tr-none bg-purple-100 p-6">
            <span className="text-neutral-1100 text-lg leading-none font-bold">
              Total ({currencyCode})
            </span>
            <span className="text-neutral-1100 text-lg leading-none font-bold">
              {Number(total || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentSummaryCard;
