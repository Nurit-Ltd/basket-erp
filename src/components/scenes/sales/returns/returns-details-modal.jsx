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
  MailIcon,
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
  FileIcon,
  MessageSquareIcon,
  TrashFillIcon,
  UserIcon,
} from "@/components/shared/svgs";

import { customerModalData, othersModalData } from "@/data/return-modal-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusBadge = (status) => {
  if (status === "Not Received") return "bg-yellow-100 text-yellow-800";
  if (status === "Received") return "bg-green-100 text-green-800";
  if (status === "Damaged") return "bg-neutral-1100/3 text-neutral-700";

  return "bg-neutral-1100/3 text-neutral-700";
};

const ReturnsDetailsModal = ({ returns, onClose }) => {
  if (!returns) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl leading-none font-semibold tracking-tight">
                  {returns.id}
                </h1>
                <div className="flex items-center gap-1 text-sm">
                  {(Array.isArray(returns.statuses)
                    ? returns.statuses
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
                    <span>{returns.name} -</span>
                    <span className="ml-1">
                      {returns.id.length > 10
                        ? `${returns.id.slice(0, 5)}...${returns.id.slice(-5)}`
                        : returns.id}
                    </span>
                  </div>
                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {returns.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 gap-2 border-none px-3 py-2 font-semibold duration-200 ease-out focus-visible:ring-0"
                >
                  <span className="relative">
                    Edit Return
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm p-1.5 duration-200 ease-out">
                  <ChangeStatusIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-neutral-1100/3 hover:bg-neutral-1100/14 p-1.5 duration-200 ease-out"
                    >
                      <MoreVertical className="text-neutral-1100 h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="pop-shadow-sm border-neutral-1100/6 w-57.5 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold [&>*:not(hr)]:cursor-pointer"
                  >
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
                      <MessageSquareIcon className="text-neutral-500 duration-300 group-hover:text-purple-700" />
                      Send SMS
                    </DropdownMenuItem>
                    <DropdownMenuItem className="group duration-300 hover:bg-purple-100">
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
          <div className="mt-2 grid grid-cols-3 gap-1 px-2">
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Requested Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {returns.requestDate}
              </p>
            </Card>
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Received Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {returns.validUntil?.Id || "-"}
              </p>
            </Card>
            <Card className="text-neutral-1100 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Credit Note Amount</p>
              <p className="mt-2 text-2xl font-light">
                {returns.creditNoteAmount}
              </p>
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
            <TabsContent value="item-details" className="px-2">
              <div className="">
                <div>
                  {/* Table */}
                  <div className="overflow-visible rounded-lg">
                    <div className="relative overflow-visible overflow-x-auto">
                      <table className="w-full border-separate border-spacing-y-1 pt-6">
                        <thead>
                          <tr className="text-xs text-neutral-700">
                            <th className="px-6 text-left font-semibold">
                              Items
                            </th>

                            <th className="px-6 text-right font-medium">
                              Sold Quantity
                            </th>

                            <th className="px-6 text-right font-medium">
                              Sold Rate
                            </th>

                            <th className="relative overflow-visible px-6 text-right font-medium">
                              <span className="text-sm font-medium text-neutral-700">
                                Returned Quantity
                              </span>
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {(Array.isArray(returns.purchaseList)
                            ? returns.purchaseList
                            : []
                          ).map((item, idx) => (
                            <tr key={idx} className="bg-neutral-100">
                              <td className="rounded-sm p-3">
                                <div className="text-neutral-1100 text-sm font-medium">
                                  {item.itemName}
                                </div>
                              </td>

                              <td className="text-neutral-1100 px-6 py-5 text-right text-sm font-medium">
                                {item.soldQuantity}
                              </td>

                              <td className="text-neutral-1100 px-6 py-5 text-right text-sm font-medium">
                                {item.soldRate}
                              </td>

                              <td className="text-neutral-1100 px-6 py-5 text-right text-sm font-medium">
                                {item.returnQuantity}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="flex justify-end py-3">
                    <div className="border-neutral-1100/6 w-full max-w-101 rounded-sm border px-4 py-6">
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Total Item
                          </span>
                          <span className="text-neutral-1100 text-sm">2</span>
                        </div>
                        <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>

                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Customer Paid
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            100.00
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Credit Note Amount
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            100.00
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer">
              {customerModalData.map((returns, index) => (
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
                          {returns.mobile}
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
                          {returns.email}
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
                          {returns.address}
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
                          {returns.name}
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
                          {returns.customerId}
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
                          {returns.customerType}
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
                          className={`flex h-6 w-fit items-center gap-2 rounded-sm px-2 text-sm shadow-none ${
                            returns.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : ""
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              returns.status === "Active" ? "bg-green-600" : ""
                            }`}
                          />
                          {returns.status}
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
                            {returns.createdDate}
                          </span>
                          <span>
                            <span className="text-neutral-500">
                              Last purchase date:
                            </span>
                            {returns.lastDate}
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
                            {returns.source}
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
                          {(returns.tag || []).map((tag) => (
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
                <div key={index}>
                  <div className="space-y-3 px-6 pt-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                        <span>Invoice</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="hover:text-purple-1000 group flex cursor-pointer items-center gap-1 text-sm font-semibold text-purple-700 duration-500">
                          <span className="relative flex">
                            {others.invoice}
                            <span className="group-hover:bg-purple-1000 absolute bottom-0.5 left-0 h-px w-3 bg-purple-700 duration-500"></span>
                          </span>
                          <ShowLink />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                        <span>Reason for Return</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="text-neutral-1100 cursor-default text-sm font-medium">
                          {others.returnReason}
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
                    <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
                    <div className="flex flex-col">
                      <div className="space-y-4">
                        <h1 className="text-neutral-1100 text-sm font-semibold">
                          Received Details
                        </h1>
                        <div className="space-y-4">
                          <div className="flex w-60 items-center justify-between">
                            <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                              <span>Status</span>
                            </div>
                            <div className="flex justify-end gap-1">
                              {(Array.isArray(returns.statuses)
                                ? returns.statuses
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
                          <div className="flex w-39 items-center justify-between text-sm font-medium text-neutral-700">
                            <div>Received From</div>
                            <div>-</div>
                          </div>
                          <div className="flex w-39 items-center justify-between text-sm font-medium text-neutral-700">
                            <div>Received Date</div>
                            <div>-</div>
                          </div>
                          <div className="flex w-39 items-center justify-between text-sm font-medium text-neutral-700">
                            <div>Damaged</div>
                            <div>-</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
                  </div>
                  <div className="w-full px-6">
                    <div>
                      <div className="text-neutral-1100 text-sm font-semibold">
                        Return Cost
                      </div>

                      <div className="space-y-1 pt-4">
                        <div className="text-neutral-1100 flex items-center justify-between rounded-md bg-neutral-100 px-3 py-3 text-sm font-medium">
                          <span>Return Charge</span>
                          <span className="font-semibold">$ 50</span>
                        </div>

                        <div className="text-neutral-1100 flex items-center justify-between rounded-md bg-neutral-100 px-3 py-3 text-sm font-medium">
                          <span>Additional Charge</span>
                          <span className="font-semibold">$ 10</span>
                        </div>
                      </div>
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

export default ReturnsDetailsModal;
