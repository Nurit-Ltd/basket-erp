"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRightSmallIcon, CrossIcon } from "@/components/shared/svg";

const defaultStatusConfigs = {
  customers: {
    title: "Change Customer's Status in Bulk",
    statuses: [
      {
        key: "active",
        label: "Active",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [
          { value: "deactivate", label: "Deactivate" },
          { value: "block", label: "Block" },
        ],
      },
      {
        key: "inactive",
        label: "Inactive",
        bgColor: "bg-neutral-1100/6",
        textColor: "text-neutral-700",
        dotColor: "bg-neutral-500",
        options: [
          { value: "activate", label: "Activate" },
          { value: "block", label: "Block" },
        ],
      },
      {
        key: "blocked",
        label: "Blocked",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [
          { value: "activate", label: "Activate" },
          { value: "deactivate", label: "Deactivate" },
        ],
      },
    ],
  },
  quotations: {
    title: "Change Quotation Status in Bulk",
    statuses: [
      {
        key: "pending",
        label: "Pending",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        dotColor: "bg-yellow-600",
        options: [
          { value: "accepted", label: "Mark as Accepted" },
          { value: "declined", label: "Mark as Declined" },
        ],
      },
      {
        key: "accepted",
        label: "Accepted",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [
          { value: "invoiced", label: "Convert to Invoice" },
          { value: "declined", label: "Mark as Declined" },
        ],
      },
      {
        key: "declined",
        label: "Declined",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [
          { value: "pending", label: "Mark as Pending" },
          { value: "accepted", label: "Mark as Accepted" },
        ],
      },
    ],
  },
  invoices: {
    title: "Change Invoice Status in Bulk",
    statuses: [
      {
        key: "due",
        label: "Due",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        dotColor: "bg-yellow-600",
        options: [
          { value: "paid", label: "Mark as Paid" },
          { value: "overdue", label: "Mark as Overdue" },
        ],
      },
      {
        key: "overdue",
        label: "Overdue",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [
          { value: "paid", label: "Mark as Paid" },
          { value: "due", label: "Mark as Due" },
        ],
      },
      {
        key: "paid",
        label: "Paid",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [
          { value: "due", label: "Mark as Due" },
          { value: "refunded", label: "Mark as Refunded" },
        ],
      },
    ],
  },
  orders: {
    title: "Change Order Status in Bulk",
    statuses: [
      {
        key: "pending",
        label: "Pending",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        dotColor: "bg-yellow-600",
        options: [
          { value: "processing", label: "Mark as Processing" },
          { value: "cancelled", label: "Mark as Cancelled" },
        ],
      },
      {
        key: "processing",
        label: "Processing",
        bgColor: "bg-blue-100",
        textColor: "text-blue-800",
        dotColor: "bg-blue-600",
        options: [
          { value: "completed", label: "Mark as Completed" },
          { value: "cancelled", label: "Mark as Cancelled" },
        ],
      },
      {
        key: "completed",
        label: "Completed",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [{ value: "refunded", label: "Mark as Refunded" }],
      },
    ],
  },
  payments: {
    title: "Change Payment Status in Bulk",
    statuses: [
      {
        key: "pending",
        label: "Pending",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        dotColor: "bg-yellow-600",
        options: [
          { value: "completed", label: "Mark as Completed" },
          { value: "failed", label: "Mark as Failed" },
        ],
      },
      {
        key: "completed",
        label: "Completed",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [{ value: "refunded", label: "Mark as Refunded" }],
      },
      {
        key: "failed",
        label: "Failed",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [{ value: "pending", label: "Retry Payment" }],
      },
    ],
  },
  returns: {
    title: "Change Return Status in Bulk",
    statuses: [
      {
        key: "notReceived",
        label: "Not Received",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
        dotColor: "bg-yellow-600",
        options: [
          { value: "received", label: "Mark as Received" },
          { value: "rejected", label: "Mark as Rejected" },
        ],
      },
      {
        key: "received",
        label: "Received",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [{ value: "processed", label: "Mark as Processed" }],
      },
      {
        key: "rejected",
        label: "Rejected",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [{ value: "notReceived", label: "Reopen Return" }],
      },
    ],
  },
  creditNotes: {
    title: "Change Credit Note Status in Bulk",
    statuses: [
      {
        key: "open",
        label: "Open",
        bgColor: "bg-blue-100",
        textColor: "text-blue-800",
        dotColor: "bg-blue-600",
        options: [
          { value: "applied", label: "Mark as Applied" },
          { value: "void", label: "Mark as Void" },
        ],
      },
      {
        key: "applied",
        label: "Applied",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
        dotColor: "bg-green-600",
        options: [{ value: "void", label: "Mark as Void" }],
      },
      {
        key: "void",
        label: "Void",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
        dotColor: "bg-red-600",
        options: [{ value: "open", label: "Reopen" }],
      },
    ],
  },
};

const ChangeStatusModal = ({
  onClose,
  variant = "customers",
  title,
  statuses,
}) => {
  const config = statuses ? { title, statuses } : defaultStatusConfigs[variant];
  const [statusValues, setStatusValues] = useState(
    config.statuses.reduce((acc, status) => {
      acc[status.key] = status.options[0]?.value || "";
      return acc;
    }, {}),
  );

  const handleStatusChange = (key, value) => {
    setStatusValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="border-neutral-1100/6 w-full rounded-lg border-4 bg-white md:w-208">
      {/* Header */}
      <div className="flex items-center justify-between p-8 pb-6">
        <h1 className="text-neutral-1100 text-2xl font-semibold">
          {config.title}
        </h1>

        <Button
          onClick={onClose}
          className="h-6 w-6 rounded-sm border border-red-400 text-red-500 transition-colors hover:bg-red-50"
        >
          <CrossIcon className="size-5" />
        </Button>
      </div>

      {/* Status Rows */}
      <div className="space-y-0.5 px-8 pb-8">
        {config.statuses.map((status) => (
          <div key={status.key} className="rounded-sm bg-neutral-100 px-2 py-2">
            <div className="flex items-center gap-6">
              <div className="w-24">
                <div
                  className={`flex h-5.5 w-fit items-center gap-1 rounded-md px-2 ${status.bgColor} ${status.textColor}`}
                >
                  <div
                    className={`h-1.5 w-1.5 rounded-full ${status.dotColor}`}
                  />
                  <span className="text-sm">{status.label}</span>
                </div>
              </div>

              <ArrowRightSmallIcon className="size-5 text-neutral-500" />

              <Select
                value={statusValues[status.key]}
                onValueChange={(value) => handleStatusChange(status.key, value)}
              >
                <SelectTrigger variant="primary" className="h-8! w-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent variant="primary">
                  {status.options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ))}
      </div>

      <div className="border-neutral-1100/6 bg-neutral-1100/6 flex items-center justify-end gap-4 border-t px-8 py-4">
        <Button
          variant="ghost"
          onClick={onClose}
          className="text-neutral-1100 hover:bg-neutral-1100/6 bg-neutral-1100/3 w-24 px-3 py-2 text-sm font-semibold"
        >
          <span className="relative">
            Cancel
            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
          </span>
        </Button>

        <Button
          onClick={onClose}
          className="h-8 rounded-sm bg-purple-800 px-6 text-white hover:bg-purple-400"
        >
          <span className="relative">
            Update
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>
    </div>
  );
};

export default ChangeStatusModal;
