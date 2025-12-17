import {
  CalendarIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { X, Check } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ReceivePaymentModal({ onClose, onSave }) {
  const [formData, setFormData] = useState(() => ({
    paymentId: `PMT-${new Date().getFullYear()}${String(
      Math.floor(Math.random() * 100000),
    ).padStart(5, "0")}`,
    date: new Date(),
    amount: "",
    depositTo: "",
    reference: "",
  }));

  const depositAccounts = [
    "Bank (125425695234)",
    "bKash (01718965124)",
    "Nagad (01812345678)",
    "Rocket (01923456789)",
  ];

  const generateNewPaymentId = () => {
    const newId = `PMT-${new Date().getFullYear()}${String(
      Math.floor(Math.random() * 100000),
    ).padStart(5, "0")}`;
    setFormData({ ...formData, paymentId: newId });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.depositTo) {
      alert("Amount and Deposit To are required!");
      return;
    }
    onSave(formData);
    onClose(); // optional: close modal after save
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="scrollbar-hide border-neutral-1100/6 w-xl overflow-y-auto rounded-lg border-4 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="mb-8 flex items-start justify-between px-6 pt-6">
            <h2 className="text-neutral-1100 text-xl font-semibold">
              Receive Payment
            </h2>
            <Button
              onClick={onClose}
              className="h-6 w-6 rounded-sm border border-red-500 text-red-500 duration-500 hover:bg-red-100 hover:text-red-600"
            >
              <X />
            </Button>
          </div>

          {/* Customer Info */}
          <div className="mb-8 bg-neutral-100 px-6 py-3">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="mb-2 text-xs font-medium text-neutral-700">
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
                <div className="mb-2 text-xs font-medium text-neutral-700">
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
            <div className="grid grid-cols-2 gap-6">
              {/* Payment ID */}
              <div className="px-6">
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Payment ID
                </Label>
                <div className="relative">
                  <Input
                    type="text"
                    value={formData.paymentId}
                    readOnly
                    className="text-neutral-1100 border-neutral-1100/31 h-8 w-full rounded-sm border bg-white px-4 py-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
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

              {/* Date */}
              <div className="px-6">
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      <Button className="border-neutral-1100/31 text-neutral-1100 flex h-8 w-full items-center justify-between rounded-sm border px-4 py-4 text-left text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0">
                        {formData.date
                          ? format(formData.date, "PPP")
                          : "Select date"}
                        <div className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                          <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                        </div>
                      </Button>
                    </div>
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

            {/* Amount */}
            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Amount Received
              </Label>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="border-neutral-1100/31 h-8 w-full rounded-sm border px-4 py-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
                placeholder="0"
                required
              />
            </div>

            {/* Deposit To */}
            <div className="px-6">
              <Label className="mb-3 block text-lg font-semibold text-gray-900">
                Deposit To
              </Label>
              <div className="w-full">
                <Select
                  value={formData.depositTo || ""}
                  onValueChange={(value) =>
                    setFormData({ ...formData, depositTo: value })
                  }
                >
                  <SelectTrigger className="border-neutral-1100/31 h-8 w-full rounded-sm border bg-white px-4 py-4 text-left text-sm focus:border-indigo-500 focus:ring-0">
                    <SelectValue placeholder="Select deposit account" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60 overflow-auto border-none bg-white">
                    {depositAccounts.map((account) => (
                      <SelectItem
                        key={account}
                        value={account}
                        className="flex items-center justify-between"
                      >
                        <span>{account}</span>
                        {formData.depositTo === account && (
                          <Check className="h-5 w-5 text-indigo-600" />
                        )}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Reference */}
            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Reference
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

            {/* Actions (moved inside form) */}
            <div className="border-neutral-1100/6 mt-6 border-t bg-neutral-100">
              <div className="mb-0 flex h-20 justify-end gap-2 px-6 pt-5">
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
                  className="flex w-24 items-center gap-1 rounded-sm bg-purple-800 py-3 text-sm font-semibold text-white"
                >
                  <SaveCheckIcon className="h-4 w-4" />
                  <span className="relative">
                    Save
                    <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                  </span>
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
