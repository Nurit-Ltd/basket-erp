"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight, MoreVertical } from "lucide-react";
import {
  BrowesSmallIcon,
  CalendarSmallIcon,
  ChangeStatusIcon,
  CreateNewPlusIcon,
  CustomerTypeIcon,
  DocumentIcon,
  HashSmallIcon,
  HomeSmallIcon,
  InfoSmallIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  ShowLink,
  TagSmallIcon,
  UserSmallIcon,
  ValidIcon,
  WooIcon,
} from "@/components/shared/svg";
import Link from "next/link";
import {
  AlertFillIcon,
  CreditCardIcon,
  DownloadIcon,
  FileIcon,
  MessageSquareIcon,
  PrintIcon,
  TrashFillIcon,
  UserIcon,
} from "@/components/shared/svgs";

import { formatFileSize, getFileType } from "@/lib/utils";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import InlineEditableField from "@/components/shared/inlineEditableField";
import BadgeSelect from "@/components/shared/badgeSelect";
import StatusBadge from "@/components/shared/statusBadge";
import { customerTypesData } from "@/data/customer-types.data";

const statusBadge = (status) => {
  if (status === "Pending") return "bg-blue-100 text-blue-800";
  if (status === "Invoiced") return "bg-purple-100 text-purple-800";
  if (status === "Accepted") return "bg-green-100 text-green-700";
  if (status === "Expired") return "bg-yellow-100 text-yellow-800";
  if (status === "Declined") return "bg-red-100 text-red-800";
  return "bg-neutral-1100/3 text-neutral-700";
};

