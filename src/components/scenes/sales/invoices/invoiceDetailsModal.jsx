"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  ChevronRight,
  Download,
  Edit,
  ExternalLink,
  Globe,
  Hash,
  Home,
  Info,
  Mail,
  MoreVertical,
  Phone,
  Tag,
  User,
  UserCircle,
} from "lucide-react";
import {
  BrowesSmallIcon,
  CalendarSmallIcon,
  ChangeStatusIcon,
  CreateNewPlusIcon,
  CustomerTypeIcon,
  HashSmallIcon,
  HomeSmallIcon,
  InfoSmallIcon,
  MailIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  PrintIcon,
  TagSmallIcon,
  UserSmallIcon,
  WooIcon,
} from "@/components/shared/svg";
import Link from "next/link";
import {
  AlertFillIcon,
  CreditCardIcon,
  FileIcon,
  MessageSquareIcon,
  TrashFillIcon,
  UserIcon,
} from "@/components/shared/svgs";
import { formatFileSize, getFileType } from "@/lib/utils";
import Image from "next/image";
import InlineEditableField from "@/components/shared/inlineEditableField";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import BadgeSelect from "@/components/shared/badgeSelect";
import StatusBadge from "@/components/shared/statusBadge";
import { customerTypesData } from "@/data/customer-types.data";
import { salesPersonsList, createdByList } from "@/data/invoices.data";

