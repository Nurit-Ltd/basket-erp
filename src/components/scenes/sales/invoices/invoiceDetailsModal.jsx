"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  ChevronRight,
  Edit,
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
  MailSmallIcon,
  PhoneSmallIcon,
  TagSmallIcon,
  UserSmallIcon,
  WooIcon,
} from "@/components/shared/svg";

const statusBadge = (status) => {
  if (status === "Due") return "bg-blue-100 text-blue-800";
  if (status === "Paid") return "bg-green-100 text-green-800";
  if (status === "Draft") return "bg-neutral-1100/6 text-neutral-700";
  if (status === "Partially Paid") return "bg-orange-100 text-orange-800";
  if (status === "Overdue") return "bg-yellow-100 text-yellow-800";
  return "bg-neutral-150 text-neutral-700";
};

const InvoiceDetailsModal = ({ invoice, onClose }) => {
  if (!invoice) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-none bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl font-semibold tracking-tight">
                  {invoice.id}
                </h1>
                <div className="text-muted-foreground flex items-center gap-1 text-sm">
                  {(Array.isArray(invoice.statuses)
                    ? invoice.statuses
                    : []
                  ).map((s) => (
                    <Badge
                      key={s}
                      className={`rounded-sm px-2 py-1 shadow-none ${statusBadge(s)}`}
                    >
                      {s}
                    </Badge>
                  ))}
                  <div className="bg-neutral-150 flex items-center rounded-sm px-2 py-1 text-xs text-neutral-700">
                    <span>{invoice.customer} -</span>
                    <span className="ml-1">
                      {invoice.id.length > 10
                        ? `${invoice.id.slice(0, 5)}...${invoice.id.slice(-5)}`
                        : invoice.id}
                    </span>
                  </div>
                  <span className="bg-neutral-150 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {invoice.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  className="bg-neutral-150 text-neutral-1100 h-8 gap-2 border-none font-semibold focus-visible:ring-0"
                >
                  <span className="relative">
                    Change Status
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button className="bg-neutral-150 h-8 w-8 rounded-sm">
                  <ChangeStatusIcon className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-neutral-150 h-8 w-8"
                >
                  <MoreVertical className="text-neutral-1100 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="-mt-4 flex items-center gap-1 px-2">
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Issue Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {invoice.date}
              </p>
            </Card>
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Due Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                10 Nov 2025
              </p>
            </Card>
            <Card className="w-106 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Due Amount</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                ${invoice.due}
              </p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="item-details" className="px-2">
            {/* Tab Buttons */}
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
                  className="text-muted-foreground data-[state=active]:text-neutral-1100 relative border-t-0 border-r-0 border-b border-l-0 px-4 py-4 text-center text-neutral-700 transition-all duration-200 data-[state=active]:rounded-none data-[state=active]:border-b-2 data-[state=active]:border-purple-700 data-[state=active]:font-semibold data-[state=active]:shadow-none"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Tab Content */}
            <TabsContent value="item-details" className="">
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
                        <tr className="rounded-sm bg-neutral-100">
                          <td className="px-4 py-4">
                            <div>
                              <p className="text-neutral-1100 text-sm font-medium">
                                Complete website development with Framer
                              </p>
                              <p className="text-xs text-neutral-700">
                                SKU 5511224455695412
                              </p>
                            </div>
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            1
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            10,000
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            0
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            0
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            10,000
                          </td>
                        </tr>
                        <tr className="rounded-sm bg-neutral-100">
                          <td className="px-4 py-4">
                            <div>
                              <p className="text-neutral-1100 text-sm font-medium">
                                Framer premium plan
                              </p>
                              <p className="text-xs text-neutral-700">
                                SKU 5511224455695412
                              </p>
                            </div>
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            30
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            100
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            0
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            0
                          </td>
                          <td className="text-neutral-1100 px-6 py-4 text-right font-medium">
                            3,000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 pb-7">
                <div className="flex justify-end px-5">
                  <div className="w-full max-w-md space-y-3">
                    <div className="border-neutral-250 flex justify-between border-b pb-2 text-sm">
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
                    <div className="border-neutral-250 flex justify-between border-t pt-3 text-base font-semibold">
                      <span className="font-bold text-blue-700">
                        Total (BDT)
                      </span>
                      <span className="font-bold text-blue-700">
                        {invoice.total}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="">
              <div className="px-6 py-4 font-medium text-neutral-700">
                <div className="mx-auto max-w-6xl space-y-5">
                  {/* CONTACT INFO */}
                  <div className="space-y-4">
                    {/* Mobile */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <PhoneSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Mobile</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        +8801795256897
                      </div>
                    </div>

                    {/* Email */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <MailSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Email</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        ahsan@mail.com
                      </div>
                    </div>

                    {/* Address */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <HomeSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Address</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        CS-562, Executive Complex, Madani Avenue United City
                        Dhaka, Dhaka bibhag 1207, Bangladesh
                      </div>
                    </div>
                  </div>

                  {/* DIVIDER */}
                  <div className="bg-neutral-250 h-px w-full" />

                  {/* CUSTOMER PROFILE */}
                  <div className="space-y-6">
                    {/* Name */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <UserSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Name</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        Ahsan Habib
                      </div>
                    </div>

                    {/* Customer ID */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <HashSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Customer ID</span>
                      </div>
                      <div className="text-neutral-1100 text-sm font-medium">
                        CSTID6099195000000131019
                      </div>
                    </div>

                    {/* Customer Type */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CustomerTypeIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Customer Type</span>
                      </div>
                      <Badge className="text-neutral-1100 bg-neutral-150 h-6 w-fit rounded-sm px-2 text-sm">
                        Individual
                      </Badge>
                    </div>

                    {/* Status */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <InfoSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Status</span>
                      </div>
                      <Badge className="flex h-6 w-fit items-center gap-2 rounded-sm bg-green-100 px-2 text-sm text-green-800">
                        <span className="h-2 w-2 rounded-full bg-green-600" />
                        Active
                      </Badge>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Dates</span>
                      </div>
                      <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                        <span>
                          <span className="text-neutral-500">
                            Created date:
                          </span>
                          07 Nov, 2024
                        </span>
                        <span>
                          <span className="text-neutral-500">
                            Last purchase date:
                          </span>
                          17 Oct, 2025
                        </span>
                      </div>
                    </div>

                    {/* Source */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <BrowesSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Source</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold text-purple-700">
                          <WooIcon />
                        </span>
                        <span className="text-neutral-1100 text-sm font-medium">
                          WooCommerce
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="grid grid-cols-[220px_1fr] items-start gap-6">
                      <div className="flex items-center gap-2">
                        <TagSmallIcon className="h-3.5 w-3.5 text-neutral-700" />
                        <span className="text-sm">Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {["VIP", "Wholesale", "Facebook"].map((tag) => (
                          <Badge
                            key={tag}
                            className="text-neutral-1100 bg-neutral-150 text-;sm h-6 rounded-sm px-2 font-medium"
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

            <TabsContent value="payments" className="">
              <div className="flex h-120 justify-end px-4 py-4">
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
            </TabsContent>

            <TabsContent value="others" className="p-4">
              <h2 className="text-sm font-semibold">Others</h2>
              <p>Any other info can go here.</p>
            </TabsContent>
          </Tabs>

          {/* Footer Buttons */}
        </div>
      </div>
      <div className="border-neutral-250 -mt-4 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-4">
        <Button
          onClick={onClose}
          variant="ghost"
          className="bg-neutral-150 text-neutral-1100 w-24 py-3 text-sm font-semibold"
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
