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
  BrowesSmallIcon,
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
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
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
          <Tabs defaultValue="item-details" className="mt-6">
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
            <TabsContent value="item-details" className="px-2">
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
                        {(Array.isArray(order.purchaseList)
                          ? order.purchaseList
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
                        {order.amount}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Discount</span>
                      <span>
                        {Number(order.discount ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Shipping Charges</span>
                      <span>0</span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Adjustments</span>
                      <span>
                        {Number(order.adjustments ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-neutral-1100 flex justify-between text-sm">
                      <span>Paid</span>
                      <span>{order.paid}</span>
                    </div>
                    <div className="border-neutral-1100/6 flex justify-between border-t pt-3 text-base font-semibold">
                      <span className="font-bold text-blue-700">
                        Total (BDT)
                      </span>
                      <span className="font-bold text-blue-700">
                        {order.amount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="px-2">
              {customerModalData.map((customer, index) => (
                <div
                  key={index}
                  className="px-6 py-4 font-medium text-neutral-700"
                >
                  <div className="mx-auto max-w-6xl space-y-5">
                    <div className="items-start gap-6 space-y-4 *:grid-cols-[128px_1fr]">
                      {/* Mobile */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <PhoneSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Mobile</span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {customer.mobile}
                        </div>
                      </div>

                      {/* Email */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <MailSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Email</span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {customer.email}
                        </div>
                      </div>

                      {/* Address */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <HomeSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Address</span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {customer.address}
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
                          <UserSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Name</span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {customer.name}
                        </div>
                      </div>

                      {/* Customer ID */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <HashSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Customer ID</span>
                        </div>
                        <div className="text-neutral-1100 text-sm font-medium">
                          {customer.customerId}
                        </div>
                      </div>

                      {/* Customer Type */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <CustomerTypeIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Customer Type</span>
                        </div>
                        <Badge className="text-neutral-1100 bg-neutral-1100/3 h-6 w-fit rounded-sm px-2 text-sm shadow-none">
                          {customer.customerType}
                        </Badge>
                      </div>

                      {/* Status */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Status</span>
                        </div>
                        <Badge
                          className={`flex h-6 w-fit items-center gap-2 rounded-sm px-2 text-sm shadow-none ${
                            customer.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : ""
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              customer.status === "Active" ? "bg-green-600" : ""
                            }`}
                          />
                          {customer.status}
                        </Badge>
                      </div>

                      {/* Dates */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Dates</span>
                        </div>
                        <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                          <span>
                            <span className="text-neutral-500">
                              Created date:
                            </span>
                            {customer.createdDate}
                          </span>
                          <span>
                            <span className="text-neutral-500">
                              Last purchase date:
                            </span>
                            {customer.lastDate}
                          </span>
                        </div>
                      </div>

                      {/* Source */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <BrowesSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Source</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-3xl font-bold text-purple-700">
                            <WooIcon />
                          </span>
                          <span className="text-neutral-1100 text-sm font-medium">
                            {customer.source}
                          </span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="grid items-start gap-6">
                        <div className="flex items-center gap-2">
                          <TagSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                          <span className="text-sm">Tags </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {(customer.tag || []).map((tag) => (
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
            <TabsContent value="courier" className="px-2">
              <div className="rounded-lg bg-white p-6">
                <div className="flex gap-30">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-1">
                      <CartIcon className="h-3.5 w-3.5 text-neutral-700" />

                      <span className="text-sm font-medium text-neutral-700">
                        Courier
                      </span>
                      <span className="text-neutral-1100 ml-auto rounded-sm bg-neutral-100 px-2 py-1 text-sm font-medium">
                        Pathao
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <LocationPinIcon className="h-3.5 w-3.5 text-neutral-700" />

                      <span className="text-sm font-medium text-neutral-700">
                        Tracking Number
                      </span>
                      <span className="text-neutral-1100 ml-6 text-sm font-medium">
                        DA020654E4R7
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <InfoCircleIcon className="h-3.5 w-3.5 text-neutral-700" />

                      <span className="text-sm font-medium text-neutral-700">
                        Status
                      </span>
                      <Badge
                        variant="secondary"
                        className="ml-auto bg-blue-100 text-sm font-medium text-blue-700"
                      >
                        In Transit
                      </Badge>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-1">
                      <BalanceScaleIcon className="h-3.5 w-3.5 text-neutral-700" />
                      <span className="text-sm font-medium text-neutral-700">
                        Weight
                      </span>
                      <span className="text-neutral-1100 ml-auto text-sm font-medium">
                        500 g
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <WalletUserIcon className="h-3.5 w-3.5 text-neutral-700" />
                      <span className="text-sm font-medium text-neutral-700">
                        Shipping Charge
                      </span>
                      <span className="text-neutral-1100 ml-6 text-sm font-medium">
                        $ 130
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <WalletUserIcon className="h-3.5 w-3.5 text-neutral-700" />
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
              <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
              <div className="rounded-lg bg-white p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h1 className="text-neutral-1100 text-xs font-bold">
                    Parcel Updates
                    <span className="font-normal text-neutral-700">
                      (Synced from Pathao)
                    </span>
                  </h1>
                  <p className="text-xs text-neutral-700">
                    Last Synced 1 min ago
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-0.5 bg-neutral-500" />
                    <div className="flex-1 pb-4">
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
              <div className="flex w-full flex-col gap-1">
                {(order.payments || []).map((payment) => (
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
                          <CalendarSmallIcon className="h-auto w-3.5 text-neutral-500" />
                          {payment.date}
                        </div>
                        <div className="text-neutral-1100 flex items-center gap-1 text-sm">
                          <CreditCardIcon className="h-auto w-3.5 text-neutral-500" />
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
                      <AlertFillIcon />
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
                      <DocumentIcon />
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
                      <UserIcon />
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
                      <FileIcon />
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
                      <MessageSquareIcon />
                      <span>Internal Notes</span>
                    </div>
                    <div className="text-neutral-1100 text-sm font-medium">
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
        className="border-neutral-1100/16 text-purple-1000 absolute top-11 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default OrderDetailsModal;
