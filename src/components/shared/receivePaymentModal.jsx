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

    // Mark all fields as touched ONLY on submit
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

  return (
    <div className="border-neutral-1100/6 flex h-full max-h-[90vh] flex-col rounded-lg border-4 bg-white">
      {/* Header */}
      <div className="flex shrink-0 items-start justify-between bg-white px-6 py-6.5">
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

      {/* Scrollable Content */}
      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {/* Customer Info */}
        <div className="bg-neutral-100 px-6 py-3">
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

        {/* Form Fields */}
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Payment ID */}
            <div className="space-y-1">
              <Label className="text-neutral-1100 block text-sm font-medium">
                Payment ID
              </Label>
              <div className="relative">
                <Input
                  variant="primary"
                  type="text"
                  value={formData.paymentId}
                  readOnly
                  className="max-w-64 px-3"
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
            <div className="space-y-1">
              <Label className="text-neutral-1100 block text-sm font-medium">
                Date
              </Label>
              <Popover>
                <PopoverTrigger variant="primary">
                  <span className="truncate">
                    {formData.date
                      ? format(formData.date, "PPP")
                      : "Select date"}
                  </span>
                  <div className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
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
                    selected={formData.date}
                    onSelect={(d) => d && setFormData({ ...formData, date: d })}
                    variant="primary"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-1">
            <Label className="text-neutral-1100 block text-sm font-medium">
              Amount Received
            </Label>
            <Input
              type="number"
              variant="primary"
              value={formData.amount}
              onChange={(e) => {
                setFormData({ ...formData, amount: e.target.value });
                if (e.target.value)
                  setErrors((prev) => ({ ...prev, amount: false }));
              }}
              className={`w-full px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                errors.amount && touched.amount ? "border-red-500" : ""
              }`}
              placeholder="0"
            />
            {errors.amount && touched.amount && (
              <p className="text-xs text-red-500">
                Please fill out this field.
              </p>
            )}
          </div>

          {/* Deposit To */}
          <div className="space-y-1">
            <Label className="text-neutral-1100 block text-sm font-medium">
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
              >
                <SelectTrigger variant="primary" className="w-full">
                  <SelectValue placeholder="Select deposit account" />
                </SelectTrigger>
                <SelectContent
                  variant="primary"
                  className="text-neutral-1100 max-h-60 overflow-y-auto border-none bg-white"
                >
                  {depositAccounts.map((account) => (
                    <SelectItem
                      key={account}
                      value={account}
                      className="flex items-center justify-between"
                    >
                      {account}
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
          <div className="space-y-1">
            <Label className="text-neutral-1100 block text-sm font-medium">
              Reference
            </Label>
            <Textarea
              variant="primary"
              value={formData.reference}
              onChange={(e) =>
                setFormData({ ...formData, reference: e.target.value })
              }
              className="h-16 w-full px-3"
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <form onSubmit={handleSubmit}>
        <div className="border-neutral-1100/6 shrink-0 border-t bg-neutral-100">
          <div className="flex h-20 justify-end gap-2 px-6 py-6">
            <Button
              variant="secondaryCustom"
              type="button"
              onClick={onClose}
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              icon={<SaveCheckIcon className="size-4" />}
              iconPosition="left"
              type="submit"
              className="px-6"
            >
              Save
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
