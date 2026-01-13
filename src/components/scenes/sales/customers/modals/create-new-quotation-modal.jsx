import NewCustomerModal from "@/components/scenes/sales/customers/new-customer/new-customer-modal";
import Attachment from "@/components/shared/attachment";
import CustomerSelectField from "@/components/shared/customerSelectField";
import DocumentItemsTable from "@/components/shared/documentItemsTable";
import DocumentSummaryCard from "@/components/shared/documentSummaryCard";
import ModalBase from "@/components/shared/modalBase";
import {
  CalendarIcon,
  CreateNewPlusIcon,
  CustomizeViewIcon,
  MailIcon,
  PrintIcon,
  SmsIcon,
  ValidIcon,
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CustomerList } from "@/data/invoice-form-data";
import { format } from "date-fns";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import { useRef, useState } from "react";

const CreateNewQuotationModal = ({ onClose }) => {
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

  const [summaryDiscount, setSummaryDiscount] = useState("");
  const [summaryDiscountType, setSummaryDiscountType] = useState("%");
  const [shippingCharges, setShippingCharges] = useState("");
  const [shippingChargesType, setShippingChargesType] = useState("%");
  const [adjustment, setAdjustment] = useState("");
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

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
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r bg-white">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div className="px-6 py-7.5">
          <h1 className="text-neutral-1100 text-xl leading-none font-semibold">
            Create New Quotation
          </h1>
        </div>
        <div>
          <div className="space-y-4 bg-neutral-100 px-6 py-6">
            <CustomerSelectField
              id="customer"
              label="Customer"
              required
              wrapperClassName="flex flex-col gap-2"
              labelClassName="text-neutral-1100  text-sm font-medium"
              rowClassName="flex items-center gap-1"
              customerList={customerList}
              selectedCustomer={selectedCustomer}
              value={selectedCustomer?.id}
              onSelectCustomer={setSelectedCustomer}
              inputValue={inputValue}
              onInputValueChange={setInputValue}
              triggerSize="sm"
              triggerClassName="flex w-full max-w-120 gap-2"
              searchInputClassName="h-8 w-full"
              createNewIcon={<CreateNewPlusIcon />}
              createNewButtonClassName="flex px-3"
              onCreateNew={() => setIsNewCustomerModalOpen(true)}
              plusButtonVariant={null}
              plusButtonUnderline={null}
              plusButtonClassName="flex h-8 w-8 items-center justify-center rounded-sm border border-purple-600 duration-200 ease-out hover:bg-purple-100"
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="spy-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Quotation Number <span className="text-red-500">*</span>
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
            <div className="grid max-w-129 grid-cols-2 gap-6">
              <div className="space-y-1">
                <Label
                  htmlFor="invoice-date"
                  className="text-neutral-1100 text-sm font-medium"
                >
                  Quotation Date <span className="text-red-500">*</span>
                </Label>
                <Popover
                  open={isQuotationCalendarOpen}
                  onOpenChange={setIsQuotationCalendarOpen}
                >
                  <PopoverTrigger
                    id="invoice-date"
                    variant="primary"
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

              <div className="space-y-1">
                <Label
                  htmlFor="due-date"
                  className="text-neutral-1100 flex items-center gap-1 text-sm font-medium"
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
                    variant="primary"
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
            <DocumentItemsTable
              title="Item Table"
              items={items}
              setItems={setItems}
              itemOptions={itemOptions}
            />

            <div className="flex items-center gap-3">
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

            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Label className="text-neutral-1100 text-sm font-medium">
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
              />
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
            Save Quotation
          </Button>
          <DropdownMenuContent
            align="end"
            variant="primary"
            className="w-50 px-2 text-sm font-semibold"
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
