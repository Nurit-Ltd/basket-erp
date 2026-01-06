import NewCustomerModal from "@/components/scenes/sales/customers/new-customer/new-customer-modal";
import Attachment from "@/components/shared/attachment";
import ModalBase from "@/components/shared/modalBase";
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
  ValidIcon,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CustomerList } from "@/data/invoice-form-data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Check, ChevronDown, ChevronRight, Plus, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const CreateNewQuotationModal = ({ onClose }) => {
  const [items, setItems] = useState([
    { id: 1, name: "", price: 0, discount: "%" },
  ]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [inputValue, setInputValue] = useState("");
  const customerList = CustomerList;
  const [isNewCustomerModalOpen, setIsNewCustomerModalOpen] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2025-005");
  const [isManual, setIsManual] = useState(false);
  const [mode, setMode] = useState("auto");
  const [open, setOpen] = useState(false);
  const [prefix, setPrefix] = useState("INV-2025-");
  const [nextNumber, setNextNumber] = useState("005");
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [isQuotationCalendarOpen, setIsQuotationCalendarOpen] = useState(false);
  const [isDueCalendarOpen, setIsDueCalendarOpen] = useState(false);

  const [openD, setOpenD] = useState(false);
  const [value, setValue] = useState("");
  const [summaryDiscount, setSummaryDiscount] = useState("0.00");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("0.00");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("0.00");
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const addCustomer = () => {
    if (inputValue && !customers.includes(inputValue)) {
      setCustomers([...customers, inputValue]);
      setSelectedCustomer(inputValue);
      setInputValue("");
    }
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
  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };
  const removeRow = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };
  const handleSelect = (currentValue, rowIndex) => {
    setValue(currentValue);
    const newItems = [...items];
    newItems[rowIndex].name = currentValue;
    setItems(newItems);
    setOpenD(false);
  };
  const handleFiles = (selected) => {
    const validFiles = [];
    for (let file of selected) {
      if (file.size > 5 * 1024 * 1024) continue;
      if (validFiles.length + files.length >= 3) break;
      validFiles.push(file);
    }

    setFiles((prev) => [...prev, ...validFiles]);
  };
  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r bg-white">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div className="px-6 py-7.5">
          <h1 className="text-neutral-1100 text-xl leading-none font-semibold">
            Create New Quotation
          </h1>
        </div>
        <div>
          <div className="space-y-4 bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="customer"
                className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
              >
                Customer <span className="-ml-1 text-red-500">*</span>
              </Label>

              <div className="flex items-center gap-1">
                <Select
                  value={selectedCustomer?.id}
                  onValueChange={(value) => {
                    const selected = customerList.find((c) => c.id === value);
                    setSelectedCustomer(selected);
                  }}
                >
                  <SelectTrigger
                    variant="primary"
                    size="sm"
                    id="customer"
                    className="flex w-full max-w-120 gap-2"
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
                          <div className="border-neutral-1100/31 flex h-8 w-full items-center rounded-sm border px-2">
                            <SearchIcon
                              size={16}
                              className="text-neutral-1100/31"
                            />

                            <Input
                              type="text"
                              placeholder="Search"
                              value={inputValue}
                              onChange={(e) => setInputValue(e.target.value)}
                              className="placeholder:text-neutral-1100/31 h-8 w-full border-none shadow-none focus-visible:ring-0"
                            />
                          </div>

                          <Button
                            variant="primary"
                            onClick={() => setIsNewCustomerModalOpen(true)}
                            icon={<CreateNewPlusIcon />}
                            iconPosition="left"
                            className="flex px-3"
                          >
                            Create New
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
                <Button
                  onClick={() => setIsNewCustomerModalOpen(true)}
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-purple-600 duration-200 ease-out hover:bg-purple-100"
                >
                  <CustomerPlusIcon className="h-4 w-4 text-purple-700" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <Label className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium">
                  Quotation Number <span className="-ml-1 text-red-500">*</span>
                </Label>

                <div className="relative mt-2 w-full max-w-95">
                  <Input
                    variant="primary"
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    disabled={!isManual && mode === "auto"}
                    className={`pr-10 pl-3 ${
                      !isManual && mode === "auto" ? "cursor-not-allowed " : ""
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
            <div className="grid max-w-129 grid-cols-2 gap-6">
              <div>
                <Label
                  htmlFor="invoice-date"
                  className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium"
                >
                  Quotation Date <span className="-ml-1 text-red-500">*</span>
                </Label>
                <Popover
                  open={isQuotationCalendarOpen}
                  onOpenChange={setIsQuotationCalendarOpen}
                >
                  <PopoverTrigger
                    id="invoice-date"
                    variant="calendarTrigger"
                    className="mt-1.5"
                  >
                    <span
                      className={
                        date ? "text-neutral-1100" : "text-neutral-500"
                      }
                    >
                      {date ? format(date, "dd MMM, yyyy") : "Select date"}
                    </span>
                    <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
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
                      selected={date}
                      onSelect={setDate}
                      variant="primary"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label
                  htmlFor="due-date"
                  className="text-neutral-1100 -mb-1 ml-1 flex items-center gap-1 text-sm font-medium"
                >
                  Valid Until
                  <span className="group relative inline-flex items-center">
                    <span className="text-neutral-1100 cursor-pointer">
                      <ValidIcon />
                    </span>

                    <span className="pointer-events-none absolute bottom-full -left-1 z-50 mb-2 scale-95 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                      <span className="bg-neutral-1100 before:bg-neutral-1100 relative block rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap text-white shadow-lg before:absolute before:-bottom-1.5 before:left-1.5 before:h-3 before:w-3 before:rotate-45 before:content-['']">
                        This is the last date your customer can accept this
                        quote
                      </span>
                    </span>
                  </span>
                </Label>
                <Popover
                  open={isDueCalendarOpen}
                  onOpenChange={setIsDueCalendarOpen}
                >
                  <PopoverTrigger
                    id="due-date"
                    variant="calendarTrigger"
                    className="mt-1.5"
                  >
                    <span
                      className={
                        dueDate ? "text-neutral-1100" : "text-neutral-500"
                      }
                    >
                      {dueDate
                        ? format(dueDate, "dd MMM, yyyy")
                        : "Select date"}
                    </span>
                    <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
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
                      selected={dueDate}
                      onSelect={setDueDate}
                      variant="primary"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          <div className="font-archivo h-full w-full space-y-4 px-6 py-6">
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
                    <tbody className="divide-y divide-neutral-200">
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
                              <Button className="max-w-0! cursor-move text-neutral-500">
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
                                <SelectTrigger className="text-neutral-1100 h-24! w-full flex-col items-end justify-normal gap-5 rounded-none border-l-0 border-neutral-300 bg-white pr-4 placeholder:text-neutral-500 focus-visible:ring-0">
                                  <SelectValue
                                    placeholder="Select a tax"
                                    className="text-sm font-medium text-neutral-500"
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
                                  className="text-neutral-1100 w-full border-none bg-transparent py-1 pr-2 text-right text-sm font-medium shadow-none outline-none focus-visible:ring-0"
                                />

                                <Select
                                  value={item.discount || "%"}
                                  onValueChange={(value) => {
                                    const updated = [...items];
                                    updated[index].discount = value;
                                    setItems(updated);
                                  }}
                                >
                                  <SelectTrigger className="mt-3 mr-2 flex h-6.5! w-12.5 items-center justify-between rounded-sm border-none bg-neutral-200 px-2 text-xs text-neutral-900 shadow-none focus:ring-0">
                                    <SelectValue>
                                      {item.discount || "%"}
                                    </SelectValue>
                                  </SelectTrigger>
                                  <SelectContent
                                    align="end"
                                    className="border-neutral-1100/3 pop-shadow-sm w-20 border-4 bg-white shadow-lg"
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

            <div className="-mt-11.5 flex items-center justify-between">
              <div className="mt-41 space-y-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Label className="text-neutral-1100 -mb-3 ml-1 text-sm font-medium">
                      Sales Person
                    </Label>
                  </div>
                  <Select>
                    <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 h-8 w-95 rounded-sm bg-white">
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
                <div className="rounded-lg bg-white">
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
                      <Button className="bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-sm">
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
            <div className="w-full space-y-4 pt-6">
              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Terms and Conditions
                </Label>
                <Textarea
                  placeholder="Write delivery terms, payment terms, or any conditions"
                  className="border-neutral-1100/31 h-16 w-full rounded-sm border bg-white text-sm placeholder:text-neutral-500 focus-visible:ring-0"
                />
              </div>
              <div>
                <Label className="text-neutral-1100 ml-1 block text-sm font-medium">
                  Attach File(s) to Quotation
                </Label>

                <Attachment
                  accept=".pdf,.docx,.jpg,.png"
                  maxSizeMB={5}
                  onFilesChange={(files) => console.log(files)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-neutral-1100/6 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-6">
        <Button
          onClick={onClose}
          variant="ghost"
          className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
        >
          <span className="relative">
            Cancel
            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
          </span>
        </Button>
        <DropdownMenu>
          <Button
            variant="primarySplit"
            splitIcon={
              <DropdownMenuTrigger asChild>
                <span className="flex h-full w-full items-center justify-center">
                  <ChevronDown className="size-4" />
                </span>
              </DropdownMenuTrigger>
            }
            onSplitClick={(e) => e.stopPropagation()}
          >
            Save Invoice
          </Button>
          <DropdownMenuContent
            align="end"
            variant="primary"
            className="w-50 px-2 text-sm font-semibold"
          >
            <DropdownMenuItem className="border-neutral-1100/6 cursor-pointer border-b pb-2 hover:bg-purple-100">
              Save as New
            </DropdownMenuItem>
            <DropdownMenuItem className="group flex cursor-pointer items-center gap-2 hover:bg-purple-100">
              <PrintIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save and Print
            </DropdownMenuItem>
            <DropdownMenuItem className="group flex cursor-pointer items-center gap-2 hover:bg-purple-100">
              <MailIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save & Send Mail
            </DropdownMenuItem>
            <DropdownMenuItem className="group flex cursor-pointer items-center gap-2 hover:bg-purple-100">
              <SmsIcon className="text-neutral-500 group-hover:text-purple-700" />
              Save & Send SMS
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-19 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>

      <ModalBase
        isModalOpen={isNewCustomerModalOpen}
        setIsModalOpen={setIsNewCustomerModalOpen}
        from="right"
        alignX="right"
        alignY="top"
        maxWidth="max-w-196"
      >
        <NewCustomerModal onClose={() => setIsNewCustomerModalOpen(false)} />
      </ModalBase>
    </div>
  );
};

export default CreateNewQuotationModal;
