"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  ChevronRight,
  ExternalLink,
  MoreVertical,
} from "lucide-react";
import {
  BalanceScaleIcon,
  BankIcon,
  BrowesSmallIcon,
  CalendarIcon,
  CalendarSmallIcon,
  CartIcon,
  ChangeStatusIcon,
  CreateNewPlusIcon,
  CustomerTypeIcon,
  DocumentIcon,
  HashSmallIcon,
  HomeSmallIcon,
  InfoCircleIcon,
  InfoSmallIcon,
  LocationPinIcon,
  MailIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  PrintIcon,
  SaveCheckIcon,
  ShowLink,
  TagSmallIcon,
  UserSmallIcon,
  WalletUserIcon,
  WooIcon,
} from "@/components/shared/svg";
import Link from "next/link";
import {
  AlertFillIcon,
  CreditCardIcon,
  DownloadIcon,
  FileIcon,
  MessageSquareIcon,
  TrashFillIcon,
  UserIcon,
} from "@/components/shared/svgs";

import { customerModalData, othersModalData } from "@/data/payment-modal-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusBadge = (status) => {
  if (status === "Draft") return "bg-neutral-1100/3 text-neutral-700";
  if (status === "Pending") return "bg-yellow-300 text-neutral-1100";
  if (status === "Confirmed") return "bg-teal-100 text-teal-800";
  if (status === "Partially Paid") return "bg-yellow-100 text-yellow-800";
  if (status === "Shipping") return "bg-blue-100 text-blue-800";
  if (status === "Delivered") return "bg-green-100 text-green-800";
  if (status === "Cancelled") return "bg-orange-100 text-orange-800";
  if (status === "Returned") return "bg-red-100 text-red-800";
  if (status === "Paid") return "bg-green-100 text-green-800";
  return "bg-neutral-1100/3 text-neutral-700";
};

