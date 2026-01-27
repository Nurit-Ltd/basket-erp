import CustomerSelectField from "@/components/shared/customerSelectField";
import DocumentItemsTable from "@/components/shared/documentItemsTable";
import DocumentSummaryCard from "@/components/shared/documentSummaryCard";
import PaymentList from "@/components/shared/paymentList";
import Attachment from "@/components/shared/attachment";
import ModalBase from "@/components/shared/modalBase";
import NewCustomerModal from "@/components/scenes/sales/customers/new-customer/new-customer-modal";
import {
  CalendarIcon,
  CustomizeViewIcon,
  MailIcon,
  PrintIcon,
  SmsIcon,
} from "@/components/shared/svg";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { CustomerList } from "@/data/invoice-form-data";
import { format } from "date-fns";
import { ChevronDown, ChevronRight, Plus, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const NewInvoiceModal = ({ onClose, type = "invoice" }) => {
  const customerList = CustomerList;
  const isQuotation = type === "quotation";
  const defaultPrefix = isQuotation ? "QUO-2025-" : "INV-2025-";
  const defaultNumber = isQuotation ? "QUO-2025-005" : "INV-2025-005";

  const [invoiceNumber, setInvoiceNumber] = useState(defaultNumber);
  const [isManual, setIsManual] = useState(false);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("auto");
  const [prefix, setPrefix] = useState(defaultPrefix);
  const [nextNumber, setNextNumber] = useState("005");

  const [inputValue, setInputValue] = useState("");
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(null);
  const [summaryDiscount, setSummaryDiscount] = useState("");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [items, setItems] = useState([
    {
      id: 1,
      name: "",
      optionalText: "",
      quantity: "",
      unitPrice: "",
      taxRate: "0",
      amount: "",
      discount: "%",
      total: 0,
    },
  ]);
  const [isNewCustomerModalOpen, setIsNewCustomerModalOpen] = useState(false);

  // Centralized dropdown state management
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Create a centralized handler for all dropdowns
  const handleDropdownOpen = (dropdownId) => {
    setActiveDropdown(dropdownId);
  };

  const handleDropdownClose = (dropdownId) => {
    if (activeDropdown === dropdownId) {
      setActiveDropdown(null);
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
  const addCustomer = () => {
    setActiveDropdown(null);
    setIsNewCustomerModalOpen(true);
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
        name: "",
        optionalText: "",
        quantity: "",
        unitPrice: "",
        taxRate: "0",
        amount: "",
        discount: "%",
        total: 0,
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

  return (
    <>
      <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white">
        <div className="border-neutral-1100/6 border-b px-6 py-7.5">
          <h1 className="text-neutral-1100 text-xl leading-none font-semibold">
            {isQuotation ? "Create New Quotation" : "Create New Invoice"}
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-4">
            <div className="space-y-4 bg-neutral-100 px-6 py-6">
              <div className="flex w-full items-center">
                <CustomerSelectField
                  id="customer"
                  label="Customer"
                  required
                  customerList={customerList}
                  selectedCustomer={selectedCustomer}
                  value={selectedCustomer?.id}
                  isOpen={activeDropdown === "customer"}
                  onOpenChange={(open) => {
                    if (open) handleDropdownOpen("customer");
                    else handleDropdownClose("customer");
                  }}
                  onSelectCustomer={setSelectedCustomer}
                  inputValue={inputValue}
                  onInputValueChange={setInputValue}
                  onCreateNew={addCustomer}
                  onPlusButtonClick={addCustomer}
                />
              </div>

              <div className="l flex gap-4">
                <div className="w-full space-y-1">
                  <Label className="text-neutral-1100 text-sm font-medium">
                    {isQuotation ? "Quotation Number" : "Invoice Number"}{" "}
                    <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative w-full max-w-95">
                    <Input
                      variant="primary"
                      type="text"
                      value={invoiceNumber}
                      onChange={(e) => setInvoiceNumber(e.target.value)}
                      disabled={!isManual && mode === "auto"}
                      className={`w-full pr-10 pl-3 ${
                        !isManual && mode === "auto"
                          ? "cursor-not-allowed "
                          : ""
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
                          {isQuotation
                            ? "Configure Quotation Number Preferences"
                            : "Configure Invoice Number Preferences"}
                        </DialogTitle>
                      </DialogHeader>

                      <p className="text-neutral-1100 flex max-w-151 flex-col text-sm">
                        Your {isQuotation ? "quotation" : "invoice"} numbers are
                        set on auto-generate mode to save your time.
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
                                {isQuotation
                                  ? "Auto-Generating Quotation Numbers"
                                  : "Auto-Generating Invoice Numbers"}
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
                                      onChange={(e) =>
                                        setPrefix(e.target.value)
                                      }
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
                                {isQuotation
                                  ? "Enter Quotation Numbers Manually"
                                  : "Enter Invoice Numbers Manually"}
                              </span>
                            </div>
                          </div>
                        </RadioGroup>
                      </div>

                      <DialogFooter className="mt-4 flex justify-end gap-3">
                        <Button
                          variant="secondaryCustom"
                          onClick={() => setOpen(false)}
                          className="w-24 px-6 text-sm font-semibold"
                        >
                          Cancel
                        </Button>

                        <Button
                          variant="primary"
                          onClick={handleSave}
                          className="px-6 text-sm font-semibold"
                        >
                          Save & Apply
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-full max-w-62.5">
                  <Label
                    htmlFor="invoice-date"
                    className="text-neutral-1100 text-sm font-medium"
                  >
                    Date <span className="text-red-500">*</span>
                  </Label>
                  <Popover
                    open={activeDropdown === "date"}
                    onOpenChange={(open) => {
                      if (open) handleDropdownOpen("date");
                      else handleDropdownClose("date");
                    }}
                  >
                    <PopoverTrigger
                      id="invoice-date"
                      variant="primary"
                      className="mt-1.5 w-full"
                    >
                      <span
                        className={
                          date ? "text-neutral-1100" : "text-neutral-500"
                        }
                      >
                        {date ? format(date, "dd MMM yyyy") : "Select date"}
                      </span>

                      <div className="absolute top-1/2 right-1 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                        <CalendarIcon className="h-4 w-4" />
                      </div>
                    </PopoverTrigger>

                    <PopoverContent
                      className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                      align="start"
                      side="auto"
                    >
                      <Calendar
                        mode="single"
                        selected={date || undefined}
                        onSelect={setDate}
                        initialFocus
                        variant="primary"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="w-full max-w-62.5">
                  <Label
                    htmlFor="due-date"
                    className="text-neutral-1100 text-sm font-medium"
                  >
                    Due Date
                  </Label>

                  <Popover
                    open={activeDropdown === "dueDate"}
                    onOpenChange={(open) => {
                      if (open) handleDropdownOpen("dueDate");
                      else handleDropdownClose("dueDate");
                    }}
                  >
                    <PopoverTrigger
                      id="due-date"
                      variant="primary"
                      className="mt-1.5 w-full"
                    >
                      <span
                        className={
                          dueDate ? "text-neutral-1100" : "text-neutral-500"
                        }
                      >
                        {dueDate
                          ? format(dueDate, "dd MMM yyyy")
                          : "Select date"}
                      </span>

                      {dueDate && (
                        <span
                          className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDueDate(null);
                          }}
                        >
                          <X className="size-5" />
                        </span>
                      )}

                      <div className="absolute top-1/2 right-1 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                        <CalendarIcon className="h-4 w-4" />
                      </div>
                    </PopoverTrigger>

                    <PopoverContent
                      className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                      align="start"
                      side="auto"
                    >
                      <Calendar
                        mode="single"
                        selected={dueDate || undefined}
                        onSelect={setDueDate}
                        initialFocus
                        variant="primary"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>

            <div className="font-archivo h-full w-full space-y-4 px-6 pt-6 pb-2">
              <DocumentItemsTable
                title="Item Table"
                items={items}
                setItems={setItems}
                itemOptions={itemOptions}
                activeDropdown={activeDropdown}
                onDropdownOpen={handleDropdownOpen}
                onDropdownClose={handleDropdownClose}
              />

              <div className="flex justify-between gap-6">
                <div className="flex grow flex-col justify-between gap-4 self-stretch">
                  <Button
                    onClick={addRow}
                    variant="primaryOutline"
                    icon={<Plus className="h-4 w-4" />}
                    iconPosition="left"
                    className="w-fit"
                  >
                    More Item
                  </Button>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <Label className="text-neutral-1100 text-sm font-medium">
                        Sales Person
                      </Label>
                      <Select
                        open={activeDropdown === "salesPerson"}
                        onOpenChange={(open) => {
                          if (open) handleDropdownOpen("salesPerson");
                          else handleDropdownClose("salesPerson");
                        }}
                      >
                        <SelectTrigger
                          variant="primary"
                          className="border-neutral-1100/31 text-neutral-1100 h-8 w-full max-w-95 rounded-sm bg-white"
                        >
                          <SelectValue placeholder="Select sales person" />
                        </SelectTrigger>
                        <SelectContent
                          variant="primary"
                          className="border-none bg-white"
                        >
                          <SelectItem value="person1">
                            Sales Person 1
                          </SelectItem>
                          <SelectItem value="person2">
                            Sales Person 2
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-neutral-1100 text-sm font-medium">
                        Customer Notes
                      </Label>
                      <Textarea
                        variant="primary"
                        placeholder="Enter customer notes here"
                        className="h-16 w-full max-w-95"
                      />
                    </div>
                  </div>
                </div>

                <DocumentSummaryCard
                  currencyCode="BDT"
                  subTotal={calculateSubTotal()}
                  total={calculateTotal()}
                  summaryDiscount={summaryDiscount}
                  onSummaryDiscountChange={setSummaryDiscount}
                  summaryDiscountType={summaryDiscountType}
                  onSummaryDiscountTypeChange={setSummaryDiscountType}
                  shippingCharges={shippingCharges}
                  onShippingChargesChange={setShippingCharges}
                  shippingChargesType={shippingChargesType}
                  onShippingChargesTypeChange={setShippingChargesType}
                  adjustment={adjustment}
                  onAdjustmentChange={setAdjustment}
                  activeDropdown={activeDropdown}
                  onDropdownOpen={handleDropdownOpen}
                  onDropdownClose={handleDropdownClose}
                />
              </div>
              <div className="w-full">
                <Label className="text-neutral-1100 block text-sm font-medium">
                  Attach File(s) to Invoice
                </Label>

                <Attachment
                  accept=".pdf,.docx,.jpg,.png"
                  maxSizeMB={5}
                  onFilesChange={(files) => console.log(files)}
                />
              </div>

              {!isQuotation && (
                <>
                  <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>
                  <PaymentList />
                </>
              )}
            </div>
          </div>
        </div>
        <div className="border-neutral-1100/6 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-6">
          <Button
            onClick={onClose}
            variant="secondaryCustom"
            className="w-24 px-6 text-sm font-semibold"
          >
            Cancel
          </Button>
          <DropdownMenu
            open={activeDropdown === "saveDropdown"}
            onOpenChange={(open) => {
              if (open) handleDropdownOpen("saveDropdown");
              else handleDropdownClose("saveDropdown");
            }}
          >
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
              className="text-sm font-semibold"
            >
              {isQuotation ? "Save Quotation" : "Save Invoice"}
            </Button>
            <DropdownMenuContent
              variant="primary"
              align="end"
              className="space-y-0.5"
            >
              <DropdownMenuItem>Save as Draft</DropdownMenuItem>
              <hr className="border-neutral-1100/6" />

              <DropdownMenuItem className="group">
                <PrintIcon className="text-neutral-500 duration-200 ease-out group-hover:text-purple-700" />
                Save and Print
              </DropdownMenuItem>
              <DropdownMenuItem className="group">
                <MailIcon className="text-neutral-500 duration-200 ease-out group-hover:text-purple-700" />
                Save & Send Mail
              </DropdownMenuItem>
              <DropdownMenuItem className="group">
                <SmsIcon className="text-neutral-500 duration-200 ease-out group-hover:text-purple-700" />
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
      </div>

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
    </>
  );
};

export default NewInvoiceModal;
