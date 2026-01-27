import { Badge } from "@/components/ui/badge";

// Default styles for customer statuses
const defaultBadgeStyles = (status) => {
  const styles = {
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-neutral-1100/6 text-neutral-700",
    Overdue: "bg-yellow-100 text-yellow-800",
    Blocked: "bg-red-100 text-red-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-900";
};

const defaultDotStyles = (status) => {
  const styles = {
    Active: "bg-green-600",
    Inactive: "bg-neutral-500",
    Overdue: "bg-yellow-400",
    Blocked: "bg-red-600",
  };
  return styles[status] || "bg-neutral-700";
};

// Invoice statuses
const invoiceBadgeStyles = (status) => {
  const styles = {
    Due: "bg-blue-100 text-blue-800",
    Paid: "bg-green-100 text-green-800",
    Draft: "bg-neutral-1100/6 text-neutral-700",
    "Partially Paid": "bg-orange-100 text-orange-800",
    Overdue: "bg-yellow-100 text-yellow-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-700";
};

const invoiceDotStyles = (status) => {
  const styles = {
    Due: "bg-blue-600",
    Paid: "bg-green-600",
    Draft: "bg-neutral-500",
    "Partially Paid": "bg-orange-600",
    Overdue: "bg-yellow-600",
  };
  return styles[status] || "bg-neutral-700";
};

// Order statuses
const orderBadgeStyles = (status) => {
  const styles = {
    Draft: "bg-neutral-1100/3 text-neutral-700",
    Pending: "bg-yellow-300 text-neutral-1100",
    Confirmed: "bg-teal-100 text-teal-800",
    "Partially Paid": "bg-yellow-100 text-yellow-800",
    Shipping: "bg-blue-100 text-blue-800",
    Delivered: "bg-green-100 text-green-800",
    Cancelled: "bg-orange-100 text-orange-800",
    Returned: "bg-red-100 text-red-800",
    Paid: "bg-green-100 text-green-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-700";
};

const orderDotStyles = (status) => {
  const styles = {
    Draft: "bg-neutral-500",
    Pending: "bg-neutral-1100",
    Confirmed: "bg-teal-600",
    "Partially Paid": "bg-yellow-400",
    Shipping: "bg-blue-600",
    Delivered: "bg-green-600",
    Cancelled: "bg-orange-600",
    Returned: "bg-red-600",
    Paid: "bg-green-600",
  };
  return styles[status] || "bg-neutral-700";
};

// Returns statuses
const returnsBadgeStyles = (status) => {
  const styles = {
    "Not Received": "bg-yellow-100 text-yellow-800",
    Received: "bg-green-100 text-green-800",
    Damaged: "bg-neutral-1100/3 text-neutral-700",
    "Credit Issued": "bg-purple-100 text-purple-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-700";
};
const returnsDotStyles = (status) => {
  const styles = {
    "Not Received": "bg-yellow-400",
    Received: "bg-green-600",
    Damaged: "bg-neutral-500",
    "Credit Issued": "bg-purple-600",
  };
  return styles[status] || "bg-neutral-700";
};
// Quotations statuses
const quotationBadgeStyles = (status) => {
  const styles = {
    "Not Received": "bg-yellow-100 text-yellow-800",
    Invoiced: "bg-purple-100 text-purple-800",
    Accepted: "bg-green-100 text-green-800",
    Pending: "bg-blue-100 text-blue-800",
    Expired: "bg-yellow-100 text-yellow-800",
    Declined: "bg-red-100 text-red-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-700";
};
const quotationDotStyles = (status) => {
  const styles = {
    "Not Received": "bg-yellow-400",
    Invoiced: "bg-purple-600",
    Accepted: "bg-green-600",
    Pending: "bg-blue-600",
    Expired: "bg-yellow-400",
    Declined: "bg-red-600",
  };
  return styles[status] || "bg-neutral-700";
};

// Credit notes statuses
const creditNotesBadgeStyles = (status) => {
  const styles = {
    "Partially Claimed": "bg-magenta-100 text-magenta-800",
    "Not Claimed": "bg-yellow-100 text-yellow-800",
    Claimed: "bg-blue-100 text-blue-800",
  };
  return styles[status] || "bg-neutral-1100/3 text-neutral-700";
};

const creditNotesDotStyles = (status) => {
  const styles = {
    "Partially Claimed": "bg-magenta-600",
    "Not Claimed": "bg-yellow-400",
    Claimed: "bg-blue-600",
  };
  return styles[status] || "bg-neutral-700";
};

// Style presets
const stylePresets = {
  default: { badge: defaultBadgeStyles, dot: defaultDotStyles },
  invoice: { badge: invoiceBadgeStyles, dot: invoiceDotStyles },
  order: { badge: orderBadgeStyles, dot: orderDotStyles },
  returns: { badge: returnsBadgeStyles, dot: returnsDotStyles },
  quotations: { badge: quotationBadgeStyles, dot: quotationDotStyles },
  creditNotes: { badge: creditNotesBadgeStyles, dot: creditNotesDotStyles },
};

const StatusBadge = ({
  status,
  className = "",
  showDot = true,
  variant = "default",
}) => {
  const { badge: badgeStyleFn, dot: dotStyleFn } =
    stylePresets[variant] || stylePresets.default;

  return (
    <Badge
      className={`flex w-fit items-center gap-1 rounded-sm border-0 px-2 py-1 text-sm leading-none shadow-none ${badgeStyleFn(status)} ${className}`}
    >
      {showDot && (
        <span className={`h-1.5 w-1.5 rounded-sm ${dotStyleFn(status)}`} />
      )}
      {status}
    </Badge>
  );
};

export {
  defaultBadgeStyles as statusBadgeStyles,
  defaultDotStyles as statusDotStyles,
  invoiceBadgeStyles,
  quotationBadgeStyles,
  quotationDotStyles,
  invoiceDotStyles,
  orderBadgeStyles,
  orderDotStyles,
  returnsBadgeStyles,
  returnsDotStyles,
  creditNotesBadgeStyles,
  creditNotesDotStyles,
};
export default StatusBadge;
