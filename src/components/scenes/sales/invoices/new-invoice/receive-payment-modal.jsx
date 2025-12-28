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

  const [errors, setErrors] = useState({
    amount: false,
    depositTo: false,
  });

  const [touched, setTouched] = useState({
    amount: false,
    depositTo: false,
  });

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

    // Mark all fields as touched when submitting
    setTouched({
      amount: true,
      depositTo: true,
    });

    const newErrors = {
      amount: !formData.amount,
      depositTo: !formData.depositTo,
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    onSave(formData);
    onClose();
  };

  const handleDepositFocus = () => {
    if (!formData.amount) {
      setTouched((prev) => ({ ...prev, amount: true }));
    }
  };

  const handleCalendarOpen = () => {
    if (!formData.amount) {
      setTouched((prev) => ({ ...prev, amount: true }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="scrollbar-hide border-neutral-1100/6 w-xl max-w-full overflow-y-auto rounded-lg border-4 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between px-6 py-6.5">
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
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4 px-6">
              {/* Payment ID */}
              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Payment ID
                </Label>
                <div className="relative">
                  <Input
                    type="text"
                    value={formData.paymentId}
                    readOnly
                    className="text-neutral-1100 border-neutral-1100/31 h-8 max-w-64 rounded-sm border bg-white px-4 py-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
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
              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      <Button
                        onClick={handleCalendarOpen}
                        className="border-neutral-1100/31 text-neutral-1100 flex h-8 w-full items-center justify-between rounded-sm border px-4 py-4 text-left text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0"
                      >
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
                onChange={(e) => {
                  setFormData({ ...formData, amount: e.target.value });
                  if (e.target.value)
                    setErrors((prev) => ({ ...prev, amount: false }));
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, amount: true }))}
                className={`border-neutral-1100/31 h-8 w-full rounded-sm border px-4 py-4 text-sm focus:border-indigo-500 focus:outline-none focus-visible:ring-0 ${
                  errors.amount && touched.amount ? "border-red-500" : ""
                }`}
                placeholder="0"
              />
              {errors.amount && touched.amount && (
                <p className="mt-1 text-xs text-red-500">
                  Please fill out this field.
                </p>
              )}
            </div>

            {/* Deposit To */}
            <div className="px-6">
              <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                Deposit To
              </Label>
              <div className="w-full">
                <Select
                  value={formData.depositTo || ""}
                  onValueChange={(value) => {
                    setFormData({ ...formData, depositTo: value });
                    if (value)
                      setErrors((prev) => ({ ...prev, depositTo: false }));
                  }}
                  onOpenChange={handleDepositFocus}
                >
                  <SelectTrigger className="border-neutral-1100/31 h-8 w-full rounded-sm border bg-white px-4 py-4 text-left text-sm focus:border-indigo-500 focus:ring-0">
                    <SelectValue placeholder="Select deposit account" />
                  </SelectTrigger>
                  <SelectContent className="text-neutral-1100 max-h-60 overflow-auto border-none bg-white">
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
                {errors.depositTo && touched.depositTo && (
                  <p className="mt-1 text-xs text-red-500">
                    Please select a deposit account.
                  </p>
                )}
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

            {/* Actions */}
            <div className="border-neutral-1100/6 border-t bg-neutral-100">
              <div className="flex h-20 justify-end gap-2 px-6 py-6">
                <Button
                  type="button"
                  onClick={onClose}
                  className="bg-neutral-1100/3 text-neutral-1100 px-6 py-2 text-sm font-semibold"
                >
                  <span className="relative">
                    Cancel
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button
                  type="submit"
                  className="flex items-center gap-1 rounded-sm bg-purple-800 px-6! py-2 text-sm font-semibold text-white"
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
