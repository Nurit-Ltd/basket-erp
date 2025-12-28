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
  MailIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  ShowLink,
  SidebarChevronDown,
  TagSmallIcon,
  UserSmallIcon,
  ValidIcon,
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

import { customerModalData, othersModalData } from "@/data/credit-modal-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ModalBase from "@/components/shared/modalBase";
import AllocateCreditNoteModal from "./allocate-credit-note-modal";
import RefundModal from "./refund-modal";

const statusBadge = (status) => {
  if (status === "Partially Claimed") return "bg-magenta-100 text-magenta-800";
  if (status === "Not Claimed") return "bg-yellow-100 text-yellow-800";
  if (status === "Claimed") return "bg-blue-100 text-blue-800";

  return "bg-neutral-1100/3 text-neutral-700";
};

const CreditNotesDetailsModal = ({ credit, onClose }) => {
  const [isInvoiceDetailsOpen, setIsInvoiceDetailsOpen] = useState(false);
  const [isRefundOpen, setIsRefundOpen] = useState(false);
  if (!credit) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl leading-none font-semibold tracking-tight">
                  {credit.id}
                </h1>
                <div className="flex items-center gap-1 text-sm">
                  {(Array.isArray(credit.statuses) ? credit.statuses : []).map(
                    (s) => (
                      <Badge
                        key={s}
                        className={`rounded-sm px-2 py-1 shadow-none ${statusBadge(s)}`}
                      >
                        {s}
                      </Badge>
                    ),
                  )}
                  <div className="bg-neutral-1100/3 flex items-center rounded-sm px-2 py-1 text-xs leading-none text-neutral-700">
                    <span>{credit.name} -</span>
                    <span className="ml-1">
                      {credit.id.length > 10
                        ? `${credit.id.slice(0, 5)}...${credit.id.slice(-5)}`
                        : credit.id}
                    </span>
                  </div>
                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {credit.createdDate}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 gap-2 border-none px-3 py-2 font-semibold focus-visible:ring-0"
                    >
                      <span className="relative">
                        Apply Credit
                        <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3" />
                      </span>
                      <SidebarChevronDown />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="border-neutral-1100/3 text-neutral-1100 w-52.5 border-4 bg-neutral-100 font-semibold"
                  >
                    <DropdownMenuItem
                      className="group cursor-pointer text-sm hover:bg-purple-100"
                      onClick={() => setIsInvoiceDetailsOpen(true)}
                    >
                      <DocumentIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Allocate to Invoice
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="group cursor-pointer gap-2 text-sm hover:bg-purple-100"
                      onClick={() => setIsRefundOpen(true)}
                    >
                      <WalletUserIcon className="h-4 w-4 text-neutral-500 group-hover:text-purple-700" />
                      Apply for Refund
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm p-1.5">
                  <DownloadIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-neutral-1100/3 hover:bg-neutral-1100/14 p-1.5"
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
              <p className="text-xs text-neutral-700">Credit Amount</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {credit.credit}
              </p>
            </Card>
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Applied Amount</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {credit.used}
              </p>
            </Card>
            <Card className="text-neutral-1100 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Unapplied Amount</p>
              <p className="mt-2 text-2xl font-light">{credit.remaining}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="mt-6 gap-0">
            {/* Tab Buttons */}
            <div className="border-neutral-1100/6 border-b px-2">
              <TabsList className="flex items-center justify-center rounded-none bg-transparent p-0">
                {[
                  { value: "overview", label: "Overview" },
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
            <TabsContent value="overview" className="px-6">
              <div className="mt-6 grid w-150 grid-cols-2 gap-x-16 gap-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-sm font-medium text-neutral-700">
                    Return ID
                  </span>
                  <Link
                    href="#"
                    className="group hover:text-purple-1000 flex items-center gap-2 text-sm font-medium text-purple-700 duration-500"
                  >
                    RTN445522113366577
                    <ShowLink className="hover:text-purple-1000 h-4 w-4 duration-500" />
                  </Link>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-sm font-medium text-neutral-700">
                    Return Value
                  </span>
                  <span className="text-neutral-1100 text-sm font-medium">
                    $ 2,800
                  </span>
                </div>
                <div className="flex items-start gap-6">
                  <span className="text-sm font-medium text-neutral-700">
                    Return Date
                  </span>
                  <span className="text-neutral-1100 text-sm font-medium">
                    -
                  </span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-sm font-medium text-neutral-700">
                    Credit Eligible Amount
                  </span>
                  <span className="text-neutral-1100 text-sm font-medium">
                    $ 1,600
                  </span>
                </div>
              </div>

              {/* Allocated to Invoice Section */}
              <div className="mt-6 space-y-3 rounded-lg bg-neutral-100 px-3 py-3">
                <div className="border-neutral-1100/6 flex items-center justify-between border-b pb-2">
                  <h2 className="text-neutral-1100 text-base font-medium">
                    Allocated to Invoice
                  </h2>
                  <span className="text-neutral-1100 text-base font-medium">
                    900
                  </span>
                </div>

                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-semibold text-neutral-700">
                        Invoice
                      </th>
                      <th className="text-left text-xs font-semibold text-neutral-700">
                        Date
                      </th>
                      <th className="text-right text-xs font-semibold text-neutral-700">
                        Allocated Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="space-y-3">
                    <tr className="mb-0">
                      <td className="pt-3">
                        <Link
                          href="#"
                          className="hover:text-purple-1000 flex items-center gap-2 font-medium text-purple-700 duration-500"
                        >
                          INV445522113366577
                          <ShowLink className="h-4 w-4" />
                        </Link>
                      </td>
                      <td className="text-neutral-1100 pt-3 text-sm font-medium">
                        25 Dec 2025
                      </td>
                      <td className="text-neutral-1100 pt-3 text-right text-sm font-medium">
                        300
                      </td>
                    </tr>
                    <tr>
                      <td className="pt-3">
                        <Link
                          href="#"
                          className="hover:text-purple-1000 flex items-center gap-2 font-medium text-purple-700 duration-500"
                        >
                          INV445522113366775
                          <ShowLink className="h-4 w-4" />
                        </Link>
                      </td>
                      <td className="text-neutral-1100 pt-3 text-sm font-medium">
                        25 Dec 2025
                      </td>
                      <td className="text-neutral-1100 pt-3 text-right text-sm font-medium">
                        600
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Refunds Section */}
              <div className="mt-1 mb-9 space-y-3 rounded-lg bg-neutral-100 px-3 py-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-neutral-1100 text-base font-medium">
                    Refunds
                  </h2>
                  <span className="text-neutral-1100 text-base font-medium">
                    300
                  </span>
                </div>
                <div className="bg-neutral-1100/6 h-px w-full"></div>

                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-semibold text-neutral-700">
                        Refund Account
                      </th>
                      <th className="text-left text-xs font-semibold text-neutral-700">
                        Date
                      </th>
                      <th className="text-right text-xs font-semibold text-neutral-700">
                        Allocated Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-neutral-1100 pt-3 text-sm font-medium">
                        Cash
                      </td>
                      <td className="text-neutral-1100 pt-3 text-sm font-medium">
                        25 Dec 2025
                      </td>
                      <td className="text-neutral-1100 pt-3 text-right text-sm font-medium">
                        300
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="customer">
              {customerModalData.map((credit, index) => (
                <div
                  key={index}
                  className="px-6 py-6 font-medium text-neutral-700"
                >
                  <div className="mx-auto max-w-6xl space-y-6">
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
                          {credit.mobile}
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
                          {credit.email}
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
                          {credit.address}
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
                          {credit.name}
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
                          {credit.customerId}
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
                          {credit.customerType}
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
                            credit.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : ""
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              credit.status === "Active" ? "bg-green-600" : ""
                            }`}
                          />
                          {credit.status}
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
                            {credit.createdDate}
                          </span>
                          <span>
                            <span className="text-neutral-500">
                              Last purchase date:
                            </span>
                            {credit.lastDate}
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
                            {credit.source}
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
                          {(credit.tag || []).map((tag) => (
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
                  className="border-neutral-1100/6 space-y-3 border-b p-6 pb-5 *:grid *:grid-cols-[128px_1fr] *:gap-x-6"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <UserIcon className="text-neutral-500" />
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
                      <FileIcon className="text-neutral-500" />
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
                      <MessageSquareIcon className="text-neutral-500" />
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

      <ModalBase
        isModalOpen={isInvoiceDetailsOpen}
        setIsModalOpen={setIsInvoiceDetailsOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-239"
      >
        {({ close }) => (
          <AllocateCreditNoteModal
            // invoice={selectedInvoice}
            isOpen={isInvoiceDetailsOpen}
            onClose={close}
          />
        )}
      </ModalBase>
      <ModalBase
        isModalOpen={isRefundOpen}
        setIsModalOpen={setIsRefundOpen}
        alignX="center"
        alignY="center"
        from="bottom"
        maxWidth="max-w-2xl"
      >
        {({ close }) => <RefundModal onClose={close} />}
      </ModalBase>
    </div>
  );
};

export default CreditNotesDetailsModal;
