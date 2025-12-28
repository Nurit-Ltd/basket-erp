"use client";

import {
  ArrowSwapIcon,
  BrowesSmallIcon,
  CalendarSmallIcon,
  CustomerTypeIcon,
  DefineConditionPlusIcon,
  DisableIcon,
  EllipsisVertical,
  HashSmallIcon,
  HomeSmallIcon,
  InfoSmallIcon,
  MailIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  SaveCheckIcon,
  SearchIcon,
  TagSmallIcon,
  UserSmallIcon,
  WooIcon,
} from "@/components/shared/svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight, MoreVertical } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { transactions } from "@/data/customer-modal-data";

import ModalBase from "@/components/shared/modalBase";
import { BankNotesIcon, TrashFillIcon } from "@/components/shared/svgs";
import { cn } from "@/lib/utils";
import { useState } from "react";
import InlineEditableField from "@/components/shared/inlineEditableField";
import BadgeSelect from "@/components/shared/badgeSelect";
import StatusBadge from "@/components/shared/statusBadge";
import { customerTypesData } from "@/data/customer-types.data";
import CreateNewQuotationModal from "./modals/create-new-quotation-modal";
import CreateNewOrderModal from "./modals/create-new-order-modal";
import CreateNewInvoiceModal from "./modals/create-new-invoice-modal";
import ReceivePaymentModal from "./modals/receive-payment-modal";

