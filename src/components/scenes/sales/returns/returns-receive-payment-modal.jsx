import {
  CalendarIcon,
  CustomizeViewIcon,
  InfoCircleIcon,
  InfoSmallIcon,
  SaveCheckIcon,
  ValidIcon,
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
import { ChevronRight, Info, Plus, X } from "lucide-react";
import React, { useState } from "react";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const ReturnsReceivePaymentModal = ({ onClose }) => {
  const [formData, setFormData] = useState(() => ({
    paymentId: `PMT-${new Date().getFullYear()}${String(
      Math.floor(Math.random() * 100000),
    ).padStart(5, "0")}`,
    date: new Date(),
    amount: "",
    depositTo: "",
    reference: "",
  }));
  const [creditAmounts, setCreditAmounts] = useState({
    invoice1: 1000,
    invoice2: 0,
  });
  const totalCreditsApplied = creditAmounts.invoice1 + creditAmounts.invoice2;
  const currentInvoiceDue = 1500 - totalCreditsApplied;
  const creditRemains = 1000 - totalCreditsApplied;

  const [date, setDate] = React.useState(new Date(2025, 10, 17));
  const [isChecked, setIsChecked] = useState(false);

  const handleChange = (event) => {
    setIsChecked(event.target.checked);
    console.log("Checkbox state:", event.target.checked);
  };

  const generateNewPaymentId = () => {
    const newId = `PMT-${new Date().getFullYear()}${String(
      Math.floor(Math.random() * 100000),
    ).padStart(5, "0")}`;
    setFormData({ ...formData, paymentId: newId });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.depositTo) {
      return;
    }
    onSave(formData);
    onClose();
  };
  const handleClearAppliedAmount = () => {
    setCreditAmounts({
      invoice1: 0,
      invoice2: 0,
    });
  };
  const handleCreditAmountChange = (invoiceId, value) => {
    setCreditAmounts((prev) => ({
      ...prev,
      [invoiceId]: parseFloat(value) || 0,
    }));
  };
  const [isEnabled, setIsEnabled] = React.useState(false);
  const [isEnabledd, setIsEnabledd] = React.useState(true);
  const [rows, setRows] = React.useState([{ id: 1, details: "", amount: "" }]);

  const addRow = () => {
    setRows((prev) => [...prev, { id: Date.now(), details: "", amount: "" }]);
  };

  const removeRow = (id) => {
    if (rows.length > 1) {
      setRows((prev) => prev.filter((row) => row.id !== id));
    }
  };

  const updateRow = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };
  return (
    <div className="scrollbar-hide h-screen overflow-y-auto rounded-l-xl">
      <div
        className="border-neutral-1100/6 w-318.5 overflow-y-auto rounded-lg border-4 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between px-6 py-7.5">
            <h2 className="text-neutral-1100 text-xl font-semibold">
              Receive Payment
            </h2>
          </div>

          {/* Customer Info */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-1 text-xs font-medium text-neutral-700">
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
                <div className="mb-1 text-xs font-medium text-neutral-700">
                  Invoice :
                </div>
                <div className="text-neutral-1100 text-sm font-medium">
                  INV55112233...54
                </div>
              </div>
            </div>
          </div>

          {/* Form + Actions */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4 px-6 pt-6">
              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Return ID
                  <span className="text-red-800"> *</span>
                </Label>
                <div className="relative">
                  <Input
                    type="text"
                    value={formData.paymentId}
                    readOnly
                    className="text-neutral-1100 border-neutral-1100/31 h-8 w-full max-w-150.5 rounded-sm border bg-white px-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
                  />
                  <Button
                    type="button"
                    onClick={generateNewPaymentId}
                    className="absolute top-1/2 right-1 h-6.5 w-6.5 -translate-y-1/2 rounded-xs bg-neutral-100"
                  >
                    <CustomizeViewIcon className="text-neutral-1100 h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Return Request Date
                  <span className="text-red-800"> *</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full max-w-72.5 items-center justify-between rounded-sm px-3 pr-9 text-left text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
                    >
                      <span className="truncate">
                        {formData.date
                          ? format(formData.date, "PPP")
                          : "Select date"}
                      </span>

                      <span className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                        <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                      </span>
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-fit border-none bg-white p-0">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(d) =>
                        d && setFormData({ ...formData, date: d })
                      }
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Reason
                <span className="text-red-800"> *</span>
              </Label>
              <Textarea
                value={formData.reference}
                onChange={(e) =>
                  setFormData({ ...formData, reference: e.target.value })
                }
                className="border-neutral-1100/31 h-16 w-full rounded-sm border px-4 py-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
                rows={4}
              />
            </div>

            <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>

            <div className="mb-6 px-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-neutral-1100 text-lg font-semibold">
                    Items
                  </h2>
                  <span className="text-xs text-neutral-700">
                    List contains only sold items
                  </span>
                </div>
                <div className="flex items-center">
                  <Button
                    onClick={handleClearAppliedAmount}
                    className="hover:text-purple-1000 group flex items-center gap-1 text-sm font-medium text-purple-700 duration-500"
                  >
                    <X className="h-4 w-4" />
                    <span className="relative">
                      Clear Applied Amount
                      <span className="group-hover:bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                    </span>
                  </Button>
                </div>
              </div>

              {/* Invoice Table */}
              <div className="w-full overflow-hidden rounded-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-neutral-1100/3">
                      <th className="text-neutral-1100 px-3 py-3 text-left text-sm font-medium">
                        Item Details
                      </th>
                      <th className="text-neutral-1100 px-3 py-3 text-right text-sm font-medium">
                        Sold Quantity
                      </th>
                      <th className="text-neutral-1100 px-3 py-3 text-right text-sm font-medium">
                        Sold Rate
                      </th>
                      <th className="text-neutral-1100 px-3 py-3 text-right text-sm font-medium">
                        Quantity Returning
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="group">
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-1100 text-sm leading-tight font-medium">
                            Premium Fine cotton panjabi, Color: Black, Size: M
                          </span>
                          <span className="text-xs font-normal text-neutral-700">
                            SKU : 2155422365597
                          </span>
                        </div>
                      </td>
                      <td className="text-neutral-1100 px-3 py-3 text-right align-top text-sm font-medium">
                        1
                      </td>
                      <td className="text-neutral-1100 px-3 py-3 text-right align-top text-sm font-medium">
                        500
                      </td>
                      <td className="px-3 py-3 text-right align-top">
                        <div className="flex justify-end">
                          <Input
                            type="number"
                            defaultValue="1000"
                            className="border-neutral-1100/31 h-8 w-32 rounded-sm text-left text-sm focus-visible:ring-0"
                          />
                        </div>
                      </td>
                    </tr>
                    <tr className="group">
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-neutral-1100 text-sm leading-tight font-medium">
                            Premium Fine cotton panjabi, Color: Black, Size: M
                          </span>
                          <span className="text-xs font-normal text-neutral-700">
                            SKU : 2155422365597
                          </span>
                        </div>
                      </td>
                      <td className="text-neutral-1100 px-3 py-3 text-right align-top text-sm font-medium">
                        1
                      </td>
                      <td className="text-neutral-1100 px-3 py-3 text-right align-top text-sm font-medium">
                        500
                      </td>
                      <td className="px-3 py-3 text-right align-top">
                        <div className="flex justify-end">
                          <Input
                            type="number"
                            defaultValue="1000"
                            className="border-neutral-1100/31 h-8 w-32 rounded-sm text-left text-sm focus-visible:ring-0"
                          />
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary Box */}
              <div className="ml-auto w-155 pt-6">
                <div className="space-y-3 rounded-sm bg-purple-100 px-4 py-6">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-1100 text-sm">
                      Total Item
                    </span>
                    <span className="text-neutral-1100 text-sm">2</span>
                  </div>
                  <div className="my-4 h-px w-full bg-purple-200"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-1100 text-sm">
                      Customer Paid
                    </span>
                    <span className="text-neutral-1100 text-sm">100.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-1100 text-sm">
                      Credit Note Amount
                    </span>
                    <span className="text-neutral-1100 text-sm">100.00</span>
                  </div>
                </div>
              </div>
              <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>
              <div className="space-y-2 pb-20">
                <div className="w-full space-y-3">
                  {/* Header Toggle */}
                  <div className="flex flex-col gap-3 rounded-sm bg-neutral-100 px-1 py-1">
                    <div className="flex items-center gap-3 px-4 pt-3.5 pb-1">
                      <Switch
                        variant="primary"
                        checked={isEnabledd}
                        onCheckedChange={setIsEnabledd}
                      />
                      <span className="text-neutral-1100 text-sm font-medium">
                        Return Cost
                      </span>
                    </div>
                    <div className="">
                      {isEnabledd && (
                        <div className="space-y-4 rounded-sm bg-white p-4">
                          <div className="mb-0 space-y-3">
                            {rows.map((row) => (
                              <div
                                key={row.id}
                                className="flex items-center gap-1"
                              >
                                <div className="flex items-center">
                                  <div className="flex flex-col">
                                    <Label className="text-neutral-1100 mb-1 ml-1 text-sm font-medium">
                                      Cost Details
                                    </Label>
                                    <Input
                                      placeholder="e.g. Return charge"
                                      className="border-neutral-1100/31 text-neutral-1100 h-8 w-96 rounded-r-none border-r-0 placeholder:text-neutral-500 focus-visible:ring-0"
                                    />
                                  </div>
                                  <div className="flex flex-col">
                                    <Label className="text-neutral-1100 mb-1 ml-1 text-sm font-medium">
                                      Amount
                                      <span className="-ml-1 text-red-800">
                                        *
                                      </span>
                                    </Label>
                                    <Input
                                      defaultValue={row.amount}
                                      className="text-neutral-1100 border-neutral-1100/31 h-8 w-48 rounded-l-none focus-visible:ring-0"
                                    />
                                  </div>
                                </div>
                                <div className="mt-6.5 flex justify-center">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeRow(row.id)}
                                    className="h-8 w-8 rounded-sm text-red-600 duration-500 hover:bg-red-100"
                                  >
                                    <X className="h-5 w-5" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <Button
                            onClick={addRow}
                            className="flex items-center gap-1 px-0! text-sm font-medium text-purple-700"
                          >
                            <Plus className="h-4 w-4" />
                            <span className="relative">
                              Add More
                              <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                            </span>
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="w-full space-y-3">
                  {/* Header Toggle */}
                  <div className="flex flex-col gap-3 rounded-sm bg-neutral-100 px-1 py-1">
                    <div className="flex items-center gap-3 px-4 pt-3.5 pb-1">
                      <Switch
                        variant="primary"
                        checked={isEnabled}
                        onCheckedChange={setIsEnabled}
                      />
                      <span className="text-neutral-1100 text-sm font-medium">
                        Item Received
                      </span>
                    </div>
                    <div className="">
                      {isEnabled && (
                        <div className="space-y-8 rounded-sm bg-white px-4 py-4">
                          <div className="mb-0 flex items-center gap-6">
                            <div className="space-y-2">
                              <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                                Received From
                              </Label>
                              <Input
                                readOnly
                                defaultValue="Pathao"
                                className="border-neutral-1100/3 text-neutral-1100 bg-neutral-1100/3 h-8 w-96 cursor-default rounded-sm focus-visible:ring-0"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label className="text-neutral-1100 mb-0 text-sm font-medium">
                                Receive Date
                                <span className="text-red-500">*</span>
                              </Label>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button
                                    variant={"outline"}
                                    className={cn(
                                      "border-neutral-1100/31 text-neutral-1100 h-8 w-48 justify-between rounded-sm text-left font-normal focus:ring-0",
                                      !date && "text-muted-foreground",
                                    )}
                                  >
                                    {date ? (
                                      format(date, "dd MMM yyyy")
                                    ) : (
                                      <span>Pick a date</span>
                                    )}
                                    <div className="-mr-3 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                                      <CalendarIcon className="h-4 w-4" />
                                    </div>
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto border-none bg-white p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                  />
                                </PopoverContent>
                              </Popover>
                            </div>
                          </div>
                          <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
                          <div className="flex items-center gap-2">
                            <Checkbox
                              id="damaged"
                              checked={isChecked}
                              onCheckedChange={(checked) =>
                                setIsChecked(checked)
                              }
                              className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded border before:absolute before:top-1/2 before:left-1/2 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10 data-[state=checked]:border-purple-600 data-[state=checked]:bg-purple-600 data-[state=checked]:text-white [&>span]:relative [&>span]:z-10"
                            />
                            <Label
                              htmlFor="damaged"
                              className="flex items-center gap-1.5 text-sm leading-none font-medium text-neutral-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              Item is Damaged
                              <span className="group relative inline-flex items-center">
                                <span className="text-neutral-1100 cursor-pointer">
                                  <ValidIcon />
                                </span>

                                <span className="pointer-events-none absolute bottom-full -left-6 z-50 mb-3 scale-95 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                                  <span className="bg-neutral-1100 before:bg-neutral-1100 relative block w-[420px] rounded-lg px-3 py-3 text-sm leading-relaxed text-white shadow-2xl before:absolute before:-bottom-2 before:left-6 before:h-4 before:w-4 before:rotate-45 before:content-['']">
                                    <p className="mb-2 text-sm font-medium text-white">
                                      Mark as Damaged
                                    </p>

                                    <p className="text-sm font-normal text-neutral-300">
                                      Make sure to check if the product can’t be
                                      sold again. The system won’t add it back
                                      to your inventory.
                                    </p>
                                  </span>
                                </span>
                              </span>
                            </Label>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions (moved inside form) */}
            <div className="border-neutral-1100/6 fixed bottom-0 w-full rounded-bl-xl border-t bg-neutral-100">
              <div className="flex h-20 justify-end gap-2 px-6 py-6">
                <Button
                  type="button"
                  onClick={onClose}
                  className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
                >
                  <span className="relative">
                    Cancel
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button
                  type="submit"
                  className="flex items-center gap-1 rounded-sm bg-purple-800 px-3 py-2 text-sm font-semibold text-white"
                >
                  <SaveCheckIcon className="h-4 w-4" />
                  <span className="relative">
                    Save Return
                    <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                  </span>
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-11 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default ReturnsReceivePaymentModal;
