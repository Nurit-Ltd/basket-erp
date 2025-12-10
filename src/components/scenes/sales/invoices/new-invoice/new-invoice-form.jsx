"use client";

import { useState } from "react";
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
import {
  
  X,
  Plus,
  GripVertical,
  HelpCircle,
  Upload,
  Scan,
  Settings,
  ChevronDown,
  
} from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  CreateNewPlusIcon,
  CrossIcon,
  CustomerPlusIcon,
  CustomIcon,
  CustomizeViewIcon,
 
  DottedGridIcon,
 
  MailSmallIcon,
  PhoneSmallIcon,
  ScanIcon,
  SearchIcon,
  SidebarChevronDown,
 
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

export default function NewInvoiceForm() {
  const [items, setItems] = useState([
    {
      id: "1",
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

  const [contactPersons, setContactPersons] = useState([
    "Faiz Ahmed Jaal",
    "Aisha Islam Nishi",
    "Hridoy Chandra Das",
    "Ahsan Habib",
    "Shukanto Bhaacharjo",
  ]);
  const allContacts = [
    "Faiz Ahmed Jaal",
    "Aisha Islam Nishi",
    "Hridoy Chandra Das",
    "Ahsan Habib",
    "Shukanto Bhaacharjo",
  ];
  const customerList = [
    {
      id: "1",
      name: "Elison Tylor",
      phone: "+972153897",
      email: "elison@gmail.com",
      image: "/invoices/new-invoice/elison.png",
    },
    {
      id: "2",
      name: "Owl Inc.",
      phone: "+975158964",
      email: "info@owl.com",
      image: "/invoices/new-invoice/owl.png",
    },
    {
      id: "3",
      name: "US Coal International",
      phone: "+975168745",
      email: "coalint@mail.com",
      image: "/invoices/new-invoice/coal.png",
    },
  ];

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
  const [selectedPerson, setSelectedPerson] = useState("");
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("auto");
  const [prefix, setPrefix] = useState("INV-2025-");
  const [nextNumber, setNextNumber] = useState("005");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2025-005");
  const [isManual, setIsManual] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);



  const addCustomer = () => {
    if (inputValue && !customers.includes(inputValue)) {
      setCustomers([...customers, inputValue]);
      setSelectedCustomer(inputValue);
      setInputValue("");
    }
  };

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

  const removeContactPerson = (name) => {
    setContactPersons(contactPersons.filter((person) => person !== name));
  };
  const addContactPerson = (name) => {
    if (!contactPersons.includes(name)) {
      setContactPersons([...contactPersons, name]);
    }
  };

  const calculateSubTotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTotal = () => {
    const subTotal = calculateSubTotal();
    const discountAmount =
      summaryDiscountType === "%"
        ? (subTotal * parseFloat(summaryDiscount || "0")) / 100
        : parseFloat(summaryDiscount || "0");
    const shippingAmount =
      shippingChargesType === "%"
        ? (subTotal * parseFloat(shippingCharges || "0")) / 100
        : parseFloat(shippingCharges || "0");
    const adjustmentAmount = parseFloat(adjustment || "0");

    return subTotal - discountAmount + shippingAmount + adjustmentAmount;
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
  

  return (
    <div className="pb-24 py-6 bg-white font-archivo ">
      <div className="px-4 mb-8">
        {/* Breadcrumb */}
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
              href="/sales/invoices"
            >
              Invoices
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Page Title */}
        <h1 className="text-2xl font-semibold text-neutral-1100">
          Create New Invoice
        </h1>
      </div>
      <div className=" space-y-6">
        {/* Customer Select */}
        <div className="flex items-center w-full gap-1 px-4">
          <div>
            <Label
              htmlFor="customer"
              className="text-sm -mb-1 ml-1 text-neutral-1100 font-medium"
            >
              Customer <span className="text-red-500 -ml-1">*</span>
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
                className="mt-1.5 h-8! w-120 border-neutral-450 flex items-center gap-2"
              >
                {selectedCustomer ? (
                  <div className="flex items-center gap-2">
                    {selectedCustomer.image ? (
                      <Image
                        width={28}
                        height={28}
                        src={selectedCustomer.image}
                        className="w-7 h-7 rounded-full object-cover"
                        alt="avatar"
                      />
                    ) : (
                      <div className=" flex items-center justify-center text-neutral-1100 text-xs font-semibold">
                        {selectedCustomer.name?.[0] ?? "?"}
                      </div>
                    )}

                    <span className="font-medium text-neutral-1100 text-sm">
                      {selectedCustomer.name}
                    </span>
                  </div>
                ) : (
                  <span className="text-neutral-500 text-sm">
                    Select the customer for this invoice
                  </span>
                )}
              </SelectTrigger>

              <SelectContent
                align="start"
                className="bg-white rounded-lg w-138 border-4 border-neutral-250"
              >
                <SelectGroup>
                  <div className="bg-neutral-250 border-b border-neutral-250 -mt-1">
                    <div className="px-1 py-2 flex items-center gap-1">
                      <div className="flex items-center px-2 h-8 border border-neutral-450 rounded-sm">
                        <SearchIcon size={16} className="text-neutral-450" />

                        <Input
                          type="text"
                          placeholder="Search"
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          className="w-94 h-8 border-none shadow-none  placeholder:text-neutral-450 focus-visible:ring-0"
                        />
                      </div>

                      <Button
                        onClick={addCustomer}
                        className="w-30 h-8 bg-purple-800 font-archivo flex items-center gap-1 hover:bg-purple-600 duration-500 text-white py-1 rounded-sm"
                      >
                        <CreateNewPlusIcon />
                        <span className="relative">
                          Create New
                          <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white"></span>
                        </span>
                      </Button>
                    </div>
                  </div>

                  {customerList.map((c) => (
                    <SelectItem
                      key={c.id}
                      value={c.id}
                      className="px-4 hover:bg-purple-100 cursor-pointer duration-500"
                    >
                      <div className="px-2 py-3 flex gap-3 font-archivo">
                        <Image
                          width={32}
                          height={32}
                          src={c.image}
                          className="w-12 h-12 border border-white rounded-full object-cover"
                          alt="avatar"
                        />

                        <div className="flex flex-col">
                          <span className="font-semibold text-neutral-1100 text-sm">
                            {c.name}
                          </span>

                          <div className="flex items-center gap-3 mt-1">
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
          <Button className="border w-8 h-8 mt-5.5 border-purple-600 flex items-center justify-center rounded-sm">
            <CustomerPlusIcon className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 px-4 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm -mb-1 ml-1 text-neutral-1100 font-medium">
              Invoice Number <span className="text-red-500 -ml-1">*</span>
            </Label>

            <div className="relative mt-1.5 w-95">
              <Input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                disabled={!isManual && mode === "auto"}
                className={`pr-10 focus-visible:ring-0 w-95 h-8 border bg-white text-neutral-1100 border-neutral-500 rounded-sm text-sm
                      ${
                        !isManual && mode === "auto"
                          ? "bg-white cursor-not-allowed  "
                          : "border border-neutral-450"
                      }`}
              />

              <Button
                type="button"
                onClick={() => setOpen(true)}
                className="absolute right-1 top-1/2  -translate-y-1/2 flex items-center justify-center
                     w-6.5 h-6.5 rounded-sm  bg-neutral-100"
              >
                <CustomizeViewIcon className="w-4 h-4" />
              </Button>
            </div>

            {/* Modal */}
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogContent className="min-w-163 font-archivo bg-white rounded-lg border-4 border-neutral-250 ">
                <DialogHeader>
                  <DialogTitle className="text-xl font-semibold text-neutral-1100 mb-4">
                    Configure Invoice Number Preferences
                  </DialogTitle>
                </DialogHeader>

                <p className="text-sm max-w-151 flex flex-col  text-neutral-1100 ">
                  Your invoice numbers are set on auto-generate mode to save
                  your time.
                  <span>Are you sure about changing this setting?</span>
                </p>

                {/* Radio Group */}
                <div className=" ">
                  <RadioGroup
                    className="gap-0 my-0"
                    value={mode}
                    onValueChange={(v) => setMode(v)}
                  >
                    {/* Auto-Generating Option */}
                    <div
                      className={`bg-neutral-150 rounded-lg w-full cursor-pointer transition-all duration-300 ${
                        mode === "auto" ? "" : ""
                      }`}
                      onClick={() => setMode("auto")}
                    >
                      <div className="px-4 py-3 flex items-center gap-3">
                        {/* Custom Radio */}
                        <div className="rounded-full w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-purple-100 transition-all duration-300">
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              mode === "auto"
                                ? "border-purple-700"
                                : "border-neutral-450"
                            }`}
                          >
                            {mode === "auto" && (
                              <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
                            )}
                          </div>
                        </div>

                        <span className="text-base font-semibold text-neutral-1100">
                          Auto-Generating Invoice Numbers
                        </span>
                      </div>

                      {/* Auto Number Inputs */}
                      {mode === "auto" && (
                        <div className="px-5 pb-5 space-y-4 animate-in fade-in slide-in-from-top-1 duration-150">
                          <div className="flex items-center px-6 gap-4">
                            {/* Prefix Input */}
                            <div className="flex flex-col">
                              <Label className="text-sm font-medium text-neutral-1100">
                                Prefix
                              </Label>
                              <Input
                                value={prefix}
                                onChange={(e) => setPrefix(e.target.value)}
                                className="mt-1 h-8 w-32 border bg-white border-neutral-450 text-sm rounded-sm focus-visible:ring-0"
                              />
                            </div>

                            {/* Next Number Input */}
                            <div className="flex flex-col">
                              <Label className="text-sm font-medium text-neutral-1100">
                                Next Number
                              </Label>
                              <Input
                                value={nextNumber}
                                onChange={(e) => setNextNumber(e.target.value)}
                                className="mt-1 h-8 w-64 bg-white border border-neutral-450 text-sm rounded-sm focus-visible:ring-0"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Manual Option */}
                    <div
                      className={`bg-neutral-150 rounded-lg h-12 w-full px-4 py-2.5 cursor-pointer transition-all duration-300 mt-1 ${
                        mode === "manual" ? "" : ""
                      }`}
                      onClick={() => setMode("manual")}
                    >
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          {/* Custom Radio */}
                          <div className="rounded-full duration-500 ease-in-out w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                mode === "manual"
                                  ? "border-purple-700 bg-white"
                                  : "border-neutral-450 bg-white"
                              }`}
                            >
                              {mode === "manual" && (
                                <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
                              )}
                            </div>
                          </div>
                        </div>

                        <span className="text-base font-semibold text-neutral-1100">
                          Enter Invoice Numbers Manually
                        </span>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* Footer */}
                <DialogFooter className="mt-4 flex justify-end gap-3">
                  <Button
                    variant="ghost"
                    onClick={() => setOpen(false)}
                    className="text-neutral-700 underline hover:no-underline"
                  >
                    Cancel
                  </Button>

                  <Button
                    onClick={handleSave}
                    className="bg-[#6846F6] hover:bg-[#5736D9] text-white"
                  >
                    Save & Apply
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="flex items-center px-4  gap-6">
          <div>
            <Label htmlFor="invoice-date" className="text-sm text-neutral-1100 font-medium">
               Date <span className="text-red-500 -ml-1">*</span>
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="invoice-date"
                  variant="outline"
                  className="mt-1.5 w-61.5 h-8 border-neutral-450 text-neutral-1100 text-sm rounded-sm justify-between"
                >
                  {date ? format(date, "dd MMM yyyy") : "Select date"}
                 <div className="bg-neutral-100 w-6 h-6 flex items-center -mr-3 justify-center rounded-xs">
                   <CalendarIcon className="h-4 w-4 " />
                 </div>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto bg-white placeholder:font-archivo  border-neutral-250 p-0">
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
          

          <div>
            <Label htmlFor="due-date" className="text-sm text-neutral-1100 ml-1 font-medium">
              Due Date
            </Label>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="due-date"
                  variant="outline"
                  className="mt-1.5 w-61.5! h-8 border-neutral-450 rounded-sm text-neutral-1100 justify-between"
                >
                  {dueDate ? format(dueDate, "dd MMM yyyy") : "Select date"}
                 <div className="bg-neutral-100 w-6 h-6 flex items-center -mr-3 justify-center rounded-xs">
                   <CalendarIcon className="h-4 w-4 " />
                 </div>
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto bg-white border-neutral-250 p-0">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                  className="font-archivo"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="bg-neutral-100 py-6 space-y-4 -mb-7 px-4 w-full h-full font-archivo">
          
          {/* Items Table */}
          <div className="space-y-4 ">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-1100">
                Item Table
              </h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-700 font-semibold hover:text-purple-600"
                >
                  <ScanIcon className="h-4 w-4 " />
                  Scan Item
                </Button>
                
              </div>
            </div>

            <div className=" rounded-lg overflow-hidden">
             <div className="overflow-x-auto">
  <table className="w-full">
    <thead className="bg-neutral-150 rounded-tl-lg rounded-tr-lg">
      <tr>
        <th className=" py-3 w-6 "></th>
        <th className="px-4  w-96">Items/Services</th>
        <th className="px-4 py-3 w-28.5">Quantity</th>
        <th className="px-4 py-3 w-28.5">Unit Price</th>
        <th className="px-4 py-3 w-28.5">Tax %</th>
        <th className="px-4 py-3 w-28.5">Discount</th>
        <th className="px-4 py-3 w-28.5 text-right">Total</th>
        <th className="px-4 py-3 w-8"></th>
      </tr>
    </thead>
    <tbody className=" divide-y divide-gray-200">
      {items.map((item, index) => {
        // --- TOTAL CALCULATION ---
        const quantity = Number(item.quantity) || 0;
        const unitPrice = Number(item.unitPrice) || 0;
        const discountValue = Number(item.amount) || 0;
        const taxRate = Number(item.taxRate) || 0;

        let total = quantity * unitPrice;
        total += (total * taxRate) / 100;
        if (item.discount === "%") total -= (total * discountValue) / 100;

        return (
          <tr key={item.id}>
            <td className="max-w-0 h-0 pb-15  pr-3 ">
              <Button className="text-gray-400 max-w-0! hover:text-gray-600 cursor-move">
                <CustomIcon className="h-8! " />
              </Button>
            </td>

            {/* Item / Service Select + Textarea */}
            <td className="py-1.5">
              <div className="space-y-2">
                <Select
                  value={item.name || ""}
                  onValueChange={(value) => {
                    const newItems = [...items];
                    newItems[index].name = value;
                    setItems(newItems);
                  }}
                >
                  <SelectTrigger className="w-full border-neutral-300 bg-white rounded-tr-none text-neutral-1100 placeholder:text-neutral-500 text-sm rounded-br-none rounded-bl-none mb-0">
                    <SelectValue placeholder="Type or click to select an item or service" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-neutral-250">
                    <SelectItem value="item1" className="hover:bg-neutral-100">Item 1</SelectItem>
                    <SelectItem value="item2" className="hover:bg-neutral-100">Item 2</SelectItem>
                  </SelectContent>
                </Select>

                <Textarea
                  placeholder="Optional text for clarity"
                  name={`items[${index}].optionalText`}
                  value={item.optionalText || ""}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[index].optionalText = e.target.value;
                    setItems(newItems);
                  }}
                  className="min-h-[60px] border-t-0 bg-white border-neutral-300 focus-visible:ring-0 text-neutral-1100 placeholder:text-neutral-500 rounded-sm rounded-br-none rounded-tl-none rounded-tr-none text-sm"
                />
              </div>
            </td>

            {/* Quantity */}
            <td className="py-1.5">
              <Textarea
                name={`items[${index}].quantity`}
                value={item.quantity}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^0-9.]/g, "");
                  const finalValue = cleaned.split(".").length > 2 ? cleaned.replace(/\.+$/, "") : cleaned;
                  const newItems = [...items];
                  newItems[index].quantity = finalValue;
                  setItems(newItems);
                }}
                className="text-right h-24 w-full bg-white border-l-0 border-neutral-300 focus-visible:ring-0 rounded-none resize-none pt-2 placeholder:text-neutral-500 text-neutral-1100"
              />
            </td>

            {/* Unit Price */}
            <td className="py-1.5">
              <Textarea
                name={`items[${index}].unitPrice`}
                value={item.unitPrice}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^0-9.]/g, "");
                  const finalValue = cleaned.split(".").length > 2 ? cleaned.replace(/\.+$/, "") : cleaned;
                  const newItems = [...items];
                  newItems[index].unitPrice = finalValue;
                  setItems(newItems);
                }}
                className="text-right h-24 w-full border-l-0 bg-white border-neutral-300 focus-visible:ring-0 rounded-none pt-2 placeholder:text-neutral-500 text-neutral-1100 resize-none"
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
                <SelectTrigger className="w-full h-24! bg-white border-l-0 border-neutral-300 rounded-none focus-visible:ring-0 text-neutral-1100 placeholder:text-neutral-500 items-end justify-normal gap-5 pr-4 flex-col">
                  <SelectValue placeholder="Select a tax" className="text-sm font-medium text-neutral-500" />
                </SelectTrigger>
                <SelectContent className="bg-white border-neutral-250">
                  <SelectItem value="0" className="hover:bg-neutral-100">0%</SelectItem>
                  <SelectItem value="5" className="hover:bg-neutral-100">5%</SelectItem>
                  <SelectItem value="10" className="hover:bg-neutral-100">10%</SelectItem>
                  <SelectItem value="15" className="hover:bg-neutral-100">15%</SelectItem>
                </SelectContent>
              </Select>
            </td>

            {/* Discount % */}
            <td className="py-1.5">
              <div className="relative w-full border bg-white border-neutral-300 h-24 border-l-0 flex flex-col items-end overflow-visible">
                <Input
                  type="number"
                  value={item.amount || ""}
                  onChange={(e) => {
                    const updated = [...items];
                    updated[index].amount = e.target.value;
                    setItems(updated);
                  }}
                  placeholder="0.00"
                  className="text-neutral-1100 border-none shadow-none focus-visible:ring-0 text-right pr-2 text-sm py-1 font-medium w-full outline-none bg-transparent"
                />

                <Select
                  value={item.discount || "%"}
                  onValueChange={(value) => {
                    const updated = [...items];
                    updated[index].discount = value;
                    setItems(updated);
                  }}
                >
                  <SelectTrigger className="mt-2 w-12.5 h-10 bg-neutral-150 rounded-sm flex items-center justify-between px-2 mr-2 text-neutral-900 text-xs shadow-none border-none focus:ring-0">
                    <SelectValue placeholder="%" />
                  </SelectTrigger>
                  <SelectContent align="end" side="bottom" className="bg-white border-none shadow-lg rounded-md text-sm w-20">
                    <SelectItem value="%">%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </td>

            {/* Total */}
            <td className=" py-1.5">
              <div className="border h-24 border-neutral-300 bg-white rounded-tr-sm rounded-br-sm border-l-0 pt-2 pr-4">

              <div className="text-right font-medium">{total.toFixed(2)}</div>
              </div>
            </td>

            {/* Actions */}
            <td className="w-0 px-1 py-3">
              <div className="flex flex-col -mt-12 gap-1">
                <Button onClick={() => removeRow(item.id)} className="text-red-500 w-0 hover:text-red-700">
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



              <div className="  px-4 py-3 flex items-center gap-3">
                <Button onClick={addRow} variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-1.5" />
                  Add Row
                </Button>
                
              </div>
            </div>
          </div>

          {/* Attachments, Contact Persons, Sales Person */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              {/* Attach Files */}
              <div>
                <Label className="text-sm font-medium mb-3 block">
                  Attach File(s) to Invoice
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                      <Upload className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="text-sm">
                      <button className="text-blue-600 hover:underline font-medium">
                        Click to Upload
                      </button>
                      <span className="text-gray-500"> or Drag & Drop</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      You can upload a maximum of 3 files, 5MB each
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Persons */}
              <div>
                <Label className="text-sm font-medium mb-1.5 block text-gray-700">
                  Contact Persons
                </Label>

                <div className="border border-gray-300 rounded-lg p-2 min-h-10 transition duration-150 ease-in-out hover:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 relative">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {contactPersons.length > 0 ? (
                      contactPersons.map((person) => (
                        <div
                          key={person}
                          className="flex items-center bg-blue-50 text-blue-800 border border-blue-200 pl-3 pr-1 py-0.5 rounded-full text-sm font-medium transition duration-150"
                        >
                          <span className="truncate max-w-[150px]">
                            {person}
                          </span>
                          <Button
                            onClick={() => removeContactPerson(person)}
                            className="ml-1 rounded-full p-0.5 text-blue-600 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label={`Remove ${person}`}
                          >
                            <CrossIcon />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <span className="text-gray-500 text-sm py-1.5 ml-1">
                        Select one or more contacts...
                      </span>
                    )}
                  </div>

                  <Button
                    onClick={() =>
                      document.getElementById("hiddenContactSelect")?.click()
                    }
                    className="absolute right-1 top-1 p-1 bg-neutral-100 text-gray-500 hover:text-blue-600 rounded-md transition duration-150"
                    aria-label="Open contact selection"
                  >
                    <SidebarChevronDown className="w-4 h-4" />
                  </Button>

                  <Select
                    value={selectedPerson}
                    onValueChange={(value) => {
                      if (!contactPersons.includes(value)) {
                        addContactPerson(value);
                      }
                      setSelectedPerson("");
                    }}
                  >
                    <SelectTrigger
                      id="hiddenContactSelect"
                      className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                      aria-hidden="true"
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent
                      sideOffset={8}
                      className="bg-white shadow-lg rounded-lg border border-gray-200"
                    >
                      {allContacts
                        .filter((p) => !contactPersons.includes(p))
                        .map((p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Sales Person */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Label className="text-sm font-medium">Sales Person</Label>
                  <span className="text-xs text-gray-400 uppercase">
                    Optional
                  </span>
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select or add Salesperson" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="person1">Sales Person 1</SelectItem>
                    <SelectItem value="person2">Sales Person 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Summary
                </h3>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Sub Total</span>
                  <span className="text-sm font-semibold">
                    {calculateSubTotal().toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Discount</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={summaryDiscount}
                      onChange={(e) => setSummaryDiscount(e.target.value)}
                      className="w-24 h-8 text-right text-sm"
                    />
                    <Select
                      value={summaryDiscountType}
                      onValueChange={(value) => setSummaryDiscountType(value)}
                    >
                      <SelectTrigger className="w-16 h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="%">%</SelectItem>
                        <SelectItem value="fixed">$</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm font-semibold w-16 text-right">
                      0.00
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Shipping Charges</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={shippingCharges}
                      onChange={(e) => setShippingCharges(e.target.value)}
                      className="w-24 h-8 text-right text-sm"
                    />
                    <Select
                      value={shippingChargesType}
                      onValueChange={(value) => setShippingChargesType(value)}
                    >
                      <SelectTrigger className="w-16 h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="%">%</SelectItem>
                        <SelectItem value="fixed">$</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm font-semibold w-16 text-right">
                      0.00
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      placeholder="Adjustment"
                      className="w-32 h-8 text-sm"
                    />
                    <button className="text-gray-400 hover:text-gray-600">
                      <HelpCircle className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={adjustment}
                      onChange={(e) => setAdjustment(e.target.value)}
                      className="w-24 h-8 text-right text-sm"
                    />
                    <span className="text-sm font-semibold w-16 text-right">
                      0.00
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <div className="bg-blue-50 rounded-lg p-4 flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900">
                      Total (BDT)
                    </span>
                    <span className="text-xl font-bold text-gray-900">
                      {calculateTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Notes, Terms, Payment Instructions */}
          <div className="grid grid-cols-1 pb-5 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Customer Notes
              </Label>
              <Textarea
                placeholder="Thanks for your business"
                className="min-h-[100px] resize-none"
              />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Terms & Conditions
              </Label>
              <Textarea
                placeholder="Enter the terms and conditions of your business"
                className="min-h-[100px] resize-none"
              />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Payment Instructions
              </Label>
              <Textarea
                placeholder="Describe how customers can pay you"
                className="min-h-[100px] resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6">
              Save Invoice
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-3 rounded-r-md rounded-l-none border-l border-purple-700">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Save as New</DropdownMenuItem>
                <DropdownMenuItem>Save as Template</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" className="text-gray-700">
              <span className="mr-1.5">📄</span>Save as Draft
            </Button>
            <Button variant="outline" className="text-gray-700">
              Preview
            </Button>
            <Button
              variant="outline"
              className="text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <X className="h-4 w-4 mr-1.5" /> Cancel
            </Button>
          </div>

          <div className="flex items-center gap-6">
            <Button variant="outline" className="text-gray-700 gap-2">
              <Settings className="h-4 w-4" /> Customization
            </Button>

            <div className="text-right border-l border-gray-200 pl-6">
              <div className="text-sm font-medium text-gray-600">
                Total Amount:{" "}
                <span className="text-gray-900 font-semibold">
                  {calculateTotal().toFixed(2)}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Total Quantity:{" "}
                <span className="text-gray-900">
                  {items
                    .reduce(
                      (sum, item) => sum + parseFloat(item.quantity || 0),
                      0
                    )
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
