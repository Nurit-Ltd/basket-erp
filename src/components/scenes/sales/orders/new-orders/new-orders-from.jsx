"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, Plus } from "lucide-react";
import { useRef, useState } from "react";

import {
  CalendarIcon,
  CustomizeViewIcon,
  MailIcon,
  PrintIcon,
  SmsIcon,
} from "@/components/shared/svg";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup } from "@/components/ui/radio-group";
import { format } from "date-fns";

import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import CustomerSelectField from "@/components/shared/customerSelectField";
import DocumentItemsTable from "@/components/shared/documentItemsTable";
import DocumentSummaryCard from "@/components/shared/documentSummaryCard";
import ModalBase from "@/components/shared/modalBase";
import PageHeader from "@/components/shared/pageHeader";
import PaymentList from "@/components/shared/paymentList";
import { Card } from "@/components/ui/card";
import { CustomerList } from "@/data/invoice-form-data";
import NewCustomerModal from "../../customers/new-customer/new-customer-modal";

export default function NewOrdersForm() {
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

  const customerList = CustomerList;
  const [summaryDiscount, setSummaryDiscount] = useState("");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [totalQuantity, setTotalQuantity] = useState("");
  const [customers, setCustomers] = useState(["Customer 1", "Customer 2"]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("auto");
  const [prefix, setPrefix] = useState("ORD-");
  const [nextNumber, setNextNumber] = useState("005");
  const [invoiceNumber, setInvoiceNumber] = useState("ORD-202500005");
  const [isManual, setIsManual] = useState(false);
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [courier, setCourier] = useState("Redx");
  const [cashOnDelivery, setCashOnDelivery] = useState(false);
  const [isNewCustomerModalOpen, setIsNewCustomerModalOpen] = useState(false);
  const [isCustomerSelectOpen, setIsCustomerSelectOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const addCustomer = () => {
    setIsCustomerSelectOpen(false);
    setIsNewCustomerModalOpen(true);
  };

  const handleDropdownOpen = (dropdownId) => {
    setActiveDropdown(dropdownId);
  };

  const handleDropdownClose = () => {
    setActiveDropdown(null);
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
    <div className="font-archivo pt-6">
      <div className="mb-11 px-6">
        <PageHeader title="Create New Order" />
      </div>
      <div className="flex w-full flex-col items-start pb-20 2xl:flex-row 2xl:pr-6">
        <div className="flex w-full flex-1 grow flex-col">
          <div className="space-y-4 bg-linear-to-b from-neutral-100 to-white px-6 pb-6">
            <div className="flex items-center gap-6">
              <div className="w-full space-y-1 md:max-w-95">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Order Source <span className="text-red-500">*</span>
                </Label>
                <Select>
                  <SelectTrigger
                    variant="primary"
                    className="border-neutral-1100/31 w-full rounded-sm bg-white"
                  >
                    <SelectValue placeholder="Select Order Source" />
                  </SelectTrigger>
                  <SelectContent variant="primary">
                    <SelectItem value="person1">System</SelectItem>
                    <SelectItem value="person2">System 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full space-y-1 md:max-w-95">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Order Number <span className="text-red-500">*</span>
                </Label>

                <div className="relative w-full">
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
              <div className="w-full space-y-1 md:max-w-61.5">
                <Label
                  htmlFor="invoice-date"
                  className="text-neutral-1100 text-sm font-medium"
                >
                  Order Date <span className="text-red-500">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger
                    id="invoice-date"
                    variant="primary"
                    className="w-full max-w-61.5"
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
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      variant="primary"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="flex w-full items-center gap-1">
              <CustomerSelectField
                id="customer"
                label="Customer"
                required
                customerList={customerList}
                selectedCustomer={selectedCustomer}
                value={selectedCustomer?.id}
                isOpen={isCustomerSelectOpen}
                onOpenChange={setIsCustomerSelectOpen}
                onSelectCustomer={setSelectedCustomer}
                inputValue={inputValue}
                onInputValueChange={setInputValue}
                onCreateNew={addCustomer}
                onPlusButtonClick={addCustomer}
              />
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
                  <div>
                    <Label className="text-neutral-1100 text-sm font-medium">
                      Sales Person
                    </Label>
                    <Select>
                      <SelectTrigger
                        variant="primary"
                        className="border-neutral-1100/31 text-neutral-1100 h-8 w-full max-w-95 rounded-sm bg-white"
                      >
                        <SelectValue placeholder="Select sales person" />
                      </SelectTrigger>
                      <SelectContent variant="primary">
                        <SelectItem value="person1">Sales Person 1</SelectItem>
                        <SelectItem value="person2">Sales Person 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-neutral-1100 text-sm font-medium">
                      Customer Notes
                    </Label>
                    <Textarea
                      variant="primary"
                      placeholder="Write customer notes here"
                      className="border-neutral-1100/31 h-16 w-full max-w-95 rounded-sm border bg-white focus-visible:ring-0"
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
            <div className="w-full space-y-4 pt-8">
              <div className="space-y-4">
                <h1 className="text-neutral-1100 mb-4 text-lg font-semibold">
                  Courier
                </h1>

                <div className="flex">
                  <div className="w-full max-w-95 space-y-4">
                    <Label className="text-neutral-1100 text-sm font-medium">
                      Courier/Deliver By
                    </Label>

                    <Select value={courier} onValueChange={setCourier}>
                      <SelectTrigger
                        variant="primary"
                        className="border-neutral-1100/31 text-neutral-1100 w-full bg-white text-sm"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent variant="primary">
                        <SelectItem value="Redx">Redx</SelectItem>
                        <SelectItem value="Pathao">Pathao</SelectItem>
                        <SelectItem value="Steadfast">Steadfast</SelectItem>
                      </SelectContent>
                    </Select>

                    <CheckboxWithLabel
                      label="Cash on Delivery"
                      checked={cashOnDelivery}
                      onCheckedChange={(checked) => setCashOnDelivery(checked)}
                      className="w-fit"
                      textColor={` duration-200 ease-out
                        ${
                          cashOnDelivery
                            ? "text-neutral-1100"
                            : "text-neutral-500"
                        }`}
                    />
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

            <PaymentList itemBgColor="bg-white" />
          </div>
        </div>

        <div className="flex w-full max-w-full p-6 min-[1536px]:max-w-120 min-[1800px]:max-w-140 2xl:p-0">
          <div className="bg-neutral-1100/3 flex min-h-237.5 w-full grow flex-col rounded-2xl px-2 pb-2">
            <div className="flex h-full flex-1 flex-col">
              <div className="flex items-center justify-between px-2 py-6">
                <h1 className="text-base leading-none font-semibold">
                  Preview
                </h1>
                <Button
                  variant="primaryLink"
                  icon={<CustomizeViewIcon className="h-4 w-4" />}
                  iconPosition="left"
                >
                  Configure
                </Button>
              </div>

              <Card className="flex h-full w-full flex-1 grow flex-col rounded-lg border-none bg-white shadow-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-neutral-1100/3 sticky bottom-0 z-50 h-20 min-w-full border-t bg-white pt-1.5 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-700">Need more fields?</span>

              <Button variant="primaryLink">Customize Form</Button>
            </div>
            <div className="bg-neutral-1100/6 h-4 w-px"></div>

            <Button
              variant="primaryLink"
              icon={<CustomizeViewIcon className="h-4 w-4" />}
              iconPosition="left"
            >
              Settings
            </Button>
          </div>

          {/* Right section: Cancel and Save Order buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="secondaryCustom"
              className="w-24 px-6 text-sm font-semibold"
            >
              Cancel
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
                className="text-sm font-semibold"
              >
                Save Order
              </Button>
              <DropdownMenuContent
                align="end"
                variant="primary"
                className="text-neutral-1100 pop-shadow-sm w-50 border-4 border-neutral-200 bg-white px-2 text-sm font-semibold"
              >
                <DropdownMenuItem className="border-neutral-1100/6 cursor-pointer border-b pb-2 hover:bg-purple-100">
                  Save as Draft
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
        </div>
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
    </div>
  );
}
