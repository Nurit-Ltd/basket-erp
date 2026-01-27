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
  const [internalNote, setInternalNote] = useState("");
  const [creditNoteAmount] = useState(1000); // Total credit note amount available

  const [invoices, setInvoices] = useState([
    {
      id: "invoice1",
      number: "INV-66551122447",
      date: "01 Sep 2025",
      totalAmount: 1000,
      dueAmount: 1000,
      creditAmount: 0,
    },
    {
      id: "invoice2",
      number: "INV-66551122447",
      date: "01 Sep 2025",
      totalAmount: 1000,
      dueAmount: 500,
      creditAmount: 0,
    },
  ]);

  const handleCreditAmountChange = (index, value) => {
    const newInvoices = [...invoices];
    const enteredAmount = parseFloat(value) || 0;

    // Ensure credit amount doesn't exceed the invoice's due amount
    newInvoices[index].creditAmount = Math.min(
      enteredAmount,
      newInvoices[index].dueAmount,
    );

    setInvoices(newInvoices);
  };

  const handlePayFull = (index) => {
    const newInvoices = [...invoices];

    // Calculate already distributed amount (excluding current invoice)
    const alreadyDistributed = newInvoices.reduce(
      (sum, inv, i) => (i !== index ? sum + inv.creditAmount : sum),
      0,
    );

    // Calculate available amount from credit note
    const availableAmount = creditNoteAmount - alreadyDistributed;

    // Pay the minimum of: available amount or invoice due amount
    newInvoices[index].creditAmount = Math.min(
      availableAmount,
      newInvoices[index].dueAmount,
    );

    setInvoices(newInvoices);
  };

  const handleDistributeAmount = () => {
    console.log("Distribute amount");
  };

  const handleClearAppliedAmount = () => {
    const newInvoices = invoices.map((inv) => ({ ...inv, creditAmount: 0 }));
    setInvoices(newInvoices);
  };

  const totalCreditsApplied = invoices.reduce(
    (sum, inv) => sum + inv.creditAmount,
    0,
  );
  const invoiceDueBefore = invoices.reduce(
    (sum, inv) => sum + inv.dueAmount,
    0,
  );
  const currentInvoiceDue = invoiceDueBefore - totalCreditsApplied;
  const creditRemains = creditNoteAmount - totalCreditsApplied;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      {/* Header */}
      <h1 className="text-neutral-1100 border-neutral-1100/6 border-b px-6 py-7.5 text-xl font-semibold">
        Allocate Credit Note to Invoice
      </h1>

      <div className="flex-1 overflow-y-auto">
        <div>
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
            <div className="space-y-1">
              <Label
                htmlFor="credits-apply-date"
                className="text-neutral-1100 w-fit text-sm font-medium"
              >
                Credits Apply Date <span className="text-red-500">*</span>
              </Label>
              <Popover>
                <PopoverTrigger
                  id="credits-apply-date"
                  variant="primary"
                  className="w-full max-w-72"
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
                  <div className="absolute top-1/2 right-0.75 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                    <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                  </div>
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
                    variant="primary"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Internal Note */}
            <div className="space-y-1">
              <Label
                htmlFor="internal-note"
                className="text-neutral-1100 w-fit text-sm font-medium"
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
                <Button variant="primaryLink" onClick={handleDistributeAmount}>
                  Distribute Amount
                </Button>
                <div className="bg-neutral-1100/6 mx-3 h-4 w-px"></div>
                <Button
                  variant="primaryLink"
                  icon={<X className="size-4" />}
                  iconPosition="left"
                  onClick={handleClearAppliedAmount}
                  className="text-red-700 hover:text-red-800"
                >
                  Clear Applied Amount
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
                  {invoices.map((invoice, index) => (
                    <tr key={invoice.id}>
                      <td className="min-w-42 px-3">
                        <div className="text-neutral-1100 text-sm font-medium">
                          {invoice.number}
                        </div>
                        <div className="text-xs text-neutral-700">
                          Date : {invoice.date}
                        </div>
                      </td>
                      <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                        {invoice.number}
                      </td>
                      <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                        {invoice.totalAmount.toLocaleString()}
                      </td>
                      <td className="text-neutral-1100 min-w-42 px-3 text-sm font-medium">
                        {invoice.dueAmount.toLocaleString()}
                      </td>
                      <td className="min-w-42 px-3 py-3">
                        <div className="space-y-2">
                          <Input
                            variant="primary"
                            type="number"
                            value={invoice.creditAmount}
                            onChange={(e) =>
                              handleCreditAmountChange(index, e.target.value)
                            }
                            className="max-w-47 px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <Button
                            variant="primaryLink"
                            onClick={() => handlePayFull(index)}
                          >
                            Pay Full
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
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
                  <span className="text-neutral-1100 text-sm">
                    {invoiceDueBefore.toFixed(2)}
                  </span>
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
        <Button onClick={onClose} variant="secondaryCustom" className="px-6">
          Cancel
        </Button>

        <Button variant="primary" icon={<SaveCheckIcon />} iconPosition="left">
          Apply Credits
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