const CustomerDetailsModal = ({ customer, onClose }) => {
  const [selected, setSelected] = useState([]);
  const [isQuotationModalOpen, setIsQuotationModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Control which dropdown is open (only one at a time)
  const [openDropdown, setOpenDropdown] = useState(null);

  // Editable customer details state
  const [customerDetails, setCustomerDetails] = useState({
    mobile: customer?.phone || "",
    email: customer?.email || "",
    address: customer?.address || "",
    name: customer?.name || "",
  });
  const [customerType, setCustomerType] = useState(
    customer?.type || "Individual",
  );
  const [customerStatus, setCustomerStatus] = useState(
    Array.isArray(customer?.status)
      ? customer.status[0]
      : customer?.status || "Active",
  );
  const [notes, setNotes] = useState("");
  const [creditNoteOption, setCreditNoteOption] = useState(
    Array.isArray(customer?.creditNoteStatus)
      ? customer.creditNoteStatus[0]
      : customer?.creditNoteStatus || "Allowed",
  );

  const creditNoteOptions = [
    { label: "Allowed", onClick: () => setCreditNoteOption("Allowed") },
    { label: "Blocked", onClick: () => setCreditNoteOption("Blocked") },
  ];

  const customerStatusOptions = [
    { label: "Active", onClick: () => setCustomerStatus("Active") },
    { label: "Inactive", onClick: () => setCustomerStatus("Inactive") },
    { label: "Overdue", onClick: () => setCustomerStatus("Overdue") },
    { label: "Blocked", onClick: () => setCustomerStatus("Blocked") },
  ];

  const handleCustomerDetailChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAll = (checked) => {
    if (checked) {
      setSelected(transactions.map((t) => t.refId));
    } else {
      setSelected([]);
    }
  };
  if (!customer) return null;

  return (
    <div>
      <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-t-4 border-b-4 border-l-4 bg-white p-0 shadow-none">
        <div className="flex-1 overflow-y-auto rounded-tl-xl">
          <div>
            {/* Header Section */}
            <div className="bg-neutral-100 px-6 py-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-2">
                  <h1 className="text-neutral-1100 text-xl leading-none font-semibold tracking-tight">
                    {customer.name}
                  </h1>
                  <div className="flex items-center text-xs leading-none text-neutral-700">
                    <span># {customer.Id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 gap-2 rounded-sm border-none px-8.5 py-2 font-semibold duration-200 ease-out focus-visible:ring-0"
                  >
                    <span className="relative">
                      Edit
                      <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                    </span>
                  </Button>
                  <DropdownMenu
                    open={openDropdown === "actions"}
                    onOpenChange={(open) =>
                      setOpenDropdown(open ? "actions" : null)
                    }
                  >
                    <DropdownMenuTrigger asChild>
                      <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm px-1.5 py-1.5 duration-200 ease-out">
                        <DefineConditionPlusIcon className="text-neutral-1100 h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      variant="purple"
                      className="w-50"
                    >
                      <DropdownMenuItem
                        onClick={() => setIsQuotationModalOpen(true)}
                        className="px-3 py-2"
                      >
                        Add Quotation
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => setIsOrderModalOpen(true)}
                        className="px-3 py-2"
                      >
                        Add Order
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => setIsInvoiceModalOpen(true)}
                        className="px-3 py-2"
                      >
                        Create New Sale
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setIsPaymentModalOpen(true)}
                        className="px-3 py-2"
                      >
                        Receive Payment
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <DropdownMenu
                    open={openDropdown === "more"}
                    onOpenChange={(open) =>
                      setOpenDropdown(open ? "more" : null)
                    }
                  >
                    <DropdownMenuTrigger asChild>
                      <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm px-1.5 py-1.5 duration-200 ease-out focus-visible:ring-0">
                        <MoreVertical className="text-neutral-1100 h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      variant="purple"
                      className="w-57.5"
                    >
                      <DropdownMenuItem className="group px-3 py-2">
                        <MailIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                        Send SMS
                      </DropdownMenuItem>
                      <DropdownMenuItem className="group px-3 py-2">
                        <MailIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                        Send Email
                      </DropdownMenuItem>
                      <DropdownMenuItem className="group px-3 py-2 text-red-600 hover:bg-red-100!">
                        <DisableIcon className="h-4 w-4 text-red-400 group-hover:text-red-700" />
                        Deactivate Customer
                      </DropdownMenuItem>
                      <DropdownMenuItem className="group px-3 py-2 text-red-600 hover:bg-red-100!">
                        <TrashFillIcon className="h-4 w-4 text-red-400 group-hover:text-red-700" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="gap-0">
              {/* Tab Buttons */}
              <div className="border-neutral-1100/6 border-b px-2">
                <TabsList className="flex items-center justify-center rounded-none bg-transparent p-0">
                  {[
                    { value: "overview", label: "Overview" },
                    { value: "accounts", label: "Accounts" },
                  ].map((tab) => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="data-[state=active]:text-neutral-1100 data-[state=inactive]:hover:border-neutral-1100/14 data-[state=inactive]:hover:text-neutral-1100 rounded-none border-t-0 border-r-0 border-b-2 border-l-0 px-4 py-2 text-center font-semibold text-neutral-700 transition-all duration-300 data-[state=active]:border-purple-700 data-[state=active]:shadow-none"
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Tab Content */}
              <TabsContent value="overview" className="px-2">
                {/* Info Cards */}
                <div className="grid grid-cols-4 gap-1 py-2">
                  <Card className="relative shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
                    <p className="text-xs text-neutral-700">Total Purchase</p>
                    <p className="text-neutral-1100 mt-2 text-2xl font-light">
                      {customer.totalPurchaseAmount}
                    </p>
                    <div className="absolute top-0.5 right-3 h-8 w-8 rounded-sm bg-transparent">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button className="group hover:bg-neutral-1100/6 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                            <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="font-archivo pop-shadow-sm border-neutral-1100/6 w-36 border-4 bg-white"
                        >
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            Refresh
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>
                  <Card className="relative shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
                    <p className="text-xs text-neutral-700">
                      Total Receivables
                    </p>
                    <p className="text-neutral-1100 mt-2 text-2xl font-light">
                      {customer.totalReceivablesAmount}
                    </p>
                    <div className="absolute top-0.5 right-3 h-8 w-8 rounded-sm bg-transparent">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button className="group hover:bg-neutral-1100/6 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                            <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="font-archivo pop-shadow-sm border-neutral-1100/6 w-36 border-4 bg-white"
                        >
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            Refresh
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>
                  <Card className="text-neutral-1100 relative w-full justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
                    <p className="text-xs">Total Paid </p>
                    <p className="mt-2 text-2xl font-light">
                      {customer.totalPaidAmount}
                    </p>
                    <div className="absolute top-0.5 right-3 h-8 w-8 rounded-sm bg-transparent">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button className="group hover:bg-neutral-1100/6 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                            <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="font-archivo pop-shadow-sm border-neutral-1100/6 w-36 border-4 bg-white"
                        >
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            Refresh
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>
                  <Card className="text-neutral-1100 relative w-full justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
                    <p className="text-xs">Credit Note</p>
                    <p className="mt-2 text-2xl font-light">
                      {customer.creditNoteAmount}
                    </p>
                    <div className="absolute top-0.5 right-3 h-8 w-8 rounded-sm bg-transparent">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button className="group hover:bg-neutral-1100/6 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                            <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="font-archivo pop-shadow-sm border-neutral-1100/6 w-36 border-4 bg-white"
                        >
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-1100/6 cursor-pointer px-3 py-2 text-xs">
                            Refresh
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>
                </div>
                <div className="border-neutral-1100/6 border-b">
                  <div className="px-6 py-6 font-medium text-neutral-700">
                    <div className="mx-auto max-w-6xl space-y-5">
                      <div className="items-start gap-6 space-y-3 *:grid-cols-[128px_1fr]">
                        {/* Mobile */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <PhoneSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Mobile
                            </span>
                          </div>
                          <InlineEditableField
                            value={customerDetails.mobile}
                            onSave={(val) =>
                              handleCustomerDetailChange("mobile", val)
                            }
                            placeholder="N/A"
                            inputClassName="text-neutral-1100 font-medium"
                          />
                        </div>

                        {/* Email */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <MailSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Email
                            </span>
                          </div>
                          <InlineEditableField
                            value={customerDetails.email}
                            onSave={(val) =>
                              handleCustomerDetailChange("email", val)
                            }
                            placeholder="N/A"
                            inputClassName="text-neutral-1100 font-medium"
                          />
                        </div>

                        {/* Address */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <HomeSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Address
                            </span>
                          </div>
                          <InlineEditableField
                            value={customerDetails.address}
                            onSave={(val) =>
                              handleCustomerDetailChange("address", val)
                            }
                            placeholder="N/A"
                            inputClassName="text-neutral-1100 font-medium"
                          />
                        </div>
                      </div>

                      {/* DIVIDER */}
                      <hr className="border-neutral-1100/6" />

                      {/* CUSTOMER PROFILE */}
                      <div className="items-start gap-6 space-y-3 *:grid-cols-[128px_1fr]">
                        {/* Name */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <UserSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Name
                            </span>
                          </div>
                          <InlineEditableField
                            value={customerDetails.name}
                            onSave={(val) =>
                              handleCustomerDetailChange("name", val)
                            }
                            placeholder="N/A"
                            inputClassName="text-neutral-1100 font-medium"
                          />
                        </div>

                        {/* Customer ID */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <HashSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Customer ID
                            </span>
                          </div>
                          <div className="text-neutral-1100 text-sm font-medium">
                            {customer?.Id || "N/A"}
                          </div>
                        </div>

                        {/* Customer Type */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <CustomerTypeIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Customer Type
                            </span>
                          </div>
                          <div className="flex">
                            <BadgeSelect
                              defaultValue={customerType}
                              options={customerTypesData.map((type) => ({
                                label: type.label,
                                onClick: () => setCustomerType(type.label),
                              }))}
                            >
                              <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                                {customerType}
                              </Badge>
                            </BadgeSelect>
                          </div>
                        </div>

                        {/* Status */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Status
                            </span>
                          </div>
                          <div className="flex">
                            <BadgeSelect
                              defaultValue={customerStatus}
                              options={customerStatusOptions}
                            >
                              <StatusBadge
                                status={customerStatus}
                                variant="default"
                                showDot={true}
                              />
                            </BadgeSelect>
                          </div>
                        </div>

                        {/* Credit Note */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <BankNotesIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Credit Note
                            </span>
                          </div>
                          <div className="flex">
                            <BadgeSelect
                              defaultValue={creditNoteOption}
                              options={creditNoteOptions}
                            >
                              <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                                {creditNoteOption}
                              </Badge>
                            </BadgeSelect>
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Dates
                            </span>
                          </div>
                          <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                            <span>
                              <span className="text-neutral-500">
                                Created date:{" "}
                              </span>
                              {customer?.createdDate || "N/A"}
                            </span>
                            <span>
                              <span className="text-neutral-500">
                                Last purchase date:{" "}
                              </span>
                              {customer?.lastPurchaseDate || "N/A"}
                            </span>
                          </div>
                        </div>

                        {/* Source */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <BrowesSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Source
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-3xl font-bold text-purple-700">
                              <WooIcon />
                            </span>
                            <span className="text-neutral-1100 text-sm font-medium">
                              {customer?.source || "N/A"}
                            </span>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="grid items-start gap-6">
                          <div className="flex items-center gap-2">
                            <TagSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                            <span className="text-sm text-neutral-700">
                              Tags{" "}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {(customer?.tags || []).map((tag) => (
                              <Badge
                                key={tag}
                                className="text-neutral-1100 bg-neutral-1100/3 rounded-sm px-2 py-1 text-sm leading-none font-medium shadow-none"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-6">
                  <Label className="text-neutral-1100 mb-1 ml-1 block text-sm font-medium">
                    Notes
                  </Label>
                  <InlineEditableField
                    value={notes}
                    onSave={(val) => setNotes(val)}
                    placeholder="Type details or reminders that help your team know this customer better"
                    inputClassName="text-neutral-1100 font-medium"
                  />
                </div>
              </TabsContent>

              <TabsContent value="accounts">
                <div className="min-h-screen bg-white px-2 py-2">
                  <div>
                    <div className="mb-px flex items-center justify-between gap-4 rounded-lg rounded-br-none rounded-bl-none bg-neutral-100 px-1 py-1">
                      <Tabs defaultValue="all" className="flex-1">
                        <TabsList className="flex gap-0.5 border-0 bg-transparent p-0">
                          {[
                            { value: "all", label: "All" },
                            { value: "quotations", label: "Quotations" },
                            { value: "orders", label: "Orders" },
                            { value: "invoices", label: "Invoices" },
                            { value: "payments", label: "Payments" },
                            { value: "returns", label: "Returns" },
                          ].map((tab) => (
                            <TabsTrigger
                              key={tab.value}
                              value={tab.value}
                              className={cn(
                                "text-neutral-1100 data-[state=inactive]:hover:bg-neutral-1100/3 rounded-sm border-0 px-3 py-2 text-xs font-semibold shadow-none! duration-500",
                                "data-[state=active]:text-foreground data-[state=active]:bg-white",
                                "data-[state=inactive]:bg-transparent data-[state=inactive]:text-neutral-700",
                              )}
                            >
                              {tab.label}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                      </Tabs>

                      <div className="relative w-50">
                        {/* icon container */}
                        <div className="pointer-events-none absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                          <SearchIcon className="text-neutral-1100 h-4 w-4" />
                        </div>

                        {/* input */}
                        <Input
                          placeholder="Search"
                          className="border-neutral-1100/31 text-neutral-1100 h-8 w-full rounded-sm border bg-white pl-8 placeholder:text-neutral-500 focus-visible:ring-0"
                        />
                      </div>
                    </div>

                    {/* Table */}
                    <div className="">
                      <Table className="font-archivo overflow-hidden">
                        <TableHeader className="flex flex-col gap-2">
                          <TableRow className="h-8 rounded-lg rounded-tl-none rounded-tr-none border-none bg-neutral-100">
                            {[
                              { label: "Date", min: "min-w-32" },
                              { label: "Type", min: "min-w-36.5" },
                              { label: "Ref. ID#", min: "min-w-32" },
                              {
                                label: "Amount",
                                min: "min-w-40",
                                right: true,
                              },
                              { label: "Status", min: "min-w-40" },
                            ].map((col) => (
                              <TableHead
                                key={col.label}
                                className={`${col.min} h-8 px-1 py-2 text-left ${
                                  col.right ? "text-right" : ""
                                }`}
                              >
                                {["Date", "Type"].includes(col.label) ? (
                                  <div
                                    className={cn(
                                      "-mt-2 flex items-center gap-1 rounded-md pr-0 pl-2",
                                      col.right ? "justify-end" : "",
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "text-xs font-semibold tracking-[0.24px] text-neutral-700",
                                        col.right ? "text-right" : "flex-1",
                                      )}
                                    >
                                      {col.label}
                                    </span>
                                  </div>
                                ) : (
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <div className="group -mt-2 flex h-8 items-center gap-2 rounded-sm pl-2 hover:bg-purple-100">
                                        <span className="flex-1 text-xs font-semibold text-neutral-700">
                                          {col.label}
                                        </span>

                                        <Button
                                          variant="ghost"
                                          className="hover:bg-neutral-1100/6 h-8 rounded-none rounded-r-sm opacity-0 transition-opacity group-hover:opacity-100"
                                        >
                                          <ArrowSwapIcon className="h-5 w-5 text-neutral-600 hover:text-purple-700!" />
                                        </Button>
                                      </div>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                      align="end"
                                      className="pop-shadow-sm border-neutral-1100/6 text-neutral-1100 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                                    >
                                      <DropdownMenuItem className="hover:bg-purple-100">
                                        Newest First
                                      </DropdownMenuItem>
                                      <DropdownMenuItem className="hover:bg-purple-100">
                                        Oldest First
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                )}
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>

                        <TableBody className="flex flex-col gap-0.5 pt-1">
                          {transactions.map((transaction, index) => {
                            const isChecked = selected.includes(
                              transaction.refId,
                            );

                            return (
                              <TableRow
                                key={transaction.refId || index}
                                className={cn(
                                  "group hover:bg-neutral-1100/6 cursor-pointer rounded-md border-none bg-white transition-all duration-300",
                                )}
                              >
                                {/* Date */}
                                <TableCell className="min-w-32 px-2 py-4 align-middle">
                                  <span className="text-neutral-1100 text-sm">
                                    {transaction.date}
                                  </span>
                                </TableCell>

                                {/* Type */}
                                <TableCell className="min-w-36.5 px-2 py-4 align-middle">
                                  <span className="text-neutral-1100 text-sm">
                                    {transaction.type}
                                  </span>
                                </TableCell>

                                {/* Ref ID */}
                                <TableCell className="min-w-32 px-2 py-4 align-middle">
                                  <span className="text-sm font-semibold text-purple-700 uppercase">
                                    {transaction.refId}
                                  </span>
                                </TableCell>

                                {/* Amount */}
                                <TableCell className="text-neutral-1100 min-w-40 py-4 pr-12 text-right align-middle text-base">
                                  {transaction.amount}
                                </TableCell>

                                {/* Status */}
                                <TableCell className="min-w-40 px-2 py-4 align-middle">
                                  <Badge className="rounded-sm border-0 bg-green-100 text-sm font-normal text-green-800 shadow-none">
                                    <span className="mr-1 h-1.5 w-1.5 rounded-full bg-green-600" />
                                    {transaction.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Footer Buttons */}
          </div>
        </div>
        <div className="border-neutral-1100/6 -mt-4 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-4">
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
          <Button
            size="lg"
            className="rounded-sm bg-purple-800 text-white hover:bg-purple-600"
          >
            <span>
              <SaveCheckIcon />
            </span>
            <span className="relative">
              Save Changes
              <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
            </span>
          </Button>
        </div>

        {/* Close Button */}

        <Button
          onClick={onClose}
          className="border-neutral-1100/16 text-purple-1000 absolute top-21 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
        >
          <ChevronRight className="h-5! w-auto!" />
        </Button>
      </div>

      {/* Quotation Modal */}
      <ModalBase
        isModalOpen={isQuotationModalOpen}
        setIsModalOpen={setIsQuotationModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-7xl"
      >
        {({ close }) => <CreateNewQuotationModal onClose={close} />}
      </ModalBase>

      {/* Order Modal */}
      <ModalBase
        isModalOpen={isOrderModalOpen}
        setIsModalOpen={setIsOrderModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-7xl"
      >
        {({ close }) => <CreateNewOrderModal onClose={close} />}
      </ModalBase>

      {/* Invoice Modal */}
      <ModalBase
        isModalOpen={isInvoiceModalOpen}
        setIsModalOpen={setIsInvoiceModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-7xl"
      >
        {({ close }) => <CreateNewInvoiceModal onClose={close} />}
      </ModalBase>

      {/* Payment Modal */}
      <ModalBase
        isModalOpen={isPaymentModalOpen}
        setIsModalOpen={setIsPaymentModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-319!"
      >
        {({ close }) => <ReceivePaymentModal onClose={close} />}
      </ModalBase>
    </div>
  );
};

export default CustomerDetailsModal;
