"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  ChevronRight,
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
  TrashFillIcon,
  UserIcon,
} from "@/components/shared/svgs";

import { paymentsData } from "@/data/payments.data";
import { customersData } from "@/data/customers.data";
import { customerTypesData } from "@/data/customer-types.data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import InlineEditableField from "@/components/shared/inlineEditableField";
import BadgeSelect from "@/components/shared/badgeSelect";
import StatusBadge from "@/components/shared/statusBadge";

const statusBadge = (status) => {
  if (status === "Due") return "bg-blue-100 text-blue-800";
  if (status === "Paid") return "bg-green-100 text-green-800";
  if (status === "Draft") return "bg-neutral-1100/6 text-neutral-700";
  if (status === "Partially Paid") return "bg-orange-100 text-orange-800";
  if (status === "Overdue") return "bg-yellow-100 text-yellow-800";
  return "bg-neutral-1100/3 text-neutral-700";
};

const PaymentsDetailsModal = ({ payments, onClose }) => {
  // Find customer in customersData
  const customerFromData = payments
    ? customersData.find((c) => c.name === payments.from)
    : null;

  const matchedPayment = payments
    ? paymentsData.find((p) => p.paymentId === payments.id)
    : null;
  const tableData = matchedPayment ? [matchedPayment] : [];

  const [customerDetails, setCustomerDetails] = useState({
    mobile: customerFromData?.phone || "",
    email: customerFromData?.email || "",
    address: customerFromData?.address || "",
    name: customerFromData?.name || payments?.from || "",
  });

  const [customerType, setCustomerType] = useState(
    customerFromData?.type || "Individual",
  );

  const [customerStatus, setCustomerStatus] = useState(
    Array.isArray(customerFromData?.status)
      ? customerFromData.status[0]
      : customerFromData?.status || "Active",
  );

  const [createdBy, setCreatedBy] = useState(
    payments?.createdBy || "Admin User",
  );
  const [internalNote, setInternalNote] = useState(
    matchedPayment?.internalNote || payments?.internalNote || "",
  );

  const customerStatusOptions = [
    { label: "Active", onClick: () => setCustomerStatus("Active") },
    { label: "Inactive", onClick: () => setCustomerStatus("Inactive") },
    { label: "Overdue", onClick: () => setCustomerStatus("Overdue") },
    { label: "Blocked", onClick: () => setCustomerStatus("Blocked") },
  ];

  const createdByList = [
    { label: "Fahim Mohammad Azhar" },
    { label: "Admin User" },
    { label: "System" },
  ];

  const handleCustomerDetailChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  if (!payments) return null;

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="flex-1 overflow-y-auto rounded-tl-xl">
        <div>
          {/* Header Section */}
          <div className="bg-neutral-100 px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <h1 className="text-neutral-1100 text-xl leading-none font-semibold tracking-tight">
                  {payments.id}
                </h1>
                <div className="flex items-center gap-1 text-sm">
                  {(Array.isArray(payments.statuses)
                    ? payments.statuses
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
                    <span>{payments.from} -</span>
                    <span className="ml-1">
                      {payments.id.length > 10
                        ? `${payments.id.slice(0, 5)}...${payments.id.slice(-5)}`
                        : payments.id}
                    </span>
                  </div>
                  <span className="bg-neutral-1100/3 rounded-sm px-2 py-1 text-xs text-neutral-700">
                    {payments.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  className="bg-neutral-1100/3 text-neutral-1100 hover:bg-neutral-1100/14 gap-2 border-none px-3 py-2 font-semibold duration-200 ease-out focus-visible:ring-0"
                >
                  <span className="relative">
                    Edit Payment
                    <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                  </span>
                </Button>
                <Button className="bg-neutral-1100/3 hover:bg-neutral-1100/14 rounded-sm p-1.5 duration-200 ease-out">
                  <DownloadIcon className="text-neutral-1100 h-5 w-5" />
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
              <p className="text-xs text-neutral-700">Payment Date</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {payments.date}
              </p>
            </Card>
            <Card className="justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs text-neutral-700">Deposited To</p>
              <p className="text-neutral-1100 mt-2 text-2xl font-light">
                {payments.depositTo}
              </p>
            </Card>
            <Card className="text-neutral-1100 justify-center gap-0 rounded-lg border-none bg-neutral-100 px-6 py-4 shadow-none">
              <p className="text-xs">Paid Amount</p>
              <p className="mt-2 text-2xl font-light">$ 3,000</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="details" className="mt-6">
            {/* Tab Buttons */}
            <div className="border-neutral-1100/6 border-b px-2">
              <TabsList className="flex items-center justify-center rounded-none bg-transparent p-0">
                {[
                  { value: "details", label: "Details" },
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
            <TabsContent value="details" className="px-2">
              <div className="py-6">
                <div>
                  {/* Table */}
                  <div className="overflow-visible rounded-lg">
                    <div className="relative overflow-visible overflow-x-auto">
                      <div className="flex items-center gap-3 px-4">
                        <h1 className="text-neutral-1100 text-lg font-semibold">
                          Paid Invoices
                        </h1>
                        <p className="text-xs text-neutral-700">
                          Invoices that are paid through this payment
                        </p>
                      </div>
                      <table className="w-full border-separate border-spacing-y-1 px-1">
                        <thead>
                          <tr className="text-xs text-neutral-700">
                            <th className="px-6 pt-6 text-left font-semibold">
                              Invoice #
                            </th>

                            <th className="px-6 pt-6 text-right font-medium">
                              Total Amount
                            </th>

                            <th className="px-6 pt-6 text-right font-medium">
                              Due
                            </th>

                            <th className="relative overflow-visible px-6 pt-6 text-right font-medium">
                              <div className="flex items-center justify-end gap-1">
                                <span className="group relative inline-flex items-center">
                                  <span className="text-neutral-1100 flex h-5 w-5 cursor-pointer items-center justify-center">
                                    <ValidIcon />
                                  </span>

                                  <span className="pointer-events-none absolute bottom-full left-26.5 z-50 mb-2 -translate-x-1/2 scale-95 opacity-0 transition-all duration-150 ease-out group-hover:scale-100 group-hover:opacity-100">
                                    <span className="bg-neutral-1100 relative block rounded-sm px-4 py-2 text-sm whitespace-nowrap text-neutral-300 shadow-lg">
                                      Amount paid by this payment
                                      <span className="bg-neutral-1100 absolute top-8.5 left-3 h-3 w-3 -translate-x-1/2 -translate-y-1 rotate-45" />
                                    </span>
                                  </span>
                                </span>

                                <span className="text-sm font-medium text-neutral-700">
                                  Paid
                                </span>
                              </div>
                            </th>

                            <th className="px-6 pt-6 text-right font-medium">
                              Remains
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {tableData.map((payment, index) => (
                            <tr key={index} className="bg-neutral-100">
                              <td className="rounded-l-sm px-3 py-3">
                                <div className="text-neutral-1100 text-sm font-medium">
                                  {payment.invoiceId}
                                </div>
                                <div className="text-xs text-neutral-700">
                                  {payment.date}
                                </div>
                              </td>

                              <td className="px-6 py-5 text-right text-sm font-medium">
                                N/A
                              </td>

                              <td className="px-6 py-5 text-right text-sm font-medium">
                                N/A
                              </td>

                              <td className="px-6 py-5 text-right text-sm font-medium">
                                {payment.amount}
                              </td>

                              <td className="rounded-r-sm px-6 py-5 text-right text-sm font-medium">
                                N/A
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="flex justify-end py-3">
                    <div className="border-neutral-1100/6 w-full max-w-101 rounded-sm border px-4 py-4">
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Amount Received
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            3,000.00
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Amount Distributed
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            3,000.00
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Excess Amount
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            0.00
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-1100 text-sm">
                            Amount Remain Unpaid
                          </span>
                          <span className="text-neutral-1100 text-sm">
                            1,000.00
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer">
              <div className="px-6 py-6 font-medium text-neutral-700">
                <div className="mx-auto max-w-6xl space-y-6">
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
                        {customerFromData?.Id || "N/A"}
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
                          {customerFromData?.createdDate || "N/A"}
                        </span>
                        <span>
                          <span className="text-neutral-500">
                            Last purchase date:{" "}
                          </span>
                          {customerFromData?.lastPurchaseDate || "N/A"}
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
                          {customerFromData?.source || "N/A"}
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
                        {(customerFromData?.tags || []).map((tag) => (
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
              <div className="space-y-3 p-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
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
                    <span>Reference</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="text-neutral-1100 cursor-default rounded-sm px-2 py-1 text-sm font-medium">
                      {payments?.reference || "N/A"}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex h-7 items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <MessageSquareIcon className="h-3.5 w-3.5 text-neutral-500" />
                    <span>Internal Notes</span>
                  </div>
                  <InlineEditableField
                    value={internalNote}
                    onSave={(val) => setInternalNote(val)}
                    placeholder="N/A"
                    inputClassName="text-neutral-1100 font-medium max-w-141.5"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Footer Buttons */}
        </div>
      </div>
      <div className="border-neutral-1100/6 -mt-4 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-6">
        <Button onClick={onClose} variant="secondaryCustom" className="px-6">
          Cancel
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

export default PaymentsDetailsModal;
