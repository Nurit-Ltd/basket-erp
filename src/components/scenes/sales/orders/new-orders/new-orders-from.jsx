"use client";

import { useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { X, Plus, ChevronDown, ChevronsUpDown, Check } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AdjustmentInfoIcon,
  CalendarIcon,
  CreateNewPlusIcon,
  CustomerPlusIcon,
  CustomIcon,
  CustomizeViewIcon,
  MailIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  PrintIcon,
  ScanIcon,
  SearchIcon,
  SidebarChevronDown,
  SmsIcon,
  UploadCircleIcon,
  UploadCircleIconHover,
  ValidIcon,
} from "@/components/shared/svg";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup } from "@/components/ui/radio-group";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "@/components/ui/breadcrumb";

import { Card } from "@/components/ui/card";
import {
  InitialItems,
  ContactPersons,
  CustomerList,
} from "@/data/invoice-form-data";
import Link from "next/link";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import OrdersPaymentList from "./orders-payment-list";
import OrdersPaymentModal from "./orders-payment-modal";
import { initialPayments } from "@/data/initial-payments-data";

export default function NewOrdersForm() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "0",

      discount: "%",
    },
  ]);

  const customerList = CustomerList;
  const [summaryDiscount, setSummaryDiscount] = useState("0.00");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("0.00");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("0.00");
  const [totalAmount, setTotalAmount] = useState("0.00");
  const [totalQuantity, setTotalQuantity] = useState("0.00");
  const [customers, setCustomers] = useState(["Customer 1", "Customer 2"]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [payments, setPayments] = useState(initialPayments);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("auto");
  const [prefix, setPrefix] = useState("ORD-");
  const [nextNumber, setNextNumber] = useState("005");
  const [invoiceNumber, setInvoiceNumber] = useState("ORD-202500005");
  const [isManual, setIsManual] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [courier, setCourier] = useState("Redx");
  const [cashOnDelivery, setCashOnDelivery] = useState(false);

  const [value, setValue] = useState("");
  const [openD, setOpenD] = useState(false);

  const addCustomer = () => {
    if (inputValue && !customers.includes(inputValue)) {
      setCustomers([...customers, inputValue]);
      setSelectedCustomer(inputValue);
      setInputValue("");
    }
  };
  const itemOptions = [
    { value: "item1", label: "Item 1" },
    { value: "item2", label: "Item 2" },
  ];
  const addRow = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        description: "",
        optionalText: "",
        quantity: "0.00",
        unitPrice: "0.00",
        taxRate: "",
        discount: "0.00",
        discountType: "%",
        total: 0.0,
      },
    ]);
  };

  const removeRow = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const calculateSubTotal = () => {
    return items.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
  };

  const calculateTotal = () => {
    const subTotal = calculateSubTotal();

    const parseValue = (val) => {
      const parsed = parseFloat(val);
      return isNaN(parsed) ? 0 : parsed;
    };

    const discountAmount =
      summaryDiscountType === "%"
        ? (subTotal * parseValue(summaryDiscount)) / 100
        : parseValue(summaryDiscount);

    const shippingAmount =
      shippingChargesType === "%"
        ? (subTotal * parseValue(shippingCharges)) / 100
        : parseValue(shippingCharges);

    const adjustmentAmount = parseValue(adjustment);

    const finalTotal =
      subTotal - discountAmount + shippingAmount + adjustmentAmount;

    return Math.max(0, finalTotal);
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

  const handleSelect = (currentValue, rowIndex) => {
    setValue(currentValue);
    const newItems = [...items];
    newItems[rowIndex].name = currentValue;
    setItems(newItems);
    setOpenD(false);
  };
  const handleSavePayment = (paymentData) => {
    const newPayment = {
      id: String(payments.length + 1),
      payment_id: paymentData.paymentId,
      customer_name: "Ahsan Habib",
      customer_id: "CST5566221145",
      invoice_number: "INV55112233...54",
      amount: parseFloat(paymentData.amount),
      date: paymentData.date,
      deposit_to: paymentData.depositTo,
      reference: paymentData.reference,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setPayments([newPayment, ...payments]);
    setShowModal(false);
  };

  return (
    <div className="font-archivo bg-neutral-50 pt-6">
      <div className="mb-8 px-4">
        <Breadcrumb className="mb-1 flex gap-2">
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/"
            >
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <span className="text-xs font-semibold text-neutral-500">/</span>
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/sales/orders"
            >
              Orders
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        <h1 className="text-neutral-1100 text-2xl font-semibold">
          Create New Order
        </h1>
      </div>
      <div className="flex flex-col items-start 2xl:flex-row">
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-6 px-4">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Label className="text-neutral-1100 -mb-3 ml-1 text-sm font-medium">
                    Order Source <span className="-ml-1 text-red-600">*</span>
                  </Label>
                </div>
                <Select>
                  <SelectTrigger className="border-neutral-1100/31 h-8! min-w-95 rounded-sm bg-white">
                    <SelectValue placeholder="" />
                  </SelectTrigger>
                  <SelectContent className="border-none bg-white">
                    <SelectItem value="person1">System</SelectItem>
                    <SelectItem value="person2">System 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium">
                  Order Number<span className="-ml-1 text-red-500">*</span>
                </Label>

                <div className="relative mt-1.5 w-95">
                  <Input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    disabled={!isManual && mode === "auto"}
                    className={`text-neutral-1100 h-8! rounded-sm border border-neutral-500 bg-white pr-10 text-sm focus-visible:ring-0 ${
                      !isManual && mode === "auto"
                        ? "cursor-not-allowed bg-white "
                        : "border-neutral-1100/31 border bg-white"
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
                      Your invoice numbers are set on auto-generate mode to save
                      your time.
                      <span>Are you sure about changing this setting?</span>
                    </p>

                    <div className=" ">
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
                                    onChange={(e) => setPrefix(e.target.value)}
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
                        variant="ghost"
                        onClick={() => setOpen(false)}
                        className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
                      >
                        <span className="relative">
                          Cancel
                          <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                        </span>
                      </Button>

                      <Button
                        onClick={handleSave}
                        className="bg-purple-700 text-white"
                      >
                        <span className="relative">
                          Save & Apply
                          <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                        </span>
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="px-4">
              <Label
                htmlFor="invoice-date"
                className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
              >
                Order Date <span className="-ml-1 text-red-500">*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="invoice-date"
                    variant="outline"
                    className="border-neutral-1100/31 text-neutral-1100 mt-1.5 h-8 w-61.5 justify-between rounded-sm bg-white text-sm"
                  >
                    {date ? format(date, "dd MMM yyyy") : "Select date"}
                    <div className="-mr-3 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                      <CalendarIcon className="h-4 w-4" />
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="placeholder:font-archivo border-neutral-1100/6 w-auto bg-white p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    className="font-archivo"
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex w-full items-center gap-1 px-4">
              <div>
                <Label
                  htmlFor="customer"
                  className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
                >
                  Customer <span className="-ml-1 text-red-500">*</span>
                </Label>

                <Select
                  value={selectedCustomer?.id}
                  onValueChange={(value) => {
                    const selected = customerList.find((c) => c.id === value);
                    setSelectedCustomer(selected);
                  }}
                >
                  <SelectTrigger
                    id="customer"
                    className="border-neutral-1100/31 mt-1.5 flex h-8! w-120 items-center gap-2 bg-white"
                  >
                    {selectedCustomer ? (
                      <div className="flex items-center gap-2">
                        {selectedCustomer.image ? (
                          <Image
                            width={28}
                            height={28}
                            src={selectedCustomer.image}
                            className="h-7 w-7 rounded-full object-cover"
                            alt="avatar"
                          />
                        ) : (
                          <div className="text-neutral-1100 flex items-center justify-center text-xs font-semibold">
                            {selectedCustomer.name?.[0] ?? "?"}
                          </div>
                        )}

                        <span className="text-neutral-1100 text-sm font-medium">
                          {selectedCustomer.name}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-neutral-500">
                        Select the customer for this invoice
                      </span>
                    )}
                  </SelectTrigger>

                  <SelectContent
                    align="start"
                    className="border-neutral-1100/6 w-138 rounded-lg border-4 bg-white"
                  >
                    <SelectGroup>
                      <div className="bg-neutral-1100/6 border-neutral-1100/6 -mt-1 border-b">
                        <div className="flex items-center gap-1 px-1 py-2">
                          <div className="border-neutral-1100/31 flex h-8 items-center rounded-sm border px-2">
                            <SearchIcon
                              size={16}
                              className="text-neutral-1100/31"
                            />

                            <Input
                              type="text"
                              placeholder="Search"
                              value={inputValue}
                              onChange={(e) => setInputValue(e.target.value)}
                              className="placeholder:text-neutral-1100/31 h-8 w-94 border-none shadow-none focus-visible:ring-0"
                            />
                          </div>

                          <Button
                            onClick={addCustomer}
                            className="font-archivo flex h-8 w-30 items-center gap-1 rounded-sm bg-purple-800 py-1 text-white duration-500 hover:bg-purple-600"
                          >
                            <CreateNewPlusIcon />
                            <span className="relative">
                              Create New
                              <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                            </span>
                          </Button>
                        </div>
                      </div>

                      {customerList.map((c) => (
                        <SelectItem
                          key={c.id}
                          value={c.id}
                          className="cursor-pointer px-4 duration-500 hover:bg-purple-100"
                        >
                          <div className="font-archivo flex gap-3 px-2 py-3">
                            <Image
                              width={32}
                              height={32}
                              src={c.image}
                              className="h-12 w-12 rounded-full border border-white object-cover"
                              alt="avatar"
                            />

                            <div className="flex flex-col">
                              <span className="text-neutral-1100 text-sm font-semibold">
                                {c.name}
                              </span>

                              <div className="mt-1 flex items-center gap-3">
                                <div className="flex items-center gap-1 text-sm text-neutral-700">
                                  <PhoneSmallIcon className="size-4" />
                                  {c.phone}
                                </div>

                                <div className="flex items-center gap-1 text-sm text-neutral-700">
                                  <MailSmallIcon className="size-4" />
                                  {c.email}
                                </div>
                              </div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <Button className="mt-5.5 flex h-8 w-8 items-center justify-center rounded-sm border border-purple-600 duration-500 hover:bg-purple-100">
                <CustomerPlusIcon className="h-4 w-4 text-purple-700" />
              </Button>
            </div>
          </div>

          <div className="font-archivo h-full w-full space-y-4 bg-neutral-100 px-4 pt-6 pb-2">
            <div className="space-y-4">
              <div className="mb-0 flex items-center justify-between">
                <h3 className="text-neutral-1100 text-lg font-semibold">
                  Item Table
                </h3>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-semibold text-purple-700 hover:text-purple-600"
                  >
                    <ScanIcon className="h-4 w-4" />
                    <span className="relative">
                      Scan Item
                      <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                    </span>
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-neutral-1100/3 rounded-tl-lg rounded-tr-lg">
                      <tr>
                        <th className="w-6 py-3"></th>
                        <th className="text-neutral-1100 flex w-96 justify-start px-4 py-3.5 text-sm font-medium">
                          Items/Services
                        </th>
                        <th className="text-neutral-1100 w-28.5 px-4 py-3.5 text-right text-sm font-medium">
                          Quantity
                        </th>
                        <th className="text-neutral-1100 w-28.5 px-4 py-3.5 text-right text-sm font-medium">
                          Unit Price
                        </th>
                        <th className="text-neutral-1100 w-28.5 px-4 py-3.5 text-right text-sm font-medium">
                          Tax %
                        </th>
                        <th className="text-neutral-1100 w-28.5 px-4 py-3.5 text-right text-sm font-medium">
                          Discount
                        </th>
                        <th className="text-neutral-1100 w-28.5 px-4 py-3.5 text-right text-sm font-medium">
                          Total
                        </th>
                        <th className="w-8 px-4 py-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {items.map((item, index) => {
                        const quantity = Number(item.quantity) || 0;
                        const unitPrice = Number(item.unitPrice) || 0;
                        const discountValue = Number(item.amount) || 0;
                        const taxRate = Number(item.taxRate) || 0;

                        let total = quantity * unitPrice;
                        total += (total * taxRate) / 100;
                        if (item.discount === "%")
                          total -= (total * discountValue) / 100;

                        return (
                          <tr key={item.id}>
                            <td className="h-0 max-w-0 pr-3 pb-15">
                              <Button className="max-w-0! cursor-move text-gray-400 hover:text-gray-600">
                                <CustomIcon className="h-8!" />
                              </Button>
                            </td>

                            <td className="py-1.5">
                              <div className="space-y-2">
                                <Popover openD={openD} onOpenChange={setOpenD}>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      role="combobox"
                                      aria-expanded={openD}
                                      className="mb-0 h-9 w-full justify-between rounded-tr-none rounded-br-none rounded-bl-none border-neutral-300 bg-white text-sm text-neutral-500"
                                    >
                                      {value
                                        ? itemOptions.find(
                                            (opt) => opt.value === value,
                                          )?.label
                                        : "Type or click to select an item or service"}
                                      <div className="bg-neutral-1100/6 -mr-2 flex h-6.5 w-6.5 items-center justify-center rounded-xs">
                                        <SidebarChevronDown className="text-neutral-1100 size-4" />
                                      </div>
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="text-neutral-1100 pop-shadow-sm min-w-full border-none bg-white p-0">
                                    <Command>
                                      <CommandInput
                                        placeholder="Search item..."
                                        className="h-9"
                                      />
                                      <CommandList>
                                        <CommandEmpty className="">
                                          No item found.
                                        </CommandEmpty>
                                        <CommandGroup>
                                          {itemOptions.map((opt) => (
                                            <CommandItem
                                              key={opt.value}
                                              value={opt.value}
                                              onSelect={() =>
                                                handleSelect(opt.value, index)
                                              }
                                            >
                                              {opt.label}
                                              <Check
                                                className={cn(
                                                  "ml-auto",
                                                  value === opt.value
                                                    ? "opacity-100"
                                                    : "opacity-0",
                                                )}
                                              />
                                            </CommandItem>
                                          ))}
                                        </CommandGroup>
                                      </CommandList>
                                    </Command>
                                  </PopoverContent>
                                </Popover>
                                <Textarea
                                  placeholder="Optional text for clarity"
                                  name={`items[${index}].optionalText`}
                                  value={item.optionalText || ""}
                                  onChange={(e) => {
                                    const newItems = [...items];
                                    newItems[index].optionalText =
                                      e.target.value;
                                    setItems(newItems);
                                  }}
                                  className="text-neutral-1100 min-h-[60px] rounded-sm rounded-tl-none rounded-tr-none rounded-br-none border-t-0 border-neutral-300 bg-white text-sm placeholder:text-neutral-500 focus-visible:ring-0"
                                />
                              </div>
                            </td>

                            {/* Quantity */}
                            <td className="py-1.5">
                              <Textarea
                                placeholder="0.00"
                                name={`items[${index}].quantity`}
                                value={item.quantity}
                                onChange={(e) => {
                                  const cleaned = e.target.value.replace(
                                    /[^0-9.]/g,
                                    "",
                                  );
                                  const finalValue =
                                    cleaned.split(".").length > 2
                                      ? cleaned.replace(/\.+$/, "")
                                      : cleaned;
                                  const newItems = [...items];
                                  newItems[index].quantity = finalValue;
                                  setItems(newItems);
                                }}
                                className="text-neutral-1100 h-24 w-full resize-none rounded-none border-l-0 border-neutral-300 bg-white pt-2 text-right placeholder:text-neutral-500 focus-visible:ring-0"
                              />
                            </td>

                            {/* Unit Price */}
                            <td className="py-1.5">
                              <Textarea
                                placeholder="0.00"
                                name={`items[${index}].unitPrice`}
                                value={item.unitPrice}
                                onChange={(e) => {
                                  const cleaned = e.target.value.replace(
                                    /[^0-9.]/g,
                                    "",
                                  );
                                  const finalValue =
                                    cleaned.split(".").length > 2
                                      ? cleaned.replace(/\.+$/, "")
                                      : cleaned;
                                  const newItems = [...items];
                                  newItems[index].unitPrice = finalValue;
                                  setItems(newItems);
                                }}
                                className="text-neutral-1100 h-24 w-full resize-none rounded-none border-l-0 border-neutral-300 bg-white pt-2 text-right placeholder:text-neutral-500 focus-visible:ring-0"
                              />
                            </td>

                            {/* Tax % */}
                            <td className="py-1.5">
                              <Select
                                value={item.taxRate || "0"}
                                onValueChange={(value) => {
                                  const newItems = [...items];
                                  newItems[index].taxRate = value;
                                  setItems(newItems);
                                }}
                              >
                                <SelectTrigger className="text-neutral-1100 h-24! w-full flex-col items-end justify-normal gap-5 rounded-none border-l-0 border-neutral-300 bg-white pr-4 placeholder:text-neutral-500! focus-visible:ring-0">
                                  <SelectValue
                                    placeholder="Select a tax"
                                    className="text-sm text-neutral-500"
                                  />
                                </SelectTrigger>
                                <SelectContent className="border-neutral-1100/6 bg-white">
                                  <SelectItem
                                    value="0"
                                    className="hover:bg-neutral-100"
                                  >
                                    0%
                                  </SelectItem>
                                  <SelectItem
                                    value="5"
                                    className="hover:bg-neutral-100"
                                  >
                                    5%
                                  </SelectItem>
                                  <SelectItem
                                    value="10"
                                    className="hover:bg-neutral-100"
                                  >
                                    10%
                                  </SelectItem>
                                  <SelectItem
                                    value="15"
                                    className="hover:bg-neutral-100"
                                  >
                                    15%
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </td>

                            {/* Discount % */}
                            <td className="py-1.5">
                              <div className="relative flex h-24 w-full flex-col items-end overflow-visible border border-l-0 border-neutral-300 bg-white">
                                <Input
                                  type="number"
                                  value={item.amount || ""}
                                  onChange={(e) => {
                                    const updated = [...items];
                                    updated[index].amount = e.target.value;
                                    setItems(updated);
                                  }}
                                  placeholder="0.00"
                                  className="text-neutral-1100 w-full border-none bg-transparent py-1 pr-2 text-right text-sm shadow-none outline-none placeholder:text-neutral-500 focus-visible:ring-0"
                                />

                                <Select
                                  value={item.discount || "%"}
                                  onValueChange={(value) => {
                                    const updated = [...items];
                                    updated[index].discount = value;
                                    setItems(updated);
                                  }}
                                >
                                  <SelectTrigger className="bg-neutral-1100/3 mt-3 mr-2 flex h-6.5! w-12.5 items-center justify-between rounded-sm border-none px-2 text-xs text-neutral-900 shadow-none focus:ring-0">
                                    <SelectValue placeholder="%" />
                                  </SelectTrigger>
                                  <SelectContent
                                    align="end"
                                    side="bottom"
                                    className="w-20 rounded-md border-none bg-white text-sm shadow-lg"
                                  >
                                    <SelectItem value="%">%</SelectItem>
                                    <SelectItem value="$">$</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </td>

                            {/* Total */}
                            <td className="py-1.5">
                              <div className="h-24 rounded-tr-sm rounded-br-sm border border-l-0 border-neutral-300 bg-white pt-2 pr-4">
                                <div className="text-right text-sm text-neutral-500">
                                  {total.toFixed(2)}
                                </div>
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="w-0 px-1 py-3">
                              <div className="-mt-12 flex flex-col gap-1">
                                <Button
                                  onClick={() => removeRow(item.id)}
                                  className="w-0 text-red-500 hover:text-red-700"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center gap-3 px-1">
                  <Button
                    onClick={addRow}
                    variant="outline"
                    size="sm"
                    className="rounded-sm text-purple-700 hover:bg-purple-100"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="relative">
                      More Item
                      <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 font-semibold"></span>
                    </span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="-mt-11.5 flex items-center justify-between gap-2">
              <div className="mt-41 space-y-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Label className="text-neutral-1100 -mb-3 ml-1 text-sm font-medium">
                      Sales Person
                    </Label>
                  </div>
                  <Select>
                    <SelectTrigger className="border-neutral-1100/31 h-8 w-95 bg-white">
                      <SelectValue placeholder="" />
                    </SelectTrigger>
                    <SelectContent className="border-none bg-white">
                      <SelectItem value="person1">Sales Person 1</SelectItem>
                      <SelectItem value="person2">Sales Person 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                    Customer Notes
                  </Label>
                  <Textarea className="border-neutral-1100/31 h-16 w-95 rounded-sm border bg-white focus-visible:ring-0" />
                </div>
              </div>

              <div className="border-neutral-1100/3 w-full max-w-129 rounded-lg border">
                <div className="rounded-lg bg-gray-50">
                  <h3 className="text-neutral-1100 mb-4 px-6 pt-5 pb-2 text-lg font-semibold">
                    Summary
                  </h3>

                  <div className="text-neutral-1100 flex w-127 items-center justify-between px-6 py-2">
                    <span className="text-sm font-bold">Sub Total</span>
                    <span className="text-sm font-bold">
                      {calculateSubTotal().toFixed(2)}
                    </span>
                  </div>

                  <div className="text-neutral-1100 flex items-center px-6 py-2">
                    <span className="w-50 text-sm">Discount</span>
                    <div className="flex items-center">
                      <Input
                        type="text"
                        value={summaryDiscount}
                        onChange={(e) => setSummaryDiscount(e.target.value)}
                        className="border-neutral-1100/31 h-8 w-21.5 rounded-sm rounded-r-none border-r-0 text-left text-sm placeholder:text-neutral-500 focus-visible:ring-0"
                      />

                      <Select
                        value={summaryDiscountType}
                        onValueChange={(value) => setSummaryDiscountType(value)}
                      >
                        <SelectTrigger className="text-neutral-1100 border-neutral-1100/31 flex h-8! w-16 items-center justify-between rounded-sm rounded-l-none border-l-0 bg-neutral-200 text-sm">
                          <div className="flex items-center gap-1">
                            <SelectValue placeholder="%" />
                          </div>
                        </SelectTrigger>

                        <SelectContent className="border-none bg-white">
                          <SelectItem value="%">%</SelectItem>
                          <SelectItem value="fixed">$</SelectItem>
                        </SelectContent>
                      </Select>

                      <span className="ml-2 w-25.5 text-right text-sm">
                        0.00
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center px-6 py-2">
                    <span className="text-neutral-1100 w-50 text-sm">
                      Shipping Charges
                    </span>
                    <div className="flex items-center">
                      <Input
                        type="text"
                        value={shippingCharges}
                        onChange={(e) => setShippingCharges(e.target.value)}
                        className="border-neutral-1100/31 h-8 w-21.5 rounded-sm rounded-r-none border-r-0 text-left text-sm placeholder:text-neutral-500 focus-visible:ring-0"
                      />

                      <Select
                        value={shippingChargesType}
                        onValueChange={(value) => setShippingChargesType(value)}
                      >
                        <SelectTrigger className="text-neutral-1100 border-neutral-1100/31 flex h-8! w-16 items-center justify-between rounded-sm rounded-l-none border-l-0 bg-neutral-200 text-sm">
                          <div className="flex items-center gap-1">
                            <SelectValue placeholder="%" />
                          </div>
                        </SelectTrigger>

                        <SelectContent className="border-none bg-white">
                          <SelectItem value="%">%</SelectItem>
                          <SelectItem value="fixed">$</SelectItem>
                        </SelectContent>
                      </Select>

                      <span className="text-neutral-1100 ml-2 w-25.5 text-right text-sm">
                        0.00
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center px-6 py-2 pb-4">
                    <div className="flex w-50 items-center gap-1">
                      <Input
                        type="text"
                        placeholder="Adjustment"
                        className="border-neutral-1100/31 text-neutral-1100 placeholder:text-neutral-1100 h-8 w-32 rounded-sm text-sm focus-visible:ring-0"
                      />
                      <Button className="bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-sm hover:text-gray-600">
                        <AdjustmentInfoIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="text"
                        value={adjustment}
                        onChange={(e) => setAdjustment(e.target.value)}
                        className="border-neutral-1100/31 h-8 w-44 text-right text-sm focus-visible:ring-0"
                      />
                      <span className="text-neutral-1100 w-19 text-right text-sm">
                        0.00
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex h-17 items-center justify-between rounded-lg rounded-tl-none rounded-tr-none bg-purple-100 px-6 py-4">
                      <span className="text-neutral-1100 text-lg font-bold">
                        Total (BDT)
                      </span>
                      <span className="text-neutral-1100 text-lg font-bold">
                        {calculateTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>
            <div className="w-full space-y-6">
              <div className="space-y-4">
                <h1 className="text-neutral-1100 mb-4 text-lg font-semibold">
                  Courier
                </h1>

                <div className="flex">
                  <div className="space-y-4">
                    <Label className="text-neutral-1100 mb-1 ml-1 text-sm font-medium">
                      Courier/Deliver By
                    </Label>

                    <Select value={courier} onValueChange={setCourier}>
                      <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 h-8! w-95 bg-white text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="border-none bg-white">
                        <SelectItem value="Redx">Redx</SelectItem>
                        <SelectItem value="Pathao">Pathao</SelectItem>
                        <SelectItem value="Steadfast">Steadfast</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="flex items-center space-x-2 px-2">
                      <Checkbox
                        className="bg-white"
                        id="cash-on-delivery"
                        checked={cashOnDelivery}
                        onCheckedChange={(checked) =>
                          setCashOnDelivery(checked)
                        }
                      />
                      <Label
                        htmlFor="cash-on-delivery"
                        className="cursor-pointer text-base font-medium text-neutral-700"
                      >
                        Cash on Delivery
                      </Label>
                    </div>
                  </div>

                  <div className="border-neutral-1100/6 ml-4 h-fit border-l pl-4">
                    <h2 className="text-neutral-1100 mb-2 text-sm font-medium">
                      Address Formatted for Redx
                    </h2>

                    <div className="space-y-3">
                      <div className="grid grid-cols-[180px_1fr] gap-4">
                        <span className="text-sm font-medium text-neutral-700">
                          District
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          Dhaka
                        </span>
                      </div>

                      <div className="grid grid-cols-[180px_1fr] gap-4">
                        <span className="text-sm font-medium text-neutral-700">
                          City/Town
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          Dhaka
                        </span>
                      </div>

                      <div className="grid grid-cols-[180px_1fr] gap-4">
                        <span className="text-sm font-medium text-neutral-700">
                          Area
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          Vatara
                        </span>
                      </div>

                      <div className="grid grid-cols-[180px_1fr] gap-4">
                        <span className="text-sm font-medium text-neutral-700">
                          Street Address
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          CS-562, Executive Complex, Madani Avenue United City
                          Dhaka
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>

            <div className="">
              <OrdersPaymentList
                payments={payments}
                onReceivePayment={() => setShowModal(true)}
              />
              {showModal && (
                <OrdersPaymentModal
                  onClose={() => setShowModal(false)}
                  onSave={handleSavePayment}
                />
              )}
            </div>
          </div>
        </div>

        <div className="bg-neutral-1100/3 mt-6 h-228.5 w-full rounded-2xl p-1.5 2xl:mt-0 2xl:w-140">
          <div className="">
            <div className="flex items-center justify-between">
              <h1 className="px-4 text-base font-semibold">Preview</h1>
              <div className="mb-2 flex justify-end">
                <Button
                  variant="ghost"
                  className="gap-1 text-base font-normal text-blue-400 shadow-none hover:bg-transparent hover:text-blue-300"
                >
                  <CustomizeViewIcon className="h-4 w-4 text-purple-700" />
                  <span className="font-semibold text-purple-700">
                    <span className="relative">
                      Configure
                      <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                    </span>
                  </span>
                </Button>
              </div>
            </div>

            <Card className="h-214.5 w-full rounded-3xl border-none bg-white shadow-none" />
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 h-20 min-w-full border-t border-gray-200 bg-white pt-1.5 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-700">Need more fields?</span>
              <Link
                href="#"
                className="font-semibold text-purple-600 hover:text-purple-700"
              >
                <span className="relative">
                  Customize Form
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </Link>
            </div>
            <div className="bg-neutral-1100/6 h-4 w-px"></div>

            <Button className="-ml-3 flex items-center gap-2 text-sm text-purple-700">
              <CustomizeViewIcon className="h-4 w-4 text-purple-700" />
              <span>
                <span className="relative">
                  Settings
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </span>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
            >
              <span className="relative">
                Cancel
                <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>

            <div className="flex items-center gap-0.5">
              <Button className="rounded-sm rounded-r-none bg-purple-800 px-6 py-2 text-white hover:bg-purple-500">
                <span className="relative">
                  Save Invoice
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                </span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="rounded-sm rounded-l-none border-l border-purple-700 bg-purple-800 px-3 py-2 text-white hover:bg-purple-500">
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="text-neutral-1100 pop-shadow-sm w-50 border-4 border-neutral-200 bg-white px-2 text-sm font-semibold"
                >
                  <DropdownMenuItem className="border-neutral-1100/6 hover:bg-neutral-1100/6 cursor-pointer border-b pb-2">
                    Save as New
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer items-center gap-2">
                    <PrintIcon className="text-neutral-500" />
                    Save and Print
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer items-center gap-2">
                    <MailIcon className="text-neutral-500" />
                    Save & Send Mail
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer items-center gap-2">
                    <SmsIcon className="text-neutral-500" />
                    Save & Send SMS
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
