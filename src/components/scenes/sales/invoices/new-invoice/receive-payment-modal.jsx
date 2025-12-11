import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X, Settings, Calendar, ChevronDown, Check } from "lucide-react";
import { useState } from "react";

export default function ReceivePaymentModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    paymentId: `PMT-${new Date().getFullYear()}${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}`,
    date: new Date().toISOString().split("T")[0],
    amount: "",
    depositTo: "",
    reference: "",
  });

  const [showDropdown, setShowDropdown] = useState(false);

  const depositAccounts = [
    "Bank (125425695234)",
    "bKash (01718965124)",
    "Nagad (01812345678)",
    "Rocket (01923456789)",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.depositTo) {
      onSave(formData);
    }
  };

  const generateNewPaymentId = () => {
    const newId = `PMT-${new Date().getFullYear()}${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}`;
    setFormData({ ...formData, paymentId: newId });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          {/* Header */}
          <div className="mb-8 flex items-start justify-between">
            <h2 className="text-4xl font-bold text-gray-900">
              Receive Payment
            </h2>
            <Button
              onClick={onClose}
              className="rounded-lg border-2 border-red-500 p-2 text-red-500 hover:text-red-600"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          {/* Customer & Invoice Info */}
          <div className="mb-8 rounded-lg bg-gray-50 p-6 shadow-inner">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="mb-2 text-gray-600">Customer :</div>
                <div className="mb-1 text-xl font-semibold text-gray-900">
                  Ahsan Habib
                </div>
                <div className="text-gray-600">CST5566221145</div>
              </div>
              <div>
                <div className="mb-2 text-gray-600">Invoice :</div>
                <div className="text-xl font-semibold text-gray-900">
                  INV55112233...54
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="mb-3 block text-lg font-semibold text-gray-900">
                  Payment ID
                </Label>
                <div className="relative">
                  <Input
                    type="text"
                    value={formData.paymentId}
                    readOnly
                    className="w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-4 text-lg focus:border-indigo-500 focus:outline-none"
                  />
                  <Button
                    type="button"
                    onClick={generateNewPaymentId}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    <Settings className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div>
                <Label className="mb-3 block text-lg font-semibold text-gray-900">
                  Date
                </Label>
                <div className="relative">
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-4 text-lg focus:border-indigo-500 focus:outline-none"
                  />
                  <Calendar className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <Label className="mb-3 block text-lg font-semibold text-gray-900">
                Amount Received
              </Label>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="w-full rounded-lg border-2 border-gray-300 px-4 py-4 text-lg focus:border-indigo-500 focus:outline-none"
                placeholder="0"
                required
              />
            </div>

            <div>
              <Label className="mb-3 block text-lg font-semibold text-gray-900">
                Deposit To
              </Label>
              <div className="relative">
                <Button
                  type="button"
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex w-full items-center justify-between rounded-lg border-2 border-gray-300 bg-white px-4 py-4 text-left text-lg focus:border-indigo-500 focus:outline-none"
                >
                  <span
                    className={
                      formData.depositTo ? "text-gray-900" : "text-gray-400"
                    }
                  >
                    {formData.depositTo || "Select deposit account"}
                  </span>
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                </Button>

                {showDropdown && (
                  <div className="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-lg border-2 border-gray-300 bg-white shadow-lg">
                    {depositAccounts.map((account) => (
                      <Button
                        key={account}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, depositTo: account });
                          setShowDropdown(false);
                        }}
                        className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-gray-50"
                      >
                        <span className="text-lg">{account}</span>
                        {formData.depositTo === account && (
                          <Check className="h-5 w-5 text-indigo-600" />
                        )}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label className="mb-3 block text-lg font-semibold text-gray-900">
                Reference
              </Label>
              <Textarea
                value={formData.reference}
                onChange={(e) =>
                  setFormData({ ...formData, reference: e.target.value })
                }
                className="w-full resize-none rounded-lg border-2 border-gray-300 px-4 py-4 text-lg focus:border-indigo-500 focus:outline-none"
                rows={4}
                placeholder="Enter reference notes..."
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-6">
              <Button
                type="button"
                onClick={onClose}
                className="px-8 py-3 text-lg font-semibold text-gray-700 hover:text-gray-900"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                <Check className="h-5 w-5" />
                Save
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
