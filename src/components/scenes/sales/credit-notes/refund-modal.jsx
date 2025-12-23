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

export default function RefundModal({ isModalOpen, setIsModalOpen }) {
  if (!isModalOpen) return null;
  const [paymentId, setPaymentId] = useState("PMT-202500123");
  const [date, setDate] = useState(null);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      onClick={() => setIsModalOpen(false)}
    >
      <div
        className="border-neutral-1100/6 scrollbar-hide relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border-4 bg-white"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {/* Header */}
        <div className="mb-8 flex items-start justify-between px-6 pt-6">
          <h2 className="text-neutral-1100 text-xl font-semibold">
            Refund Customer
          </h2>
          <Button
            onClick={() => setIsModalOpen(false)}
            className="h-6 w-6 rounded-sm border border-red-500 text-red-500 hover:bg-red-100"
          >
            <X />
          </Button>
        </div>

        {/* Customer Info */}
        <div className="mb-8 bg-neutral-100 px-6 py-3">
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
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Payment ID */}
            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Refund ID
                <span className="ml-1 text-red-700">*</span>
              </Label>
              <div className="relative">
                <Input
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  className="border-neutral-1100/31 text-neutral-1100 h-8 rounded-sm border px-3 text-sm focus-visible:ring-0"
                />
                <Button className="absolute top-1/2 right-1 h-6.5 w-6.5 -translate-y-1/2 rounded-xs bg-neutral-100">
                  <CustomizeViewIcon className="text-neutral-1100 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Date */}
            <div className="px-4">
              <Label
                htmlFor="invoice-date"
                className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
              >
                Receive Date <span className="-ml-1 text-red-500">*</span>
              </Label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="invoice-date"
                    variant="outline"
                    className="border-neutral-1100/31 text-neutral-1100 mt-1.5 h-8 w-61.5 justify-between rounded-sm bg-white text-sm"
                  >
                    {date ? format(date, "dd MMM yyyy") : "Select date"}
                    <div className="-mr-3 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                      <CalendarIcon className="h-4 w-4" />
                    </div>
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="placeholder:font-archivo border-neutral-1100/6 w-auto bg-white p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    className="font-archivo"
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
              type="number"
              placeholder="0"
              className="border-neutral-1100/31 text-neutral-1100 h-8 rounded-sm border px-4 py-4 text-sm focus-visible:ring-0"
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
              <SelectTrigger
                id="paying-from"
                className="border-neutral-1100/31 text-neutral-1100 w-full rounded-sm border bg-white px-3 py-2 text-sm focus-visible:ring-0"
              >
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>

              <SelectContent className="border-neutral-1100/3 border-4 bg-white">
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                <SelectItem value="Credit Card">Credit Card</SelectItem>
                <SelectItem value="Wallet">Wallet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reference */}
          <div className="px-6">
            <Label
              htmlFor="refund-note"
              className="text-neutral-1100 ml-1 block text-sm font-medium"
            >
              Refund Note
            </Label>
            <Textarea
              id="refund-note"
              name="refundNote"
              rows={4}
              className="border-neutral-1100/31 h-16 rounded-sm border px-4 py-4 text-sm focus-visible:ring-0"
            />
          </div>

          <div className="px-6">
            <div className="w-full py-3">
              <div className="mt-3 space-y-3 rounded-sm bg-purple-100 p-6">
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

          {/* Actions */}
          <div className="border-neutral-1100/6 sticky bottom-0 border-t bg-neutral-100">
            <div className="flex h-20 justify-end gap-2 px-6 pt-5">
              <Button
                onClick={() => setIsModalOpen(false)}
                className="bg-neutral-1100/3 text-neutral-1100 px-4 text-sm font-semibold hover:bg-neutral-300"
              >
                <span className="relative">
                  Cancel
                  <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                </span>
              </Button>
              <Button
                onClick={() => setIsModalOpen(false)}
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
      </div>
    </div>
  );
}
