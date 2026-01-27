"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ChevronDown, ChevronRight, X } from "lucide-react";

import {
  CalendarIcon,
  CustomizeViewIcon,
  MailIcon,
  PrintIcon,
  SmsIcon,
} from "@/components/shared/svg";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup } from "@/components/ui/radio-group";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { InitialItems } from "@/data/invoice-form-data";
import { unpaidInvoiceData } from "@/data/unpaid-invoice-data";
const ReceivePaymentModal = ({ onClose }) => {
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
  const [amountReceived, setAmountReceived] = useState(0);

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
    const enteredAmount = parseFloat(value) || 0;

    // Ensure payment amount doesn't exceed the invoice's due amount
    newInvoices[index].paymentAmount = Math.min(
      enteredAmount,
      newInvoices[index].dueAmount,
    );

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

    // Calculate already distributed amount (excluding current invoice)
    const alreadyDistributed = newInvoices.reduce(
      (sum, inv, i) => (i !== index ? sum + inv.paymentAmount : sum),
      0,
    );

    // Calculate available amount from received amount
    const availableAmount = amountReceived - alreadyDistributed;

    // Pay the minimum of: available amount or invoice due amount
    newInvoices[index].paymentAmount = Math.min(
      availableAmount,
      newInvoices[index].dueAmount,
    );

    setInvoices(newInvoices);
  };
  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-319 flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white">
      <div className="border-neutral-1100/6 border-b px-6 py-7.5">
        <h1 className="text-neutral-1100 text-xl leading-none font-semibold">
          Receive Payments
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6">
          <div className="font-archivo h-full w-full space-y-4">
            <div className="space-y-4 bg-neutral-100 px-6 py-6">
              <div className="space-y-4 pb-2">
                <div className="flex items-center gap-6">
                  <div className="w-full max-w-95 space-y-1">
                    <Label className="text-neutral-1100 text-sm font-medium">
                      Payment ID
                    </Label>

                    <div className="relative w-full">
                      <Input
                        variant="primary"
                        type="text"
                        value={invoiceNumber}
                        onChange={(e) => setInvoiceNumber(e.target.value)}
                        disabled={!isManual && mode === "auto"}
                        className={`w-full pr-10 pl-3 ${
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
                            variant="secondaryCustom"
                            onClick={() => setOpen(false)}
                            className="px-6"
                          >
                            Cancel
                          </Button>

                          <Button variant="primary" onClick={handleSave}>
                            Save & Apply
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="w-full max-w-61.5 space-y-1">
                    <Label
                      htmlFor="due-date"
                      className="text-neutral-1100 flex items-center gap-1 text-sm font-medium"
                    >
                      Date
                    </Label>
                    <Popover>
                      <PopoverTrigger
                        id="due-date"
                        variant="primary"
                        className="w-full"
                      >
                        <span
                          className={
                            dueDate ? "text-neutral-1100" : "text-neutral-500"
                          }
                        >
                          {dueDate
                            ? format(dueDate, "dd MMM yyyy")
                            : "Select date"}
                        </span>
                        <div className="absolute top-1/2 right-1 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                          <CalendarIcon className="h-4 w-4" />
                        </div>
                      </PopoverTrigger>

                      <PopoverContent className="border-neutral-1100/6 w-auto bg-white p-0">
                        <Calendar
                          variant="primary"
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
                  <div className="w-full max-w-95 space-y-1">
                    <Label
                      htmlFor="amount"
                      className="text-neutral-1100 text-sm font-medium"
                    >
                      Amount Received
                    </Label>
                    <Input
                      variant="primary"
                      id="amount"
                      type="number"
                      value={amountReceived}
                      onChange={(e) =>
                        setAmountReceived(parseFloat(e.target.value) || 0)
                      }
                      placeholder="Enter amount"
                      className="w-full px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                  </div>
                  <div className="w-full max-w-129 space-y-1">
                    <Label
                      htmlFor="deposit"
                      className="text-neutral-1100 text-sm font-medium"
                    >
                      Deposit To
                    </Label>
                    <Select>
                      <SelectTrigger
                        variant="primary"
                        id="deposit"
                        className="border-neutral-1100/31 text-neutral-1100 w-full rounded-sm bg-white"
                      >
                        <SelectValue placeholder="Select deposit account" />
                      </SelectTrigger>
                      <SelectContent variant="primary">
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
                <Button variant="primary">Distribute Amount</Button>
              </div>
            </div>
            {/* Table */}
            <div className="mb-0 space-y-6 px-6 pb-6">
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
                  variant="primaryLink"
                  icon={<X className="size-4" />}
                  iconPosition="left"
                  onClick={handleClearAppliedAmount}
                  className="text-red-700 hover:text-red-800"
                >
                  Clear Applied Amount
                </Button>
              </div>

              <div className="overflow-hidden rounded-sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-neutral-1100/3">
                      <tr>
                        <th className="text-neutral-1100 w-58 px-3 py-3 text-left text-sm font-medium">
                          Date
                        </th>
                        <th className="text-neutral-1100 w-58 px-3 text-left text-sm font-medium">
                          #
                        </th>
                        <th className="text-neutral-1100 w-58 px-3 py-3 text-left text-sm font-medium">
                          Total Amount
                        </th>
                        <th className="text-neutral-1100 w-58 px-3 py-3 text-left text-sm font-medium">
                          Due
                        </th>
                        <th className="text-neutral-1100 w-58 px-3 py-3 text-left text-sm font-medium">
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
                                variant="primary"
                                type="number"
                                value={invoice.paymentAmount}
                                onChange={(e) =>
                                  handlePaymentAmountChange(
                                    index,
                                    e.target.value,
                                  )
                                }
                                className="w-full max-w-47 px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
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

                <div className="flex justify-end py-6">
                  <div className="w-full max-w-153.5 rounded-sm bg-neutral-200 px-4 py-4">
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
            <div className="bg-neutral-1100/6 mx-6 h-px"></div>
            <div className="grid gap-6 px-6 pb-6 md:grid-cols-2">
              <div className="space-y-1">
                <Label
                  htmlFor="reference"
                  className="text-neutral-1100 text-sm font-medium"
                >
                  Reference
                </Label>
                <Textarea
                  variant="primary"
                  id="reference"
                  className="h-16 w-full"
                />
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor="internal-note"
                  className="text-neutral-1100 text-sm font-medium"
                >
                  Internal Note (Not Visible to customer)
                </Label>
                <Textarea
                  variant="primary"
                  id="internal-note"
                  className="h-16 w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-neutral-1100/6 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-6">
        <Button
          onClick={onClose}
          variant="secondaryCustom"
          className="w-24 px-6 text-sm font-semibold"
        >
          Cancel
        </Button>
        <DropdownMenu>
          <Button
            variant="primarySplit"
            splitIcon={
              <DropdownMenuTrigger asChild>
                <span className="flex h-full w-full items-center justify-center">
                  <ChevronDown className="size-4" />
                </span>
              </DropdownMenuTrigger>
            }
            onSplitClick={(e) => e.stopPropagation()}
            className="text-sm font-semibold"
          >
            Save Payment
          </Button>
          <DropdownMenuContent
            align="end"
            variant="primary"
            className="space-y-0.5"
          >
            <DropdownMenuItem>Save as Draft</DropdownMenuItem>
            <hr className="border-neutral-1100/6" />
            <DropdownMenuItem className="group">
              <PrintIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save and Print
            </DropdownMenuItem>
            <DropdownMenuItem className="group">
              <MailIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save & Send Mail
            </DropdownMenuItem>
            <DropdownMenuItem className="group">
              <SmsIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save & Send SMS
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-19 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default ReceivePaymentModal;
