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
import InlineEditableField from "@/components/shared/inlineEditableField";
import BadgeSelect from "@/components/shared/badgeSelect";
import StatusBadge from "@/components/shared/statusBadge";
import { customerTypesData } from "@/data/customer-types.data";
import { createdByList } from "@/data/invoices.data";
import { customersData } from "@/data/customers.data";

const statusBadge = (status) => {
  if (status === "Not Received") return "bg-yellow-100 text-yellow-800";
  if (status === "Received") return "bg-green-100 text-green-800";
  if (status === "Damaged") return "bg-neutral-1100/3 text-neutral-700";

  return "bg-neutral-1100/3 text-neutral-700";
};

const ReturnsDetailsModal = ({ returns, onClose }) => {
  const customerFromData = returns
    ? customersData.find((c) => c.Id === returns.customerId) ||
      customersData.find(
        (c) => c.name.toLowerCase() === (returns.customer || "").toLowerCase(),
      )
    : null;

  const [customerDetails, setCustomerDetails] = useState({
    mobile: customerFromData?.phone || "",
    email: customerFromData?.email || "",
    address: customerFromData?.address || "",
    name: customerFromData?.name || returns?.customer || "",
  });
  const [customerType, setCustomerType] = useState(
    customerFromData?.type || "Individual",
  );
  const [customerStatus, setCustomerStatus] = useState(
    Array.isArray(customerFromData?.status)
      ? customerFromData.status[0]
      : customerFromData?.status || "Active",
  );
  const [createdBy, setCreatedBy] = useState(returns?.createdBy || "N/A");
  const [reasonForReturn, setReasonForReturn] = useState(returns?.note || "");
  const [returnStatuses, setReturnStatuses] = useState(
    Array.isArray(returns?.statuses) ? returns.statuses : [],
  );
  if (!returns) return null;
  const handleCustomerDetailChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };
  const customerStatusOptions = [
    { label: "Active", onClick: () => setCustomerStatus("Active") },
    { label: "Inactive", onClick: () => setCustomerStatus("Inactive") },
    { label: "Overdue", onClick: () => setCustomerStatus("Overdue") },
    { label: "Blocked", onClick: () => setCustomerStatus("Blocked") },
  ];
  const returnStatusOptions = [
    { label: "Not Received" },
    { label: "Received" },
    { label: "Damaged" },
    { label: "Credit Issued" },
  ];

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col justify-between rounded-l-xl border-4 border-r-0 bg-white p-0 shadow-none">
      <div className="min-h-0 flex-1 overflow-y-auto rounded-tl-xl">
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
                {returns.date || "-"}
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
              <div className="px-6 py-6 font-medium text-neutral-700">
                <div className="mx-auto max-w-6xl space-y-5">
                  <div className="items-start gap-6 space-y-3 *:grid-cols-[128px_1fr]">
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
                  <hr className="border-neutral-1100/6" />
                  <div className="items-start gap-6 space-y-3 *:grid-cols-[128px_1fr]">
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
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <CalendarSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Dates</span>
                      </div>
                      <div className="text-neutral-1100 flex flex-wrap gap-6 text-sm font-medium">
                        <span>
                          <span className="text-neutral-500">
                            Created date:
                          </span>
                          {customerFromData?.createdDate}
                        </span>
                        <span>
                          <span className="text-neutral-500">
                            Last purchase date:
                          </span>
                          {customerFromData?.lastPurchaseDate}
                        </span>
                      </div>
                    </div>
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
                          {customerFromData?.source}
                        </span>
                      </div>
                    </div>
                    <div className="grid items-start gap-6">
                      <div className="flex items-center gap-2">
                        <TagSmallIcon className="h-3.5 w-3.5 text-neutral-500" />
                        <span className="text-sm text-neutral-700">Tags </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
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
              <div>
                <div className="space-y-3 px-6 pt-6 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                      <span>Invoice</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="hover:text-purple-1000 group flex cursor-pointer items-center gap-1 text-sm font-semibold text-purple-700 duration-500">
                        <span className="relative flex">
                          {returns.invoice}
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
                      <InlineEditableField
                        value={reasonForReturn}
                        onSave={(val) => setReasonForReturn(val)}
                        placeholder="N/A"
                        inputClassName="text-neutral-1100 font-medium"
                      />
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
                  <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
                </div>
                <div className="flex flex-col px-6">
                  <div className="space-y-4">
                    <h1 className="text-neutral-1100 text-sm font-semibold">
                      Received Details
                    </h1>
                    <div className="space-y-3 *:grid *:grid-cols-[128px_1fr] *:gap-x-6">
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                          <span>Status</span>
                        </div>
                        <div className="flex gap-1">
                          <BadgeSelect
                            multiple
                            defaultValue={returnStatuses}
                            options={returnStatusOptions}
                            onChange={setReturnStatuses}
                          >
                            <div className="flex flex-wrap gap-1">
                              {returnStatuses.length > 0 ? (
                                returnStatuses.map((s) => (
                                  <StatusBadge
                                    key={s}
                                    status={s}
                                    variant="returns"
                                    showDot={true}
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
                          <span>Received From</span>
                        </div>
                        <div className="flex gap-1">
                          <div className="text-neutral-1100 cursor-default text-sm font-medium">
                            {customerFromData?.name || returns?.customer || "-"}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                          <span>Received Date</span>
                        </div>
                        <div className="flex gap-1">
                          <div className="text-neutral-1100 cursor-default text-sm font-medium">
                            {returns?.date || "-"}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                          <span>Damaged</span>
                        </div>
                        <div className="flex gap-1">
                          <div className="text-neutral-1100 cursor-default text-sm font-medium">
                            -
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>
                <div className="w-full px-6">
                  <div>
                    <div className="text-neutral-1100 text-sm font-semibold">
                      Return Cost
                    </div>

                    <div className="space-y-1 py-4">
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
            </TabsContent>
          </Tabs>

          {/* Footer Buttons */}
        </div>
      </div>
      <div className="border-neutral-1100/6 flex justify-end gap-3 rounded-bl-xl border-t bg-neutral-100 px-6 py-4">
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

export default ReturnsDetailsModal;
