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
import { X, CalendarIcon } from "lucide-react";
import { format } from "date-fns";

const AllocateCreditNoteModal = () => {
  const [creditsApplyDate, setCreditsApplyDate] = useState(
    new Date(2025, 10, 17),
  );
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
    <div className="min-h-screen w-full bg-white">
      <div className="">
        {/* Header */}
        <h1 className="px-4 py-6 text-2xl font-semibold text-gray-900">
          Allocate Credit Note to Invoice
        </h1>

        {/* Customer and Credit Note Info */}
        <div className="mb-6 grid grid-cols-2 gap-8 rounded-lg bg-gray-50 p-6">
          <div>
            <p className="mb-2 text-sm text-gray-600">Customer :</p>
            <p className="font-semibold text-gray-900">Ahsan Habib</p>
            <p className="text-sm text-gray-700">CST5566221145</p>
          </div>
          <div>
            <p className="mb-2 text-sm text-gray-600">Credit Note :</p>
            <p className="font-semibold text-gray-900">$ 1,000</p>
            <p className="text-sm text-gray-700">CrN51124586</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="mb-8 space-y-6 px-6">
          {/* Credits Apply Date */}
          <div>
            <Label
              htmlFor="credits-apply-date"
              className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
            >
              Credits Apply Date <span className="-ml-1 text-red-500">*</span>
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="credits-apply-date"
                  variant="outline"
                  className="border-neutral-1100/31 text-neutral-1100 mt-1.5 h-8 w-61.5 justify-between rounded-sm bg-white text-sm"
                >
                  {creditsApplyDate
                    ? format(creditsApplyDate, "dd MMM yyyy")
                    : "Pick a date"}
                  <div className="-mr-3 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                    <CalendarIcon className="h-4 w-4" />
                  </div>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="placeholder:font-archivo border-neutral-1100/6 w-auto bg-white p-0">
                <Calendar
                  mode="single"
                  selected={creditsApplyDate}
                  onSelect={(date) => date && setCreditsApplyDate(date)}
                  initialFocus
                  className="font-archivo"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Internal Note */}
          <div>
            <Label
              htmlFor="internal-note"
              className="mb-2 block font-normal text-gray-900"
            >
              Internal Note <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="internal-note"
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              className="min-h-[100px] border-gray-300"
            />
          </div>
        </div>

        {/* Unpaid Invoices Section */}
        <div className="mb-6 px-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Unpaid Invoices
              </h2>
              <span className="text-sm text-gray-500">
                List contains only Confirmed invoices
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Button
                onClick={handleDistributeAmount}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Distribute Amount
              </Button>
              <Button
                onClick={handleClearAppliedAmount}
                className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700"
              >
                <X className="h-4 w-4" />
                Clear Applied Amount
              </Button>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Total Amount
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Due
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Credit Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {/* Invoice 1 */}
                <tr>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      INV-66551122447
                    </div>
                    <div className="text-xs text-gray-500">
                      Date : 01 Sep 2025
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    INV-66551122447
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">1,000</td>
                  <td className="px-6 py-4 text-sm text-gray-900">1,000</td>
                  <td className="px-6 py-4">
                    <Input
                      type="number"
                      value={creditAmounts.invoice1}
                      onChange={(e) =>
                        handleCreditAmountChange("invoice1", e.target.value)
                      }
                      className="w-32 border-gray-300"
                    />
                    <Button
                      onClick={() => handlePayFull("invoice1", 1000)}
                      className="mt-1 block text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      Pay Full
                    </Button>
                  </td>
                </tr>

                {/* Invoice 2 */}
                <tr>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      INV-66551122447
                    </div>
                    <div className="text-xs text-gray-500">
                      Date : 01 Sep 2025
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    INV-66551122447
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">1,000</td>
                  <td className="px-6 py-4 text-sm text-gray-900">500</td>
                  <td className="px-6 py-4">
                    <Input
                      type="number"
                      value={creditAmounts.invoice2}
                      onChange={(e) =>
                        handleCreditAmountChange("invoice2", e.target.value)
                      }
                      className="w-32 border-gray-300"
                    />
                    <Button
                      onClick={() => handlePayFull("invoice2", 500)}
                      className="mt-1 block text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      Pay Full
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary Box */}
          <div className="ml-auto w-[455px]">
            <div className="mt-6 space-y-3 rounded-lg bg-indigo-50 p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Invoice Due Before
                </span>
                <span className="text-sm font-medium text-gray-900">
                  1,500.00
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Credits Applied
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {totalCreditsApplied.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-indigo-200 pt-2">
                <span className="text-sm font-semibold text-gray-900">
                  Current Invoice Due
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {currentInvoiceDue.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Credit Remains
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {creditRemains.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute right-6 bottom-4 flex justify-end gap-4">
          <Button
            variant="outline"
            size="lg"
            className="border-gray-300 bg-transparent px-8 text-gray-900"
          >
            Cancel
          </Button>
          <Button
            size="lg"
            className="bg-indigo-600 px-8 text-white hover:bg-indigo-700"
          >
            <span className="mr-2">✓</span>
            Apply Credits
          </Button>
        </div>
      </div>
    </div>
  );
};
export default AllocateCreditNoteModal;
