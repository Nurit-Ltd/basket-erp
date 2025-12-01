export const initialAvailableColumns = [
  { id: "order-number", label: "Order Number", enabled: false },
  { id: "adjustments", label: "Adjustments", enabled: false },
  { id: "billing-address", label: "Billing Address", enabled: false },
  { id: "company-name", label: "Company Name", enabled: false },
  { id: "country", label: "Country", enabled: false },
  { id: "created-by", label: "Created By", enabled: false },
];

export const initialSelectedColumns = [
  { id: "invoice-id", label: "Invoice ID", enabled: false, locked: true },
  { id: "customer", label: "Customer", enabled: true },
  { id: "date-issued", label: "Date Issued", enabled: false, locked: true },
  { id: "due-date", label: "Due Date", enabled: true },
  { id: "status", label: "Status", enabled: false, locked: true },
  { id: "payment-mode", label: "Payment Mode", enabled: true },
];

export const initialSelectedUsers = [
  { id: "1", name: "Me", avatar: "👤" },
  { id: "2", name: "Martin Torff", avatar: "👤" },
  { id: "3", name: "Roger Passaquindici Arcand", avatar: "👤" },
];

export const allUsersList = [
  { id: 1, name: "Martin Troff", avatar: "👤" },
  { id: 2, name: "John Doe", avatar: "👤" },
  { id: 3, name: "Amina Rahman", avatar: "👤" },
];
