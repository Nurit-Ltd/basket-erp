"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { ChevronRight, X } from "lucide-react";
import { format } from "date-fns";
import { CalendarIcon, SaveCheckIcon } from "@/components/shared/svg";

const AllocateCreditNoteModal = ({ onClose }) => {
  const [creditsApplyDate, setCreditsApplyDate] = useState(
    new Date(2025, 10, 17),
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [internalNote, setInternalNote] = useState("");
  const [creditAmounts, setCreditAmounts] = useState({
    invoice1: 1000,
    invoice2: 0,
  });

  const handleCreditAmountChange = (invoiceId, value) => {
    setCreditAmounts((prev) => ({
      ...prev,
      [invoiceId]: parseFloat(value) || 0,
    }));
  };

  const handlePayFull = (invoiceId, amount) => {
    setCreditAmounts((prev) => ({
      ...prev,
      [invoiceId]: amount,
    }));
  };

  const handleDistributeAmount = () => {
    console.log("Distribute amount");
  };

  const handleClearAppliedAmount = () => {
    setCreditAmounts({
      invoice1: 0,
      invoice2: 0,
    });
  };

  const totalCreditsApplied = creditAmounts.invoice1 + creditAmounts.invoice2;
  const currentInvoiceDue = 1500 - totalCreditsApplied;
  const creditRemains = 1000 - totalCreditsApplied;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-239 flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header */}
          <h1 className="text-neutral-1100 px-6 py-7.5 text-xl font-semibold">
            Allocate Credit Note to Invoice
          </h1>

          {/* Customer and Credit Note Info */}
          <div className="mb-6 grid grid-cols-2 gap-8 rounded-lg bg-gray-50 px-6 py-6">
            <div>
              <p className="mb-1 text-xs font-medium text-neutral-700">
                Customer :
              </p>
              <p className="text-neutral-1100 text-sm font-medium">
                Ahsan Habib
              </p>
              <p className="text-sm font-medium text-neutral-700">
                CST5566221145
              </p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-neutral-700">
                Credit Note :
              </p>
              <p className="text-neutral-1100 text-sm font-medium">$ 1,000</p>
              <p className="text-sm font-medium text-neutral-700">
                CrN51124586
              </p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="mb-6 space-y-4 px-6">
            {/* Credits Apply Date */}
            <div>
              <Label
                htmlFor="credits-apply-date"
                className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
              >
                Credits Apply Date <span className="-ml-1 text-red-500">*</span>
              </Label>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="credits-apply-date"
                    variant="outline"
                    className={`border-neutral-1100/31 text-neutral-1100 relative mt-1.5 flex h-8 w-72 items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isCalendarOpen ? "shadow-input-stroke! border-transparent ring-1 ring-purple-600" : ""}`}
                  >
                    <span
                      className={
                        creditsApplyDate
                          ? "text-neutral-1100"
                          : "text-neutral-500"
                      }
                    >
                      {creditsApplyDate
                        ? format(creditsApplyDate, "dd MMM yyyy")
                        : "Pick a date"}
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
                    selected={creditsApplyDate}
                    onSelect={(date) => date && setCreditsApplyDate(date)}
                    initialFocus
                    variant="purple"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Internal Note */}
            <div>
              <Label
                htmlFor="internal-note"
                className="text-neutral-1100 ml-1 text-sm font-medium"
              >
                Internal Note <span className="text-red-500">*</span>
              </Label>
              <Textarea
                variant="primary"
                id="internal-note"
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
                className="border-neutral-1100/31 h-16"
              />
            </div>
          </div>
          <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>

          {/* Unpaid Invoices Section */}
          <div className="mb-6 px-6">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-neutral-1100 text-lg font-semibold">
                  Unpaid Invoices
                </h2>
                <span className="text-xs text-neutral-700">
                  List contains only Confirmed invoices
                </span>
              </div>
              <div className="flex items-center">
                <Button
                  onClick={handleDistributeAmount}
                  className="hover:text-purple-1000 group px-0 text-sm font-semibold text-purple-700 duration-500"
                >
                  <span className="relative">
                    Distribute Amount
                    <span className="group-hover:bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                  </span>
                </Button>
                <div className="bg-neutral-1100/6 mx-3 h-4 w-px"></div>
                <Button
                  onClick={handleClearAppliedAmount}
                  className="hover:text-red-1000 group flex items-center gap-1 px-0! text-sm font-medium text-red-700 duration-500"
                >
                  <X className="h-4 w-4" />
                  <span className="relative">
                    Clear Applied Amount
                    <span className="group-hover:bg-red-1000 absolute bottom-0.5 left-0 h-px w-3 bg-red-700 duration-500"></span>
                  </span>
                </Button>
              </div>
            </div>

            {/* Invoice Table */}
            <div className="overflow-hidden rounded-sm">
              <table className="w-full">
                <thead className="rounded-sm bg-neutral-100">
                  <tr>
                    <th className="text-neutral-1100 min-w-42 px-3 py-3 text-left text-sm font-medium">
                      #
                    </th>
                    <th className="text-neutral-1100 min-w-42 px-3 py-3 text-left text-sm font-medium">
                      #
                    </th>
                    <th className="text-neutral-1100 min-w-42 px-3 py-3 text-left text-sm font-medium">
                      Total Amount
                    </th>
                    <th className="text-neutral-1100 min-w-42 px-3 py-3 text-left text-sm font-medium">
                      Due
                    </th>
                    <th className="text-neutral-1100 min-w-42 px-3 py-3 text-left text-sm font-medium">
                      Credit Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="">
                  {/* Invoice 1 */}
                  <tr>
                    <td className="min-w-42 px-3">
                      <div className="text-neutral-1100 text-sm font-medium">
                        INV-66551122447
                      </div>
                      <div className="text-xs text-neutral-700">
                        Date : 01 Sep 2025
                      </div>
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      INV-66551122447
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      1,000
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      1,000
                    </td>
                    <td className="min-w-42 px-3 py-3">
                      <Input
                        type="number"
                        value={creditAmounts.invoice1}
                        onChange={(e) =>
                          handleCreditAmountChange("invoice1", e.target.value)
                        }
                        className="text-neutral-1100 border-neutral-1100/31 w-38 rounded-sm focus-visible:ring-0"
                      />
                      <Button
                        onClick={() => handlePayFull("invoice1", 1000)}
                        className="group hover:text-purple-1000 -ml-3.5 block text-sm font-medium text-purple-700 duration-500"
                      >
                        <span className="relative">
                          Pay Full
                          <span className="group-hover:bg-purple-1000 absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                        </span>
                      </Button>
                    </td>
                  </tr>

                  {/* Invoice 2 */}
                  <tr className="mt-1">
                    <td className="min-w-42 px-3">
                      <div className="text-neutral-1100 text-sm font-medium">
                        INV-66551122447
                      </div>
                      <div className="mt-1 text-xs text-neutral-700">
                        Date : 01 Sep 2025
                      </div>
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      INV-66551122447
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      1,000
                    </td>
                    <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                      500
                    </td>
                    <td className="min-w-42 px-3">
                      <Input
                        type="number"
                        value={creditAmounts.invoice2}
                        onChange={(e) =>
                          handleCreditAmountChange("invoice2", e.target.value)
                        }
                        className="text-neutral-1100 border-neutral-1100/31 w-38 rounded-sm focus-visible:ring-0"
                      />
                      <Button
                        onClick={() => handlePayFull("invoice2", 500)}
                        className="group hover:text-purple-1000 -ml-3.5 block text-sm font-medium text-purple-700 duration-500"
                      >
                        <span className="relative">
                          Pay Full
                          <span className="group-hover:bg-purple-1000 absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                        </span>
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Summary Box */}
            <div className="ml-auto w-114 py-6">
              <div className="space-y-4 rounded-sm bg-purple-100 px-4 py-6">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-1100 text-sm">
                    Invoice Due Before
                  </span>
                  <span className="text-neutral-1100 text-sm">1,500.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-1100 text-sm">
                    Credits Applied
                  </span>
                  <span className="text-neutral-1100 text-sm">
                    {totalCreditsApplied.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-purple-200 pt-3">
                  <span className="text-neutral-1100 text-sm font-semibold">
                    Current Invoice Due
                  </span>
                  <span className="text-neutral-1100 text-sm font-semibold">
                    {currentInvoiceDue.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-1100 text-sm font-semibold">
                    Credit Remains
                  </span>
                  <span className="text-neutral-1100 text-sm font-semibold">
                    {creditRemains.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-neutral-1100/6 flex items-center justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-4">
        <Button
          onClick={onClose}
          variant="ghost"
          className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
        >
          <span className="relative">
            Cancel
            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
          </span>
        </Button>

        <Button
          size="lg"
          className="h-9 rounded-sm bg-purple-800 px-6 text-sm font-semibold text-white hover:bg-purple-400"
        >
          <SaveCheckIcon />
          <span className="relative">
            Apply Credits
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>

      {/* Close Button */}
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-22 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default AllocateCreditNoteModal;
