"use client";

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

import {
  customerModalData,
  othersModalData,
} from "@/data/quotation-modal-data";
import { formatFileSize, getFileType } from "@/lib/utils";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusBadge = (status) => {
  if (status === "Pending") return "bg-blue-100 text-blue-800";
  if (status === "Invoiced") return "bg-purple-100 text-purple-800";
  if (status === "Accepted") return "bg-green-100 text-green-700";
  if (status === "Expired") return "bg-yellow-100 text-yellow-800";
  if (status === "Declined") return "bg-red-100 text-red-800";
  return "bg-neutral-1100/3 text-neutral-700";
};

const QuotationDetailsModal = ({ quotation, onClose }) => {
  if (!quotation) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-none bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl font-semibold tracking-tight">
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
                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs text-neutral-700">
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-neutral-1100/3 text-neutral-1100 h-8 gap-2 border-none font-semibold hover:bg-neutral-300 focus-visible:ring-0"
                    >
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-neutral-1100/3 h-8 w-8 rounded-sm hover:bg-neutral-300 focus-visible:ring-0">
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-neutral-1100/3 h-8 w-8 hover:bg-neutral-300 focus-visible:ring-0"
                    >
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
            <TabsContent value="item-details" className="">
              <div className="">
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

                            <th className="px-6 text-right font-medium">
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
                            {quotation.amount}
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
                          <span>{quotation.paid}</span>
                        </div>
                        <div className="bg-neutral-1100/6 my-2 h-px w-full"></div>
                        <div className="flex justify-between text-sm">
                          <span className="font-bold text-blue-700">
                            Total (BDT)
                          </span>
                          <span className="font-bold text-blue-700">
                            {quotation.amount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="px-2">
              {customerModalData.map((quotation, index) => (
                <div
                  key={index}
                  className="px-6 py-6 font-medium text-neutral-700"
                >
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
                        <div className="text-neutral-1100 text-sm font-medium">
                          {quotation.mobile}
                        </div>
                      </div>

                      {/* Email */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <MailSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                          <span className="text-sm text-neutral-700">
                            Email
                          </span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {quotation.email}
                        </div>
                      </div>

                      {/* Address */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <HomeSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                          <span className="text-sm text-neutral-700">
                            Address
                          </span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {quotation.address}
                        </div>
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
                        <div className="text-neutral-1100 text-sm font-medium">
                          {quotation.name}
                        </div>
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
                          {quotation.customerId}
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
                        <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                          {quotation.customerType}
                        </Badge>
                      </div>

                      {/* Status */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                          <span className="text-sm text-neutral-700">
                            Status
                          </span>
                        </div>
                        <Badge
                          className={`flex w-fit items-center gap-2 rounded-sm px-2 text-sm font-medium shadow-none ${
                            quotation.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : ""
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              quotation.status === "Active"
                                ? "bg-green-600"
                                : ""
                            }`}
                          />
                          {quotation.status}
                        </Badge>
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
                              Created date:
                            </span>
                            {quotation.createdDate}
                          </span>
                          <span>
                            <span className="text-neutral-500">
                              Last purchase date:
                            </span>
                            {quotation.lastDate}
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
                            {quotation.source}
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
                          {(quotation.tag || []).map((tag) => (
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
              ))}
            </TabsContent>

            <TabsContent value="others">
              {othersModalData.map((others, index) => (
                <div
                  key={index}
                  className="border-neutral-1100/6 space-y-3 border-b p-6 pb-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <AlertFillIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Status</span>
                    </div>
                    <div className="flex gap-1">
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
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <DocumentIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Invoice</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="hover:text-purple-1000 group flex cursor-pointer items-center gap-1 rounded-sm px-2 py-1 text-sm font-semibold text-purple-700 duration-500">
                        <span className="relative flex">
                          {others.invoice}
                          <span className="group-hover:bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                        </span>
                        <ShowLink className="group-hover:text-purple-1000 h-3.5 w-3.5 text-purple-700 duration-500" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <UserSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Sales Person</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="text-neutral-1100 bg-neutral-1100/3 cursor-default rounded-sm px-2 py-1 text-sm font-medium">
                        {others.createdBy}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <FileIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Created By</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="text-neutral-1100 bg-neutral-1100/3 cursor-default rounded-sm px-2 py-1 text-sm font-medium">
                        {others.createdBy}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <MessageSquareIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Note</span>
                    </div>
                    <div className="mt-1 gap-1">
                      <div className="text-neutral-1100 w-141.5 cursor-default text-sm font-medium">
                        {others.note}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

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
                            title={quotation.name}
                          >
                            {quotation.name}
                          </p>
                          <span className="text-[11px] font-medium tracking-[0.02em] text-neutral-500">
                            {formatFileSize(quotation.size)}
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
        className="border-neutral-1100/16 text-purple-1000 absolute top-11 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default QuotationDetailsModal;
