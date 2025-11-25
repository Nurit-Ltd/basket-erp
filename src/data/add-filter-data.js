export const invoiceStatuses = [
  { id: "draft", label: "Draft", color: "bg-blue-500" },
  { id: "sent", label: "Sent", color: "bg-green-500" },
  { id: "viewed", label: "Viewed", color: "bg-yellow-500" },
  { id: "cancelled", label: "Cancelled", color: "bg-red-500" },
  { id: "credit-note", label: "Credit Note Issued", color: "bg-pink-500" },
];

export const paymentStatuses = [
  { id: "unpaid", label: "Unpaid", color: "bg-blue-500" },
  { id: "partially Paid", label: "Partially Paid", color: "bg-yellow-500" },
  { id: "paid", label: "Paid", color: "bg-green-500" },
  { id: "overdue", label: "Overdue", color: "bg-red-500" },
  { id: "refunded", label: "Refunded", color: "bg-magenta-500" },
  { id: "bad Debt", label: "Bad Debt", color: "bg-neutral-500" },
];

export const customerTypes = [
  { id: "retail", label: "Retail" },
  { id: "wholesale", label: "Wholesale" },
  { id: "corporate", label: "Corporate" },
  { id: "government", label: "Government" },
  { id: "internal", label: "Internal" },
];

export const customers = [
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (202) 555-0147",
    avatar: "/invoices/add-filter/sarah.svg",
  },
  {
    id: "michael-lee",
    name: "Michael Lee",
    email: "michael.lee@example.com",
    phone: "+44 7700 900482",
    avatar: "/invoices/add-filter/michael.svg",
  },
  {
    id: "priya-das",
    name: "Priya Das",
    email: "priya.das@example.com",
    phone: "+91 98765 43210",
    avatar: "/invoices/add-filter/priya.svg",
  },
  {
    id: "james-smith",
    name: "James Smith",
    email: "james.smith@example.com",
    phone: "+61 412 345 678",
    avatar: "/invoices/add-filter/james.svg",
  },
  {
    id: "ayesha-rahman",
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    phone: "+880 1712 345678",
    avatar: "/invoices/add-filter/ayesha.svg",
  },
];
export const invoiceType = [
  { id: "one-time", label: "One Time" },
  { id: "recurring", label: "Recurring" },
 
  
];
export const SaveFilterType = [
  { id: "custom-view", label: "Custom View" },
  { id: "sales-report-view", label: "Sales Report View" },
 
  
];

export const basicCategories = [
  { id: "invoice-status", label: "Invoice Status" },
  { id: "payment-status", label: "Payment Status" },
  { id: "customer", label: "Customer" },
  { id: "date-range", label: "Date Range" },
  { id: "invoice-number", label: "Invoice Number" },
  { id: "invoice-type", label: "Invoice Type" },
  { id: "saved-filters", label: "Saved Filters" },
];

export const financialCategories = [
  { id: "amount-range", label: "Amount Range" },
  { id: "tax-applied", label: "Tax Applied" },
  { id: "discount-type", label: "Discount Type" },
  { id: "balance-due", label: "Balance Due" },
  { id: "payment-mode", label: "Payment Mode" },
];

export const taxApplied = [
  { id: "all-taxable", label: "All Taxable" },
  { id: "all-non-taxable", label: "All Non-Taxable" },
  { id: "vat-15%", label: "VAT 15%" },
  { id: "gst-10%", label: "GST 10%" },
 
  
];
export const balanceDue = [
  { id: "fully-due", label: "Fully Due" },
  { id: "partially-due", label: "Partially Due" },
  { id: "zero-balance", label: "Zero Balance" },
];
export const paymentMode = [
  { id: "cash", label: "Cash" },
  { id: "bank-transfer", label: "Bank Transfer" },
  { id: "credit-card", label: "Credit Card" },
  { id: "mobile-payment", label: "Mobile Payment" },
  { id: "cheque", label: "Cheque" },
  { id: "wallet", label: "Wallet" },
];


export const operationalCategories = [
  { id: "created-by", label: "Created By" },
  { id: "sales-person", label: "Sales Person" },
 
];
export const salesPerson = [
   {
    id: "ayesha-rahman",
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    phone: "+880 1712 345678",
    avatar: "/invoices/add-filter/ayesha.svg",
  },
   {
    id: "james-smith",
    name: "James Smith",
    email: "james.smith@example.com",
    phone: "+61 412 345 678",
    avatar: "/invoices/add-filter/james.svg",
  },
    {
    id: "michael-lee",
    name: "Michael Lee",
    email: "michael.lee@example.com",
    phone: "+44 7700 900482",
    avatar: "/invoices/add-filter/michael.svg",
  },
   {
    id: "priya-das",
    name: "Priya Das",
    email: "priya.das@example.com",
    phone: "+91 98765 43210",
    avatar: "/invoices/add-filter/priya.svg",
  },
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (202) 555-0147",
    avatar: "/invoices/add-filter/sarah.svg",
  },
];
export const createBy = [
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (202) 555-0147",
    avatar: "/invoices/add-filter/sarah.svg",
  },
  {
    id: "priya-das",
    name: "Priya Das",
    email: "priya.das@example.com",
    phone: "+91 98765 43210",
    avatar: "/invoices/add-filter/priya.svg",
  },
  {
    id: "james-smith",
    name: "James Smith",
    email: "james.smith@example.com",
    phone: "+61 412 345 678",
    avatar: "/invoices/add-filter/james.svg",
  },
  {
    id: "michael-lee",
    name: "Michael Lee",
    email: "michael.lee@example.com",
    phone: "+44 7700 900482",
    avatar: "/invoices/add-filter/michael.svg",
  },
    {
    id: "ayesha-rahman",
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    phone: "+880 1712 345678",
    avatar: "/invoices/add-filter/ayesha.svg",
  },
 
];