const QuotationDetailsModal = ({ quotation, onClose }) => {
  // Get customer details from the quotation (linked from customers.data.js)
  const customerData = quotation?.customerDetails;

  // Editable customer details state
  const [customerDetails, setCustomerDetails] = useState({
    mobile: customerData?.phone || "",
    email: customerData?.email || "",
    address: customerData?.address || "",
    name: customerData?.name || quotation?.customer || "",
  });
  const [customerType, setCustomerType] = useState(
    customerData?.type || "Individual",
  );
  const [customerStatus, setCustomerStatus] = useState(
    Array.isArray(customerData?.status)
      ? customerData.status[0]
      : customerData?.status || "Active",
  );
  const [quotationStatuses, setQuotationStatuses] = useState(
    Array.isArray(quotation?.statuses) ? quotation.statuses.flat() : [],
  );
  const [salesPerson, setSalesPerson] = useState(
    quotation?.salesPerson || "N/A",
  );
  const [createdBy, setCreatedBy] = useState(quotation?.createdBy || "N/A");
  const [customerNote, setCustomerNote] = useState(quotation?.note || "");

  // Control which dropdown is open (only one at a time)
  const [openDropdown, setOpenDropdown] = useState(null);

  const quotationStatusOptions = [
    { label: "Pending" },
    { label: "Accepted" },
    { label: "Invoiced" },
    { label: "Expired" },
    { label: "Declined" },
  ];

  const customerStatusOptions = [
    { label: "Active", onClick: () => setCustomerStatus("Active") },
    { label: "Inactive", onClick: () => setCustomerStatus("Inactive") },
    { label: "Overdue", onClick: () => setCustomerStatus("Overdue") },
    { label: "Blocked", onClick: () => setCustomerStatus("Blocked") },
  ];

  const salesPersonsList = [
    { label: "Fahim Mohammad Azhar" },
    { label: "John Doe" },
    { label: "Jane Smith" },
  ];

  const createdByList = [
    { label: "Fahim Mohammad Azhar" },
    { label: "Admin User" },
    { label: "System" },
  ];

  const handleCustomerDetailChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  if (!quotation) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl leading-none font-semibold tracking-tight">
                  {quotation.id}
                </h1>
                <div className="flex items-center gap-1 text-sm">
                  {(Array.isArray(quotation.statuses)
                    ? quotation.statuses
                    : []
                  ).map((s) => (
                    <Badge
                      key={s}
                      className={`rounded-sm px-2 py-1 shadow-none ${statusBadge(s)}`}
                    >
                      {s}
                    </Badge>
                  ))}
                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs leading-none text-neutral-700">
                    <span>{quotation.customer} -</span>
                    <span className="ml-1">
                      {quotation.id.length > 10
                        ? `${quotation.id.slice(0, 5)}...${quotation.id.slice(-5)}`
                        : quotation.id}
                    </span>
                  </div>
                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {quotation.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <DropdownMenu
                  open={openDropdown === "status"}
                  onOpenChange={(open) =>
                    setOpenDropdown(open ? "status" : null)
                  }
                >
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 gap-2 border-none px-3 py-2 font-semibold duration-200 ease-out focus-visible:ring-0">
                      <span className="relative">
                        Change Status
                        <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3" />
                      </span>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="border-neutral-1100/6 text-neutral-1100 pop-shadow-sm w-50 border-4 bg-neutral-100 font-semibold"
                  >
                    <DropdownMenuItem className="cursor-pointer text-sm hover:bg-purple-100">
                      Accepteds
                    </DropdownMenuItem>
                    <DropdownMenuItem className="border-neutral-1100/6 cursor-pointer border-b pb-2 text-sm hover:bg-purple-100">
                      Convert to Invoice
                    </DropdownMenuItem>
                    <DropdownMenuItem className="mt-1 cursor-pointer text-sm text-red-800 hover:bg-red-100">
                      Declined
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu
                  open={openDropdown === "actions"}
                  onOpenChange={(open) =>
                    setOpenDropdown(open ? "actions" : null)
                  }
                >
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm p-1.5 duration-200 ease-out focus-visible:ring-0">
                      <ChangeStatusIcon className="text-neutral-1100 h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 w-50 border-4 bg-neutral-100 font-semibold"
                  >
                    <DropdownMenuItem className="cursor-pointer text-sm hover:bg-purple-100">
                      Add Quotation
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer text-sm hover:bg-purple-100">
                      Add Order
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer text-sm hover:bg-purple-100">
                      Create New Sale
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer text-sm hover:bg-purple-100">
                      Add Payment
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu
                  open={openDropdown === "more"}
                  onOpenChange={(open) => setOpenDropdown(open ? "more" : null)}
                >
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 p-1.5 duration-200 ease-out focus-visible:ring-0">
                      <MoreVertical className="text-neutral-1100 h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 w-57.5 border-4 bg-neutral-100 font-semibold"
                  >
                    <DropdownMenuItem className="group cursor-pointer text-sm hover:bg-purple-100">
                      <PrintIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Print Quotation
                    </DropdownMenuItem>

                    <DropdownMenuItem className="border-neutral-1100/3 group cursor-pointer border-b pb-2 text-sm hover:bg-purple-100">
                      <DownloadIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Download PDF
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group cursor-pointer text-sm hover:bg-purple-100">
                      <MessageSquareIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Send SMS
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group cursor-pointer text-sm hover:bg-purple-100">
                      <MailSmallIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Send Email
                    </DropdownMenuItem>

                    <DropdownMenuItem className="border-neutral-1100/3 group cursor-pointer border-t pt-2 text-sm text-red-600 hover:bg-red-500/10">
                      <TrashFillIcon className="group-hover:text-red-700" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="mt-2 grid grid-cols-3 gap-2 px-2">
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Issue Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {quotation.date}
              </p>
            </Card>
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Expiry Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {quotation.validUntil}
              </p>
            </Card>
            <Card className="text-neutral-1100 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Quotation Amount</p>
              <p className="mt-2 text-2xl font-light">{quotation.amount}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="item-details" className="mt-6 gap-0">
            {/* Tab Buttons */}
            <div className="border-neutral-1100/6 border-b px-2">
              <TabsList className="flex items-center justify-center rounded-none bg-transparent p-0">
                {[
                  { value: "item-details", label: "Item Details" },
                  { value: "customer", label: "Customer" },

                  { value: "others", label: "Others" },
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
            <TabsContent value="item-details">
              <div>
                <div>
                  {/* Table */}
                  <div className="overflow-visible rounded-lg">
                    <div className="relative overflow-visible overflow-x-auto">
                      <table className="w-full border-separate border-spacing-y-1 px-3 py-3">
                        <thead>
                          <tr className="text-xs text-neutral-700">
                            <th className="px-6 text-left font-semibold">
                              Items/Services
                            </th>

                            <th className="px-6 text-right font-semibold">
                              Quantity
                            </th>

                            <th className="min-w-24 text-right font-semibold">
                              Unit Price
                            </th>

                            <th className="w-full px-3.5 py-1 text-right font-semibold">
                              Tax %
                            </th>

                            <th className="px-6 py-1 text-right font-semibold">
                              Discount
                            </th>
                            <th className="px-6 py-1 text-right font-semibold">
                              Total
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {(Array.isArray(quotation.purchaseList)
                            ? quotation.purchaseList
                            : []
                          ).map((item, idx) => (
                            <tr key={idx} className="bg-neutral-100">
                              <td className="rounded-sm px-3 py-3">
                                <div className="text-neutral-1100 block max-w-[38ch] truncate text-sm font-medium">
                                  {item.itemName}
                                </div>
                                <div className="text-xs text-neutral-700">
                                  {item.sku}
                                </div>
                              </td>

                              <td className="text-neutral-1100 px-6 py-5 text-right text-sm font-medium">
                                {item.quantity}
                              </td>

                              <td className="text-neutral-1100 py-5 text-right text-sm font-medium">
                                {item.unitPrice}
                              </td>

                              <td className="text-neutral-1100 px-3.5 py-5 text-right text-sm font-medium">
                                {item.taxRate}
                              </td>

                              <td className="text-neutral-1100 rounded-r-sm px-6 py-5 text-right text-sm font-medium">
                                {item.discount}
                              </td>
                              <td className="text-neutral-1100 rounded-r-sm px-6 py-5 text-right text-sm font-medium">
                                {item.total}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="ml-auto py-3">
                    <div className="flex justify-end px-5">
                      <div className="w-full max-w-101 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-1100 text-sm font-bold">
                            Sub Total
                          </span>
                          <span className="text-neutral-1100 text-sm font-bold">
                            {quotation.amount}.00
                          </span>
                        </div>
                        <div className="bg-neutral-1100/6 my-2 h-px w-full"></div>
                        <div className="text-neutral-1100 flex justify-between text-sm">
                          <span>Discount</span>
                          <span>
                            {Number(quotation.discount ?? 0).toLocaleString()}
                            .00
                          </span>
                        </div>
                        <div className="text-neutral-1100 flex justify-between text-sm">
                          <span>Shipping Charges</span>
                          <span>
                            {Number(quotation.shipping ?? 0).toLocaleString()}
                            .00
                          </span>
                        </div>
                        <div className="text-neutral-1100 flex justify-between text-sm">
                          <span>Adjustments</span>
                          <span>
                            {Number(
                              quotation.adjustments ?? 0,
                            ).toLocaleString()}
                            .00
                          </span>
                        </div>
                        <div className="text-neutral-1100 flex justify-between text-sm">
                          <span>Paid</span>
                          <span>{quotation.paid}.00</span>
                        </div>
                        <div className="bg-neutral-1100/6 my-2 h-px w-full"></div>
                        <div className="flex justify-between text-sm">
                          <span className="font-bold text-blue-700">
                            Total (BDT)
                          </span>
                          <span className="font-bold text-blue-700">
                            {quotation.amount}.00
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="px-2">
              <div className="px-6 py-6 font-medium text-neutral-700">
                <div className="mx-auto max-w-6xl space-y-5">
                  <div className="items-start gap-6 space-y-3 *:grid-cols-[128px_1fr]">
                    {/* Mobile */}
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <PhoneSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Mobile</span>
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
                        <span className="text-sm text-neutral-700">Email</span>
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
                        <span className="text-sm text-neutral-700">Name</span>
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
                        {customerData?.Id || "N/A"}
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
                        <span className="text-sm text-neutral-700">Status</span>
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

                    {/* Dates */}
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Dates</span>
                      </div>
                      <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                        <span>
                          <span className="text-neutral-500">
                            Created date:{" "}
                          </span>
                          {customerData?.createdDate || "N/A"}
                        </span>
                        <span>
                          <span className="text-neutral-500">
                            Last purchase date:{" "}
                          </span>
                          {customerData?.lastPurchaseDate || "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Source */}
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <BrowesSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Source</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-purple-700">
                          <WooIcon />
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          {customerData?.source || quotation?.platform || "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <TagSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-0.5">
                        {(customerData?.tags || []).map((tag) => (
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
            </TabsContent>

            <TabsContent value="others">
              <div className="border-neutral-1100/6 space-y-3 border-b p-6 pb-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <AlertFillIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Status</span>
                  </div>
                  <div className="flex gap-1">
                    <BadgeSelect
                      multiple
                      defaultValue={quotationStatuses}
                      options={quotationStatusOptions}
                      onChange={setQuotationStatuses}
                    >
                      <div className="flex flex-wrap gap-1">
                        {quotationStatuses.length > 0 ? (
                          quotationStatuses.map((s) => (
                            <StatusBadge
                              key={s}
                              status={s}
                              variant="quotations"
                              showDot={false}
                            />
                          ))
                        ) : (
                          <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                            N/A
                          </Badge>
                        )}
                      </div>
                    </BadgeSelect>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <DocumentIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Invoice</span>
                  </div>
                  <div className="flex gap-1">
                    {quotation?.invoice ? (
                      <div className="hover:text-purple-1000 group flex cursor-pointer items-center gap-1 rounded-sm px-2 py-1 text-sm font-semibold text-purple-700 duration-500">
                        <span className="relative flex">
                          {quotation.invoice}
                          <span className="group-hover:bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                        </span>
                        <ShowLink className="group-hover:text-purple-1000 h-3.5 w-3.5 text-purple-700 duration-500" />
                      </div>
                    ) : (
                      <span className="text-neutral-1100 text-sm font-medium">
                        N/A
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <UserSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Sales Person</span>
                  </div>
                  <div className="flex gap-1">
                    <BadgeSelect
                      defaultValue={salesPerson}
                      options={salesPersonsList.map((person) => ({
                        label: person.label,
                        onClick: () => setSalesPerson(person.label),
                      }))}
                    >
                      <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                        {salesPerson}
                      </Badge>
                    </BadgeSelect>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <FileIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Created By</span>
                  </div>
                  <div className="flex gap-1">
                    <BadgeSelect
                      defaultValue={createdBy}
                      options={createdByList.map((person) => ({
                        label: person.label,
                        onClick: () => setCreatedBy(person.label),
                      }))}
                    >
                      <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                        {createdBy}
                      </Badge>
                    </BadgeSelect>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <MessageSquareIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Note</span>
                  </div>
                  <InlineEditableField
                    value={customerNote}
                    onSave={(val) => setCustomerNote(val)}
                    placeholder="N/A"
                    inputClassName="text-neutral-1100 font-medium"
                  />
                </div>
              </div>

              <div className="p-6">
                <p className="text-neutral-1100 text-sm font-medium tracking-[0.02em]">
                  Attachments
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {(quotation.attachments || []).map((attachment) => {
                    const fileType = getFileType(attachment.name);
                    return (
                      <Link
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={attachment.id}
                        className="border-neutral-1100/6 hover:bg-neutral-1100/3 flex cursor-pointer items-center gap-3 overflow-hidden rounded-sm border bg-transparent text-sm font-medium duration-300 hover:border-purple-600"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden">
                          {fileType === "image" ? (
                            <Image
                              src={attachment.url}
                              alt={attachment.name}
                              width={64}
                              height={64}
                              unoptimized
                              className="h-full w-full object-cover"
                            />
                          ) : fileType === "pdf" ? (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-purple-100">
                              <FileIcon className="h-5 w-5 text-purple-600" />
                              <span className="mt-1 text-[10px] font-bold text-purple-600">
                                PDF
                              </span>
                            </div>
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-neutral-200">
                              <FileIcon className="h-6 w-6 text-neutral-500" />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col overflow-hidden">
                          <p
                            className="text-neutral-1100 truncate text-sm font-semibold tracking-[0.02em]"
                            title={attachment.name}
                          >
                            {attachment.name}
                          </p>
                          <span className="text-[11px] font-medium tracking-[0.02em] text-neutral-500">
                            {formatFileSize(attachment.size)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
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
          onClick={onClose}
          className="bg-purple-800 px-3 py-2 text-white duration-500 hover:bg-purple-400"
        >
          <span className="relative">
            Next : Mark as Accepted
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>

      {/* Close Button */}

      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-22 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default QuotationDetailsModal;
