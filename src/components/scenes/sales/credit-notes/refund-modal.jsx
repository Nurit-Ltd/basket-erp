"use client";
import {
  CalendarIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RefundModal({ onClose }) {
  const [paymentId, setPaymentId] = useState("RFD001");
  const [date, setDate] = useState(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  return (
    <div className="border-neutral-1100/6 flex max-h-[90vh] w-140 flex-col rounded-lg border-4 bg-white">
      {/* Header - Fixed */}
      <div className="flex items-start justify-between px-6 py-6.5">
        <h2 className="text-neutral-1100 text-xl leading-none font-semibold">
          Refund Customer
        </h2>
        <Button
          onClick={onClose}
          className="h-6 w-6 rounded-sm border border-red-500 text-red-500 hover:bg-red-100"
        >
          <X />
        </Button>
      </div>

      {/* Scrollable Content */}
      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {/* Customer Info */}
        <div className="bg-neutral-100 px-6 py-3">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-xs font-medium text-neutral-700">
                Customer :
              </div>
              <div className="text-neutral-1100 text-sm font-medium">
                Ahsan Habib
              </div>
              <div className="text-sm font-medium text-neutral-700">
                CST5566221145
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-neutral-700">
                Credit Note :
              </div>
              <div className="text-neutral-1100 text-sm font-medium">
                $ 1,000
              </div>
              <div className="text-sm font-medium text-neutral-700">
                CrN51124586
              </div>
            </div>
          </div>
        </div>

        {/* Form Layout */}
        <div className="space-y-4 py-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Payment ID */}
            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Refund ID
                <span className="ml-1 text-red-700">*</span>
              </Label>
              <div className="relative w-61">
                <Input
                  variant="primary"
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  className="border-neutral-1100/20 text-neutral-1100 h-8 w-full rounded-sm border pr-9 pl-3 text-sm focus:border-indigo-500 focus:ring-0"
                />

                <Button
                  type="button"
                  className="absolute top-1/2 right-1 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-sm bg-neutral-100 hover:bg-neutral-200"
                >
                  <CustomizeViewIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* Date */}
            <div className="">
              <Label
                htmlFor="invoice-date"
                className="text-neutral-1100 ml-1 text-sm font-medium"
              >
                Receive Date <span className="-ml-1 text-red-500">*</span>
              </Label>

              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="invoice-date"
                    variant="outline"
                    className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-61 items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isCalendarOpen ? "shadow-input-stroke border-transparent ring-1 ring-purple-600" : ""}`}
                  >
                    <span
                      className={
                        date ? "text-neutral-1100" : "text-neutral-500"
                      }
                    >
                      {date ? format(date, "dd MMM yyyy") : "Select date"}
                    </span>
                    <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
                      <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                    </div>
                  </Button>
                </PopoverTrigger>

                <PopoverContent
                  className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                  align="start"
                  side="auto"
                >
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    variant="purple"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Amount */}
          <div className="px-6">
            <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
              Refund Amount
            </Label>
            <Input
              variant="primary"
              type="number"
              placeholder="0"
              className="border-neutral-1100/31 text-neutral-1100 h-8 rounded-sm px-3 text-sm"
            />
          </div>

          {/* Deposit To */}
          <div className="px-6">
            <Label
              htmlFor="paying-from"
              className="text-neutral-1100 block text-sm font-medium"
            >
              Paying From
            </Label>

            <Select defaultValue="Cash">
              <SelectTrigger id="paying-from" variant="purple" size="sm">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>

              <SelectContent variant="purple">
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                <SelectItem value="Credit Card">Credit Card</SelectItem>
                <SelectItem value="Wallet">Wallet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reference */}
          <div className="mb-0 px-6">
            <Label
              htmlFor="refund-note"
              className="text-neutral-1100 ml-1 block text-sm font-medium"
            >
              Refund Note
            </Label>
            <Textarea
              className="h-16"
              variant="primary"
              id="refund-note"
              name="refundNote"
              rows={4}
            />
          </div>

          <div className="px-6">
            <div className="w-full">
              <div className="mt-3 space-y-4 rounded-sm bg-purple-100 px-4 py-6">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-1100 text-sm">
                    Credit Available
                  </span>
                  <span className="text-neutral-1100 text-sm">1,000.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-1100 text-sm">
                    Refunding Now
                  </span>
                  <span className="text-neutral-1100 text-sm">1,000.00</span>
                </div>
                <div className="flex items-center justify-between border-t border-purple-200 pt-3">
                  <span className="text-neutral-1100 text-sm font-semibold">
                    Credit After Refund
                  </span>
                  <span className="text-neutral-1100 text-sm font-semibold">
                    0.00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Fixed */}
      <div className="border-neutral-1100/6 border-t bg-neutral-100">
        <div className="flex h-20 justify-end gap-2 px-6 pt-5">
          <Button
            onClick={onClose}
            className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 px-4 text-sm font-semibold"
          >
            <span className="relative">
              Cancel
              <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
            </span>
          </Button>
          <Button
            onClick={onClose}
            className="flex items-center gap-1 rounded-sm bg-purple-800 px-2 text-sm font-semibold text-white hover:bg-purple-400"
          >
            <SaveCheckIcon className="h-4 w-4" />
            <span className="relative">
              Save Refund
              <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
