"use client";

import { useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { X } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
} from "@/components/shared/svg";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup } from "@/components/ui/radio-group";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "@/components/ui/breadcrumb";

import { Card } from "@/components/ui/card";
import { InitialItems } from "@/data/invoice-form-data";
import Link from "next/link";
import { unpaidInvoiceData } from "@/data/unpaid-invoice-data";
import { Textarea } from "@/components/ui/textarea";

export default function NewPaymentsForm() {
  const [items, setItems] = useState(InitialItems);

  const [customers, setCustomers] = useState(["Customer 1", "Customer 2"]);

  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("auto");
  const [prefix, setPrefix] = useState("PMT-");
  const [nextNumber, setNextNumber] = useState("005");
  const [invoiceNumber, setInvoiceNumber] = useState("PMT-202500005");
  const [isManual, setIsManual] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const fileInputRef = useRef(null);

  const [showModal, setShowModal] = useState(false);
  const [invoices, setInvoices] = useState(unpaidInvoiceData);

  const [value, setValue] = useState("");
  const [openD, setOpenD] = useState(false);
  const [amountReceived] = useState(600);

  const itemOptions = [
    { value: "item1", label: "Item 1" },
    { value: "item2", label: "Item 2" },
  ];

  const calculateTotals = () => {
    const distributed = invoices.reduce(
      (sum, inv) => sum + inv.paymentAmount,
      0,
    );
    const excess = Math.max(0, amountReceived - distributed);
    const remainUnpaid =
      invoices.reduce((sum, inv) => sum + inv.dueAmount, 0) - distributed;
    return {
      received: amountReceived,
      distributed,
      excess,
      remainUnpaid,
    };
  };
  const handlePaymentAmountChange = (index, value) => {
    const newInvoices = [...invoices];
    newInvoices[index].paymentAmount = parseFloat(value) || 0;
    setInvoices(newInvoices);
  };

  const handleSave = () => {
    if (mode === "auto") {
      setInvoiceNumber(`${prefix}${nextNumber}`);
      setIsManual(false);
    } else {
      setIsManual(true);
    }
    setOpen(false);
  };
  const handleClearAppliedAmount = () => {
    const newInvoices = invoices.map((inv) => ({ ...inv, paymentAmount: 0 }));
    setInvoices(newInvoices);
  };
  const totals = calculateTotals();
  const handlePayFull = (index) => {
    const newInvoices = [...invoices];
    newInvoices[index].paymentAmount = newInvoices[index].dueAmount;
    setInvoices(newInvoices);
  };

  return (
    <div className="font-archivo w-full bg-neutral-50 pt-6">
      <div className="mb-6 px-6">
        <Breadcrumb className="mb-1 flex gap-2">
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/"
            >
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <span className="text-xs font-semibold text-neutral-500">/</span>
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/sales/payments"
            >
              Payments
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        <h1 className="text-neutral-1100 text-2xl font-semibold">
          Receive Payment
        </h1>
      </div>
      <div className="flex flex-col items-start 2xl:flex-row">
        <div className="space-y-6">
          <div className="flex items-center gap-6 px-6">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Label className="text-neutral-1100 -mb-3 ml-1 text-sm font-medium">
                  Customer
                </Label>
              </div>
              <Select>
                <SelectTrigger className="border-neutral-1100/31 h-8 w-129 bg-white">
                  <SelectValue placeholder="Select the customer who made the payment" />
                </SelectTrigger>
                <SelectContent className="border-none bg-white">
                  <SelectItem value="person1">Customer 1</SelectItem>
                  <SelectItem value="person2">Customer 2</SelectItem>
                  <SelectItem value="person3">Customer 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="font-archivo h-full w-full space-y-4 bg-neutral-100 px-6 py-6">
            <div className="space-y-4 pb-2">
              <div className="flex items-center gap-6">
                <div>
                  <Label className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium">
                    Payment ID
                  </Label>

                  <div className="relative mt-1.5 w-95">
                    <Input
                      type="text"
                      value={invoiceNumber}
                      onChange={(e) => setInvoiceNumber(e.target.value)}
                      disabled={!isManual && mode === "auto"}
                      className={`text-neutral-1100 h-8 w-95 rounded-sm border border-neutral-500 bg-white pr-10 text-sm focus-visible:ring-0 ${
                        !isManual && mode === "auto"
                          ? "cursor-not-allowed bg-white "
                          : "border-neutral-1100/31 border"
                      }`}
                    />

                    <Button
                      type="button"
                      onClick={() => setOpen(true)}
                      className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-sm bg-neutral-100"
                    >
                      <CustomizeViewIcon className="text-neutral-1100 h-4 w-4" />
                    </Button>
                  </div>

                  <Dialog open={open} onOpenChange={setOpen}>
                    <DialogContent className="font-archivo border-neutral-1100/6 min-w-163 rounded-lg border-4 bg-white">
                      <DialogHeader>
                        <DialogTitle className="text-neutral-1100 mb-4 text-xl font-semibold">
                          Configure Invoice Number Preferences
                        </DialogTitle>
                      </DialogHeader>

                      <p className="text-neutral-1100 flex max-w-151 flex-col text-sm">
                        Your invoice numbers are set on auto-generate mode to
                        save your time.
                        <span>Are you sure about changing this setting?</span>
                      </p>

                      <div>
                        <RadioGroup
                          className="my-0 gap-0"
                          value={mode}
                          onValueChange={(v) => setMode(v)}
                        >
                          <div
                            className={`bg-neutral-1100/3 w-full cursor-pointer rounded-lg transition-all duration-300 ${
                              mode === "auto" ? "" : ""
                            }`}
                            onClick={() => setMode("auto")}
                          >
                            <div className="flex items-center gap-3 px-4 py-3">
                              <div className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:bg-purple-100">
                                <div
                                  className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                    mode === "auto"
                                      ? "border-purple-700"
                                      : "border-neutral-1100/31"
                                  }`}
                                >
                                  {mode === "auto" && (
                                    <div className="h-2.5 w-2.5 rounded-full bg-purple-700"></div>
                                  )}
                                </div>
                              </div>

                              <span className="text-neutral-1100 text-base font-semibold">
                                Auto-Generating Invoice Numbers
                              </span>
                            </div>

                            {mode === "auto" && (
                              <div className="animate-in fade-in slide-in-from-top-1 space-y-4 px-5 pb-5 duration-150">
                                <div className="flex items-center gap-4 px-6">
                                  <div className="flex flex-col">
                                    <Label className="text-neutral-1100 text-sm font-medium">
                                      Prefix
                                    </Label>
                                    <Input
                                      value={prefix}
                                      onChange={(e) =>
                                        setPrefix(e.target.value)
                                      }
                                      className="border-neutral-1100/31 mt-1 h-8 w-32 rounded-sm border bg-white text-sm focus-visible:ring-0"
                                    />
                                  </div>

                                  <div className="flex flex-col">
                                    <Label className="text-neutral-1100 text-sm font-medium">
                                      Next Number
                                    </Label>
                                    <Input
                                      value={nextNumber}
                                      onChange={(e) =>
                                        setNextNumber(e.target.value)
                                      }
                                      className="border-neutral-1100/31 mt-1 h-8 w-64 rounded-sm border bg-white text-sm focus-visible:ring-0"
                                    />
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          <div
                            className={`bg-neutral-1100/3 mt-1 h-12 w-full cursor-pointer rounded-lg px-4 py-2.5 transition-all duration-300 ${
                              mode === "manual" ? "" : ""
                            }`}
                            onClick={() => setMode("manual")}
                          >
                            <div className="flex items-center gap-2">
                              <div className="relative">
                                <div className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full duration-500 ease-in-out hover:bg-purple-100">
                                  <div
                                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                      mode === "manual"
                                        ? "border-purple-700 bg-white"
                                        : "border-neutral-1100/31 bg-white"
                                    }`}
                                  >
                                    {mode === "manual" && (
                                      <div className="h-2.5 w-2.5 rounded-full bg-purple-700"></div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <span className="text-neutral-1100 text-base font-semibold">
                                Enter Invoice Numbers Manually
                              </span>
                            </div>
                          </div>
                        </RadioGroup>
                      </div>

                      <DialogFooter className="mt-4 flex justify-end gap-3">
                        <Button
                          variant="ghost"
                          onClick={() => setOpen(false)}
                          className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
                        >
                          <span className="relative">
                            Cancel
                            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                          </span>
                        </Button>

                        <Button
                          onClick={handleSave}
                          className="bg-purple-700 text-white"
                        >
                          <span className="relative">
                            Save & Apply
                            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                          </span>
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                <div>
                  <Label
                    htmlFor="due-date"
                    className="text-neutral-1100 -mb-1 ml-1 flex items-center gap-1 text-sm font-medium"
                  >
                    Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="due-date"
                        variant="outline"
                        className="border-neutral-1100/31 text-neutral-1100 mt-1.5 h-8 w-61.5! justify-between rounded-sm bg-white"
                      >
                        {dueDate
                          ? format(dueDate, "dd MMM yyyy")
                          : "Select date"}
                        <div className="-mr-3 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                          <CalendarIcon className="h-4 w-4" />
                        </div>
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="border-neutral-1100/6 w-auto bg-white p-0">
                      <Calendar
                        mode="single"
                        selected={dueDate}
                        onSelect={setDueDate}
                        initialFocus
                        className="font-archivo"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="space-y-1">
                  <Label
                    htmlFor="amount"
                    className="text-neutral-1100 ml-1 text-sm font-medium"
                  >
                    Amount Received
                  </Label>
                  <Input
                    id="amount"
                    defaultValue="600"
                    className="border-neutral-1100/31 text-neutral-1100 h-8 w-95 rounded-sm bg-white focus-visible:ring-0"
                  />
                </div>
                <div className="space-y-1">
                  <Label
                    htmlFor="deposit"
                    className="text-neutral-1100 ml-1 text-sm font-medium"
                  >
                    Deposit To
                  </Label>
                  <Select>
                    <SelectTrigger
                      id="deposit"
                      className="border-neutral-1100/31 text-neutral-1100 h-8! w-129 rounded-sm bg-white"
                    >
                      <SelectValue placeholder="Select deposit account" />
                    </SelectTrigger>
                    <SelectContent className="text-neutral-1100 border-none bg-white">
                      <SelectItem value="account1">Account 1</SelectItem>
                      <SelectItem value="account2">Account 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="space-y-2 rounded-sm bg-yellow-100 px-4 py-4">
              <h3 className="text-neutral-1100 text-sm font-semibold">
                Would you like to auto distribute this amount?
              </h3>
              <p className="max-w-175 text-sm text-neutral-700">
                The received amount will be allocated to the earliest unpaid
                invoices first. The system will work through each invoice in
                order until the amount is fully utilized.
              </p>
              <Button className="rounded-sm bg-purple-800 text-sm font-semibold text-white hover:bg-purple-500">
                <span className="relative">
                  Distribute Amount
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                </span>
              </Button>
            </div>
            <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>
            <div className="mb-0 space-y-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-neutral-1100 text-lg font-semibold">
                    Unpaid Invoices
                  </h2>
                  <p className="text-xs text-neutral-700">
                    List contains only Confirmed invoices
                  </p>
                </div>
                <Button
                  onClick={handleClearAppliedAmount}
                  className="flex items-center gap-1 text-sm font-semibold text-red-700 hover:text-red-500"
                >
                  <X className="h-4 w-4" />
                  <span className="relative">
                    Clear Applied Amount
                    <span className="absolute bottom-0.5 left-0 h-px w-3 bg-red-700"></span>
                  </span>
                </Button>
              </div>

              <div className="overflow-hidden rounded-sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-neutral-1100/3">
                      <tr>
                        <th className="text-neutral-1100 px-3 py-3 text-left text-sm font-medium">
                          Date
                        </th>
                        <th className="text-neutral-1100 w-47 px-3 text-left text-sm font-medium">
                          #
                        </th>
                        <th className="text-neutral-1100 w-47 px-3 py-3 text-left text-sm font-medium">
                          Total Amount
                        </th>
                        <th className="text-neutral-1100 w-47 px-3 py-3 text-left text-sm font-medium">
                          Due
                        </th>
                        <th className="text-neutral-1100 px-3 py-3 text-left text-sm font-medium">
                          Payment Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.map((invoice, index) => (
                        <tr key={index} className="py-1">
                          <td className="w-47 px-3 py-4">
                            <div className="text-neutral-1100 text-sm font-medium">
                              {invoice.date}
                            </div>
                            <div className="text-xs font-medium text-neutral-700">
                              Due Date : {invoice.dueDate}
                            </div>
                          </td>
                          <td className="text-neutral-1100 px-3 py-3 text-sm">
                            {invoice.number}
                          </td>
                          <td className="text-neutral-1100 w-47 px-3 py-3 text-sm">
                            {invoice.totalAmount.toLocaleString()}
                          </td>
                          <td className="text-neutral-1100 w-47 px-3 py-3 text-sm">
                            {invoice.dueAmount.toLocaleString()}
                          </td>
                          <td className="px-3 py-3">
                            <div className="space-y-2">
                              <Input
                                type="number"
                                value={invoice.paymentAmount}
                                onChange={(e) =>
                                  handlePaymentAmountChange(
                                    index,
                                    e.target.value,
                                  )
                                }
                                className="border-neutral-1100/31 text-neutral-1100 h-8 w-full max-w-47 rounded-sm bg-white focus-visible:ring-0"
                              />
                              <Button
                                onClick={() => handlePayFull(index)}
                                className="group hover:text-purple-1000 -ml-3 text-sm font-semibold text-purple-700"
                              >
                                <span className="relative inline-block">
                                  Pay Full
                                  <span className="group-hover:bg-purple-1000 absolute bottom-0 left-0 h-px w-3 bg-purple-700 transition-colors duration-200" />
                                </span>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end py-6">
                  <div className="w-full max-w-126 rounded-sm bg-neutral-200 px-4 py-4">
                    <div className="flex flex-col gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-neutral-1100 text-sm">
                          Amount Received
                        </span>
                        <span className="text-neutral-1100 text-sm">
                          {totals.received.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-1100 text-sm">
                          Amount Distributed
                        </span>
                        <span className="text-neutral-1100 text-sm">
                          {totals.distributed.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-1100 text-sm">
                          Excess Amount
                        </span>
                        <span className="text-neutral-1100 text-sm">
                          {totals.excess.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-neutral-1100 text-sm">
                          Amount Remain Unpaid
                        </span>
                        <span className="text-neutral-1100 text-sm">
                          {totals.remainUnpaid.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-neutral-1100/6 mb-6 h-px w-full"></div>
            <div className="grid gap-6 pb-5.5 md:grid-cols-2">
              <div className="space-y-2">
                <Label
                  htmlFor="reference"
                  className="text-neutral-1100 mb-0 ml-1 text-sm font-medium"
                >
                  Reference
                </Label>
                <Textarea
                  id="reference"
                  className="border-neutral-1100/31 text-neutral-1100 h-16 w-123 bg-white focus-visible:ring-0"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="internal-note"
                  className="text-neutral-1100 mb-0 ml-1 text-sm font-medium"
                >
                  Internal Note (Not Visible to customer)
                </Label>
                <Textarea
                  id="internal-note"
                  className="border-neutral-1100/31 text-neutral-1100 h-16 w-123 bg-white focus-visible:ring-0"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-neutral-1100/3 mt-6 h-237.5 w-full rounded-2xl px-2 2xl:mt-0 2xl:w-140">
          <div className="">
            <div className="flex items-center justify-between px-2 py-6">
              <h1 className="text-base font-semibold">Preview</h1>
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  className="gap-1 px-0! text-sm font-semibold text-blue-400 shadow-none hover:bg-transparent hover:text-blue-300"
                >
                  <CustomizeViewIcon className="h-4 w-4 text-purple-700" />
                  <span className="font-semibold text-purple-700">
                    <span className="relative">
                      Configure
                      <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                    </span>
                  </span>
                </Button>
              </div>
            </div>

            <Card className="h-214.5 w-full rounded-3xl border-none bg-white shadow-none" />
          </div>
        </div>
      </div>

      <div className="border-neutral-1100/6 pop-shadow-sm sticky bottom-0 z-50 h-20 min-w-full border-t bg-white pt-1.5 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-700">Need more fields?</span>
              <Link
                href="#"
                className="font-semibold text-purple-600 hover:text-purple-700"
              >
                <span className="relative">
                  Customize Form
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </Link>
            </div>
            <div className="bg-neutral-1100/6 h-4 w-px"></div>

            <Button className="-ml-3 flex items-center gap-2 text-sm text-purple-700">
              <CustomizeViewIcon className="h-4 w-4 text-purple-700" />
              <span>
                <span className="relative">
                  Settings
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </span>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="bg-neutral-1100/3 hover:bg-neutral-1100/6 text-neutral-1100 w-24 py-3 text-sm font-semibold"
            >
              <span className="relative">
                Cancel
                <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>

            <div className="flex items-center gap-0.5">
              <Button className="rounded-sm bg-purple-800 px-6 py-2 text-white hover:bg-purple-500">
                <SaveCheckIcon className="h-4 w-4" />
                <span className="relative">
                  Save Payment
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