const InvoiceDetailsModal = ({ invoice, onClose }) => {
  const [customerDetails, setCustomerDetails] = useState({
    phone: invoice?.customerDetails?.phone || "",
    email: invoice?.customerDetails?.email || "",
    address: invoice?.customerDetails?.address || "",
    name: invoice?.customerDetails?.name || "",
  });
  const [customerNote, setCustomerNote] = useState(invoice?.customerNote || "");
  const [customerType, setCustomerType] = useState(
    invoice?.customerDetails?.type || "N/A",
  );
  const [salesPerson, setSalesPerson] = useState(invoice?.salesPerson || "N/A");
  const [createdBy, setCreatedBy] = useState(invoice?.createdBy || "N/A");
  const [invoiceStatuses, setInvoiceStatuses] = useState(
    Array.isArray(invoice?.statuses) ? invoice.statuses : [],
  );

  const invoiceStatusOptions = [
    { label: "Due" },
    { label: "Paid" },
    { label: "Draft" },
    { label: "Partially Paid" },
    { label: "Overdue" },
  ];

  const handleCustomerDetailChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  if (!invoice) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-none bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl font-semibold tracking-tight">
                  {invoice.id}
                </h1>
                <div className="flex items-center gap-1 text-sm">
                  {(Array.isArray(invoice.statuses)
                    ? invoice.statuses
                    : []
                  ).map((s) => (
                    <StatusBadge
                      key={s}
                      status={s}
                      variant="invoice"
                      showDot={false}
                    />
                  ))}
                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs text-neutral-700">
                    <span>{invoice.customer} -</span>
                    <span className="ml-1">
                      {invoice.id.length > 10
                        ? `${invoice.id.slice(0, 5)}...${invoice.id.slice(-5)}`
                        : invoice.id}
                    </span>
                  </div>
                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {invoice.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  className="bg-neutral-1100/3 text-neutral-1100 h-8 gap-2 border-none font-semibold focus-visible:ring-0"
                >
                  <span className="relative">
                    Change Status
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button className="bg-neutral-1100/3 h-8 w-8 rounded-sm">
                  <ChangeStatusIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-neutral-1100/3 h-8 w-8"
                    >
                      <MoreVertical className="text-neutral-1100 h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="pop-shadow-sm border-neutral-1100/6 w-57.5 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold [&>*:not(hr)]:cursor-pointer"
                  >
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
                      <PrintIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />{" "}
                      Print Invoice
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
                      <Download className="text-neutral-500 duration-300 group-hover:text-purple-700" />{" "}
                      Download PDF
                    </DropdownMenuItem>

                    <hr className="border-neutral-1100/6 my-2" />
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
                      <MessageSquareIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />{" "}
                      Send SMS
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
                      <MailIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />{" "}
                      Send Email
                    </DropdownMenuItem>

                    <hr className="border-neutral-1100/6 my-2" />
                    <DropdownMenuItem className="group text-red-700 duration-300 hover:bg-red-100">
                      <TrashFillIcon className="text-red-400 duration-300 group-hover:text-red-700" />{" "}
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="mt-2 flex items-center gap-1 px-2">
            <Card className="shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Issue Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {invoice.date}
              </p>
            </Card>
            <Card className="shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Due Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {/* Due date logic could go here, for now keeping placeholder or using invoice date */}
                {invoice.date}
              </p>
            </Card>
            <Card className="w-full justify-center gap-0 rounded-lg border-none bg-purple-100 px-6 py-4 text-purple-700 shadow-none">
              <p className="text-xs">Due Amount</p>
              <p className="mt-2 text-2xl font-light">
                ${Number(invoice.due ?? 0).toLocaleString()}
              </p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="item-details" className="mt-6">
            {/* Tab Buttons */}
            <div className="border-neutral-1100/6 border-b px-2">
              <TabsList className="flex items-center justify-center rounded-none bg-transparent p-0">
                {[
                  { value: "item-details", label: "Item Details" },
                  { value: "customer", label: "Customer" },
                  { value: "payments", label: "Payments" },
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
              <div className="">
                <div className="rounded-lg bg-white">
                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-separate border-spacing-y-1">
                      <thead className="">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-700">
                            Items/Services
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-semibold text-neutral-700">
                            Quantity
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-semibold text-neutral-700">
                            Unit Price
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-semibold text-neutral-700">
                            Tax %
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-semibold text-neutral-700">
                            Discount
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-semibold text-neutral-700">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody className="">
                        {(Array.isArray(invoice.purchaseList)
                          ? invoice.purchaseList
                          : []
                        ).map((item, idx) => (
                          <tr key={idx} className="rounded-sm bg-neutral-100">
                            <td className="px-4 py-4">
                              <div>
                                <p className="text-neutral-1100 line-clamp-1 text-sm font-medium">
                                  {item.itemName}
                                </p>
                                <p className="text-xs text-neutral-700">
                                  SKU {item.sku}
                                </p>
                              </div>
                            </td>
                            <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                              {Number(item.quantity).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                              {Number(item.unitPrice).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                              {Number(item.taxRate).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                              {Number(item.discount ?? 0).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                              {Number(
                                item.total ??
                                  Number(item.quantity) *
                                    Number(item.unitPrice),
                              ).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 pb-7">
                <div className="flex justify-end px-5">
                  <div className="w-full max-w-md space-y-3">
                    <div className="border-neutral-1100/6 flex justify-between border-b pb-2 text-sm">
                      <span className="text-neutral-1100 text-sm font-bold">
                        Sub Total
                      </span>
                      <span className="text-neutral-1100 text-sm font-bold">
                        {invoice.amount}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Discount</span>
                      <span>
                        {Number(invoice.discount ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Shipping Charges</span>
                      <span>
                        {Number(invoice.shipping ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Adjustments</span>
                      <span>
                        {Number(invoice.adjustments ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Paid</span>
                      <span>{invoice.paid}</span>
                    </div>
                    <div className="border-neutral-1100/6 flex justify-between border-t pt-3 text-base font-semibold">
                      <span className="font-bold text-blue-700">
                        Total (BDT)
                      </span>
                      <span className="font-bold text-blue-700">
                        {invoice.amount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer">
              <div className="px-6 py-4 font-medium text-neutral-700">
                <div className="mx-auto max-w-6xl space-y-5">
                  {/* CONTACT INFO */}
                  <div className="items-start gap-6 space-y-4 *:flex *:*:w-full *:*:first:max-w-32 *:*:first:shrink-0">
                    {/* Mobile */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <PhoneSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Mobile</span>
                      </div>
                      <InlineEditableField
                        value={customerDetails.phone}
                        onSave={(val) =>
                          handleCustomerDetailChange("phone", val)
                        }
                        placeholder="N/A"
                        inputClassName="text-neutral-1100 font-medium"
                      />
                    </div>

                    {/* Email */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <MailSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Email</span>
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
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <HomeSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Address</span>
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
                  <div className="items-start gap-6 space-y-3 *:flex *:*:w-full *:*:first:max-w-32">
                    {/* Name */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <UserSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Name</span>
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
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <HashSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Customer ID</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        {invoice.customerDetails?.Id || "N/A"}
                      </div>
                    </div>

                    {/* Customer Type */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CustomerTypeIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Customer Type</span>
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
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Status</span>
                      </div>
                      <div className="flex">
                        <BadgeSelect>
                          <Badge
                            className={`flex h-6 w-fit items-center gap-2 rounded-sm px-2 text-sm shadow-none ${
                              invoice.customerDetails?.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : invoice.customerDetails?.status === "Inactive"
                                  ? "bg-neutral-1100/6 text-neutral-700"
                                  : invoice.customerDetails?.status ===
                                      "Overdue"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : invoice.customerDetails?.status ===
                                        "Blocked"
                                      ? "bg-red-100 text-red-800"
                                      : "bg-neutral-1100/3 text-neutral-900"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                invoice.customerDetails?.status === "Active"
                                  ? "bg-green-600"
                                  : invoice.customerDetails?.status ===
                                      "Inactive"
                                    ? "bg-neutral-500"
                                    : invoice.customerDetails?.status ===
                                        "Overdue"
                                      ? "bg-yellow-400"
                                      : invoice.customerDetails?.status ===
                                          "Blocked"
                                        ? "bg-red-600"
                                        : "bg-neutral-700"
                              }`}
                            />
                            {invoice.customerDetails?.status || "N/A"}
                          </Badge>
                        </BadgeSelect>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Dates</span>
                      </div>
                      <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                        <span>
                          <span className="text-neutral-500">
                            Created date:
                          </span>
                          {invoice.customerDetails?.createdDate || "N/A"}
                        </span>
                        <span>
                          <span className="text-neutral-500">
                            Last purchase date:
                          </span>
                          {invoice.customerDetails?.lastPurchaseDate || "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Source */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <BrowesSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Source</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-purple-700">
                          <WooIcon />
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          {invoice.customerDetails?.source || "N/A"}
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="items-start gap-6">
                      <div className="flex items-center gap-2">
                        <TagSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Tags </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {(invoice.customerDetails?.tags || []).map((tag) => (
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

            <TabsContent value="payments">
              <div className="flex justify-end px-4 py-4">
                <Button className="inline-flex items-center gap-1 rounded-sm border border-purple-600 px-6 py-3 font-semibold text-purple-700 transition-colors hover:bg-purple-100">
                  <span>
                    <CreateNewPlusIcon className="h-4 w-4 text-purple-700" />
                  </span>
                  <span className="relative">
                    Receive Payment
                    <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                  </span>
                </Button>
              </div>
              <div className="flex w-full flex-col gap-1 px-3 pb-3">
                {(invoice.payments || []).map((payment) => (
                  <div
                    key={payment.paymentId}
                    className="flex items-center justify-between gap-2 rounded-sm bg-neutral-100 px-6 py-4"
                  >
                    <div className="">
                      <Link
                        href={`#`}
                        className="leading-no hover:text-purple-1000 hover:after:bg-purple-1000 relative flex items-center gap-1 text-sm font-semibold text-purple-700 duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-purple-700 after:duration-300 after:content-['']"
                      >
                        {payment.paymentId} <ExternalLink size={16} />
                      </Link>

                      <p className="mt-2 text-sm text-neutral-700">
                        <span>Reference:</span> <span>{payment.reference}</span>
                      </p>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="text-neutral-1100 flex items-center gap-1 text-sm">
                          <CalendarSmallIcon className="h-auto w-3.5 text-neutral-500" />{" "}
                          {payment.date}
                        </div>
                        <div className="text-neutral-1100 flex items-center gap-1 text-sm">
                          <CreditCardIcon className="h-auto w-3.5 text-neutral-500" />{" "}
                          {payment.paymentMethod} ({payment.accountNumber})
                        </div>
                      </div>
                    </div>
                    <span className="text-neutral-1100 text-xl font-semibold">
                      ${payment.amount}
                    </span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="others">
              <div className="">
                <div className="space-y-3 p-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <AlertFillIcon />
                      <span>Status</span>
                    </div>
                    <div className="flex gap-1">
                      <BadgeSelect
                        multiple
                        defaultValue={invoiceStatuses}
                        options={invoiceStatusOptions}
                        onChange={setInvoiceStatuses}
                      >
                        <div className="flex flex-wrap gap-1">
                          {invoiceStatuses.length > 0 ? (
                            invoiceStatuses.map((s) => (
                              <StatusBadge
                                key={s}
                                status={s}
                                variant="invoice"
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
                      <UserIcon />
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
                      <FileIcon />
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
                      <MessageSquareIcon />
                      <span>Customer Note</span>
                    </div>
                    <InlineEditableField
                      value={customerNote}
                      onSave={(val) => setCustomerNote(val)}
                      placeholder="N/A"
                      inputClassName="text-neutral-1100 font-medium"
                    />
                  </div>
                </div>
                <hr className="border-neutral-1100/6" />
                <div className="p-6">
                  <p className="text-neutral-1100 text-sm font-medium tracking-[0.02em]">
                    Attachments
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1">
                    {(invoice.attachments || []).map((attachment) => {
                      const fileType = getFileType(attachment.name);
                      return (
                        <a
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
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Footer Buttons */}
        </div>
      </div>
      <div className="border-neutral-1100/6 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-4">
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
          <span className="relative">
            Next: Receive Payment
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>

      {/* Close Button */}

      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-11 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 !py-0"
      >
        <ChevronRight className="!h-5 !w-auto" />
      </Button>
    </div>
  );
};

export default InvoiceDetailsModal;