const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-none bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl font-semibold tracking-tight">
                  {order.id}
                </h1>
                <div className="flex items-center gap-0.5 text-sm">
                  {(Array.isArray(order.statuses) ? order.statuses : []).map(
                    (s) => (
                      <Badge
                        key={s}
                        className={`rounded-sm px-2 py-1 text-xs font-normal shadow-none ${statusBadge(s)}`}
                      >
                        {s}
                      </Badge>
                    ),
                  )}

                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs text-neutral-700">
                    <span>{order.platform}</span>
                  </div>
                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs text-purple-700">
                    <span>{order.shipping}</span>
                  </div>

                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {order.date}
                  </span>
                </div>
                <div className="bg-neutral-1100/3 -mt-1.5 flex w-fit items-center rounded-sm px-2 py-1 text-xs text-neutral-700">
                  <span>{order.customer} -</span>
                  <span className="ml-1">
                    {order.id.length > 10
                      ? `${order.id.slice(0, 5)}...${order.id.slice(-5)}`
                      : order.id}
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
                        <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                      </span>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    className="border-neutral-1100/3 text-neutral-1100 w-50 rounded-sm border-4 bg-white font-semibold"
                  >
                    <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
                      Draft
                    </DropdownMenuItem>

                    <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
                      Pending
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
                      Shipping
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer hover:bg-purple-100">
                      Delivered
                    </DropdownMenuItem>

                    <DropdownMenuItem className="border-neutral-1100/3 cursor-pointer border-t pt-2 text-red-700 hover:bg-red-100">
                      Cancelled
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-700 hover:bg-red-100">
                      Returned
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button className="bg-neutral-1100/3 h-8 w-8 rounded-sm hover:bg-neutral-300">
                  <ChangeStatusIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-neutral-1100/3 h-8 w-8 hover:bg-neutral-300"
                    >
                      <MoreVertical className="text-neutral-1100 h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="pop-shadow-sm border-neutral-1100/6 w-57.5 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold [&>*:not(hr)]:cursor-pointer"
                  >
                    <DropdownMenuItem className="group text-neutral-1100 duration-300 hover:bg-purple-100">
                      <PrintIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />
                      Print Slip
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group text-neutral-1100 duration-300 hover:bg-purple-100">
                      <DownloadIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />
                      Download Slip
                    </DropdownMenuItem>

                    <hr className="border-neutral-1100/6 my-2" />
                    <DropdownMenuItem className="group text-neutral-1100 duration-300 hover:bg-purple-100">
                      <MessageSquareIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />
                      Send SMS
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group text-neutral-1100 duration-300 hover:bg-purple-100">
                      <MailIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />
                      Send Email
                    </DropdownMenuItem>

                    <hr className="border-neutral-1100/6 my-2" />
                    <DropdownMenuItem className="group text-red-700 duration-300 hover:bg-red-100">
                      <TrashFillIcon className="text-red-400 duration-300 group-hover:text-red-700" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="mt-2 grid grid-cols-4 gap-1 px-2">
            <Card className="shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Order Amount</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                ${Number(order.amount ?? 0).toLocaleString()}
              </p>
            </Card>
            <Card className="shrink-0 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Paid</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {/* Due date logic could go here, for now keeping placeholder or using invoice date */}
                {order.paid}
              </p>
            </Card>
            <Card className="text-neutral-1100 w-full justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs">Due </p>
              <p className="mt-2 text-2xl font-light">{order.due}</p>
            </Card>
            <Card className="text-neutral-1100 w-full justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs">COD</p>
              <p className="mt-2 text-2xl font-light">$400</p>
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
                  { value: "payments", label: "Payments" },
                  { value: "courier", label: "Courier" },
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
                <div className="overflow-visible rounded-lg">
                  {/* Table */}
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
                      <tbody className="">
                        {(Array.isArray(order.purchaseList)
                          ? order.purchaseList
                          : []
                        ).map((item, idx) => (
                          <tr key={idx} className="bg-neutral-100">
                            <td className="rounded-sm px-3 py-3">
                              <div>
                                <p className="text-neutral-1100 block max-w-[38ch] truncate text-sm font-medium">
                                  {item.itemName}
                                </p>
                                <p className="text-xs text-neutral-700">
                                  SKU {item.sku}
                                </p>
                              </div>
                            </td>
                            <td className="text-neutral-1100 px-6 py-5 text-right text-sm font-medium">
                              {Number(item.quantity).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 py-5 text-right text-sm font-medium">
                              {Number(item.unitPrice).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 px-3.5 py-5 text-right text-sm font-medium">
                              {Number(item.taxRate).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 rounded-r-sm px-6 py-5 text-right text-sm font-medium">
                              {Number(item.discount ?? 0).toLocaleString()}
                            </td>
                            <td className="text-neutral-1100 rounded-r-sm px-6 py-5 text-right text-sm font-medium">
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
              <div className="ml-auto py-3">
                <div className="flex justify-end px-5">
                  <div className="w-full max-w-101 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-1100 text-sm font-bold">
                        Sub Total
                      </span>
                      <span className="text-neutral-1100 text-sm font-bold">
                        {order.amount}.00
                      </span>
                    </div>
                    <div className="bg-neutral-1100/6 my-2 h-px w-full"></div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Discount</span>
                      <span>
                        {Number(order.discount ?? 0).toLocaleString()}.00
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Shipping Charges</span>
                      <span>0.00</span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Adjustments</span>
                      <span>
                        {Number(order.adjustments ?? 0).toLocaleString()}.00
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Paid</span>
                      <span>{order.paid}.00</span>
                    </div>
                    <div className="bg-neutral-1100/6 my-2 h-px w-full"></div>
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-blue-700">
                        Total (BDT)
                      </span>
                      <span className="font-bold text-blue-700">
                        {order.amount}.00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="px-2">
              {customerModalData.map((order, index) => (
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
                          {order.mobile}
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
                          {order.email}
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
                          {order.address}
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
                          {order.name}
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
                          {order.customerId}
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
                          {order.customerType}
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
                            order.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : ""
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              order.status === "Active" ? "bg-green-600" : ""
                            }`}
                          />
                          {order.status}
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
                            {order.createdDate}
                          </span>
                          <span>
                            <span className="text-neutral-500">
                              Last purchase date:
                            </span>
                            {order.lastDate}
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
                            {order.source}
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
                          {(order.tag || []).map((tag) => (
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
            <TabsContent value="courier" className="px-2 py-6">
              <div className="rounded-lg bg-white px-4">
                <div className="flex gap-30">
                  {/* Left Column */}
                  <div className="grid grid-cols-[128px_1fr] gap-x-6 gap-y-3">
                    {/* Courier */}
                    <div className="flex items-center gap-1 text-sm font-medium text-neutral-700">
                      <CartIcon className="h-3.5 w-3.5 text-neutral-500" />
                      Courier
                    </div>

                    <span className="text-neutral-1100 w-fit rounded-sm bg-neutral-100 px-2 py-1 text-sm font-medium">
                      Pathao
                    </span>

                    {/* Tracking Number */}
                    <div className="flex items-center gap-1 text-sm font-medium text-neutral-700">
                      <LocationPinIcon className="h-3.5 w-3.5 text-neutral-500" />
                      Tracking Number
                    </div>

                    <span className="text-neutral-1100 text-sm font-medium">
                      DA020654E4R7
                    </span>

                    {/* Status */}
                    <div className="flex items-center gap-1 text-sm font-medium text-neutral-700">
                      <InfoCircleIcon className="h-3.5 w-3.5 text-neutral-500" />
                      Status
                    </div>

                    <Badge
                      variant="secondary"
                      className="w-fit rounded-sm bg-blue-100 text-sm font-medium text-blue-700"
                    >
                      In Transit
                    </Badge>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-1">
                      <BalanceScaleIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span className="text-sm font-medium text-neutral-700">
                        Weight
                      </span>
                      <span className="text-neutral-1100 ml-auto text-sm font-medium">
                        500 g
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <WalletUserIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span className="text-sm font-medium text-neutral-700">
                        Shipping Charge
                      </span>
                      <span className="text-neutral-1100 ml-6 text-sm font-medium">
                        $ 130
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <WalletUserIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span className="text-sm font-medium text-neutral-700">
                        COD Charge
                      </span>
                      <span className="text-neutral-1100 ml-auto text-sm font-medium">
                        $ 5
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-neutral-1100/6 my-6 h-px w-full"></div>
              <div className="rounded-lg bg-white px-6">
                <div className="mb-4 flex items-center justify-between">
                  <h1 className="text-neutral-1100 flex items-center gap-0.5 text-xs font-bold">
                    Parcel Updates
                    <span className="font-normal text-neutral-700">
                      (Synced from Pathao)
                    </span>
                  </h1>
                  <p className="text-xs text-neutral-700">
                    Last Synced 1 min ago
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-0.5 bg-neutral-500" />
                    <div className="flex-1">
                      <h2 className="text-neutral-1100 text-sm font-medium">
                        Out for delivery by Alom Hossain (01785412549)
                      </h2>
                      <p className="mt-1 text-xs text-neutral-700">
                        10 Dec 2025, 10:50 am
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-0.5 bg-neutral-500" />
                    <div className="flex-1">
                      <h2 className="text-neutral-1100 text-sm font-medium">
                        Parcel picked up at hub
                      </h2>
                      <p className="mt-1 text-xs text-neutral-700">
                        9 Dec 2025, 11:36 pm
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="payments" className="px-2">
              <div className="flex justify-between px-3 py-6">
                <div className="grid grid-cols-[80px_1fr] items-center gap-y-3">
                  {/* Status */}
                  <div className="flex items-center gap-1 text-sm font-medium text-neutral-700">
                    <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Status</span>
                  </div>

                  <div className="flex">
                    <div className="flex h-6 w-24.5 items-center justify-center rounded-sm bg-yellow-100">
                      <span className="text-sm font-medium text-yellow-800">
                        Partially Paid
                      </span>
                    </div>
                  </div>

                  {/* COD */}
                  <div className="flex items-center gap-1 text-sm font-medium text-neutral-700">
                    <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>COD</span>
                  </div>

                  <div className="text-neutral-1100 flex cursor-default items-center text-sm font-medium">
                    <span>$ 400</span>
                    <span className="text-neutral-1100 mx-2">|</span>
                    <span>to be collected by Pathao</span>
                  </div>
                </div>

                <Button className="inline-flex items-center gap-1 rounded-sm border border-purple-600 px-3 py-2 font-semibold text-purple-700 transition-colors hover:bg-purple-100">
                  <span>
                    <CreateNewPlusIcon className="h-4 w-4 text-purple-700" />
                  </span>
                  <span className="relative">
                    Receive Payment
                    <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                  </span>
                </Button>
              </div>
              <div className="px-1 py-4">
                <div className="rounded-sm bg-neutral-200 px-4 py-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="group flex items-center gap-1">
                          <Link
                            href="#"
                            className="group-hover:text-purple-1000 text-sm font-semibold text-purple-700 duration-500"
                          >
                            <span className="relative">
                              PMT885541125
                              <span className="group-hover:bg-purple-1000 absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                            </span>
                          </Link>

                          <ShowLink className="group-hover:text-purple-1000 h-4 w-4 cursor-pointer text-purple-700 duration-500" />
                        </div>

                        <div className="text-neutral-700">
                          Reference : Advance payment. Customers bank account
                          number 11225569887455
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="h-3.5 w-3.5 text-neutral-500" />
                          <span className="text-neutral-1100">12 Nov 2025</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <BankIcon className="h-3.5 w-3.5 text-neutral-500" />
                          <span className="text-neutral-1100">
                            Bank (125425695234)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-neutral-1100 font-archivo text-xl font-semibold">
                      $ 100
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="others"
              className="border-neutral-1100/6 border-b"
            >
              {othersModalData.map((others, index) => (
                <div
                  key={index}
                  className="space-y-3 p-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <AlertFillIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span>Status</span>
                    </div>
                    <div className="flex gap-1">
                      {(Array.isArray(order.statuses)
                        ? order.statuses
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
                      <div className="text-neutral-1100 cursor-default rounded-sm px-2 py-1 text-sm font-medium">
                        {others.invoice}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <UserIcon className="h-3.5 w-3.5 text-neutral-500" />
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
                    <div className="flex h-7 items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <MessageSquareIcon className="h-3.5 w-3.5 text-neutral-500" />
                      <span> Notes</span>
                    </div>
                    <div className="text-neutral-1100 max-w-141.5 text-sm font-medium">
                      {others.internal}
                    </div>
                  </div>
                </div>
              ))}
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
            Next : Send for Shipping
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

export default OrderDetailsModal;
