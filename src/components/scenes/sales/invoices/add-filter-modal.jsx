"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import {
  AdvanceFilterIcon,
  ArrowRightSmallIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  QusIcon,
  RightIcon,
  SearchIcon,
  WarningCircleIcon,
} from "@/components/shared/svg";
import Image from "next/image";

import {
  invoiceStatuses,
  paymentStatuses,
  customers,
  customerTypes,
  basicCategories,
  financialCategories,
  invoiceType,
  SaveFilterType,
  taxApplied,
  balanceDue,
  paymentMode,
  operationalCategories,
  createBy,
  salesPerson,
} from "@/data/add-filter-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AdvanceFilterSheet from "./advanced-filter-sheet";

export default function AddFiltersPage() {
  const [activeTab, setActiveTab] = useState("basic");
  const [expandedCategory, setExpandedCategory] = useState("amount");
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [selectedPaymentStatuses, setSelectedPaymentStatuses] = useState([]);
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [selectedCustomerTypes, setSelectedCustomerTypes] = useState([]);
  const [customerSearch, setCustomerSearch] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");

  const [invoiceDateStart, setInvoiceDateStart] = useState("");

  const [invoiceDateEnd, setInvoiceDateEnd] = useState("");
  const [dueDateStart, setDueDateStart] = useState("");
  const [dueDateEnd, setDueDateEnd] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [amountMin, setAmountMin] = useState("");
  const [amountMax, setAmountMax] = useState("");
  const [country, setCountry] = useState("");
  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Australia",
    "Germany",
    "France",
    "Japan",
  ];

  const [selectedDiscountType, setSelectedDiscountType] =
    useState("discounted");
  const [minValue, setMinValue] = useState("0");
  const [maxValue, setMaxValue] = useState("100");

  const toggleStatus = (id) => {
    setSelectedStatuses((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const togglePaymentStatus = (id) => {
    setSelectedPaymentStatuses((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCustomerType = (id) => {
    setSelectedCustomerTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCustomer = (id) => {
    setSelectedCustomers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const toggleCategory = (id) => {
    setExpandedCategory((prev) => (prev === id ? "" : id));
  };

  const handleDiscountTypeChange = (type) => {
    setSelectedDiscountType(type);
  };
  const clearFilters = () => {
    setSelectedStatuses([]);
    setSelectedPaymentStatuses([]);
    setSelectedCustomers([]);
    setSelectedCustomerTypes([]);
    setCustomerSearch("");
    setInvoiceDateStart("");
    setInvoiceDateEnd("");
    setDueDateStart("");
    setDueDateEnd("");
  };

  const applyFilters = () => {
    console.log("Applying filters:", {
      selectedStatuses,
      selectedPaymentStatuses,
      selectedCustomers,
      selectedCustomerTypes,
      invoiceDateStart,
      invoiceDateEnd,
      dueDateStart,
      dueDateEnd,
      invoiceNumber,
    });
  };

  return (
    <div className="max-w-[950px] border-4 border-neutral-250  bg-white rounded-lg shadow-xl font-archivo text-gray-900">
      <div className="flex items-center justify-between px-4 py-4 pb-15 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Filter</h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 text-sm font-medium"
              onClick={() => setActiveTab("advanced")}
            >
              <AdvanceFilterIcon className="h-4 w-4 text-purple-700" />
              <span className="relative">
                Advanced Filter
                <span className="absolute left-0 bottom-0.5 w-3 h-px bg-purple-600 "></span>
              </span>
            </Button>
          </SheetTrigger>

          <SheetContent
            side="top"
            className="  h-130 border-none  BackdropBlur64 bg-white"
          >
            <AdvanceFilterSheet />
          </SheetContent>
        </Sheet>
      </div>

      {/* Content */}
      <div className="flex">
        {/* Left Panel - Categories */}
        <div className="w-60 border-r border-gray-200">
          <Tabs
            value={activeTab}
            onValueChange={(tab) => {
              setActiveTab(tab);
              setExpandedCategory("");
            }}
            className="w-full gap-0 -mt-9"
          >
            <TabsList className="w-full justify-start rounded-none border-b border-gray-200 bg-transparent p-0">
              {["basic", "financial", "location", "operational"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-none border-l-0 border-r-0 border-t-0 shadow-none data-[state=active]:shadow-none border-b-2 font-semibold border-transparent px-4 py-3 text-sm  text-neutral-700 data-[state=active]:border-purple-700 data-[state=active]:text-neutral-1100 hover:text-neutral-1100"
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>
            {/* Basic Tab */}
            <TabsContent value="basic" className="mt-0">
              <div>
                {basicCategories.map((category) => (
                  <Button
                    key={category.id}
                    onClick={() => toggleCategory(category.id)}
                    className={cn(
                      "flex w-full items-center justify-between px-4 py-3 text-sm text-neutral-700 font-semibold hover:bg-gray-50 transition-colors",
                      expandedCategory === category.id &&
                        "bg-neutral-100 ml-2 text-purple-700 font-medium"
                    )}
                  >
                    <span>{category.label}</span>
                    <RightIcon
                      className={cn(
                        "h-4 w-4 text-neutral-1100 transition-transform",
                        expandedCategory === category.id && " text-purple-700"
                      )}
                    />
                  </Button>
                ))}
              </div>
            </TabsContent>
            {/* Financial Tab */}
            <TabsContent value="financial" className="mt-0">
              <div>
                {financialCategories.map((category) => (
                  <Button
                    key={category.id}
                    onClick={() => toggleCategory(category.id)}
                    className={cn(
                      "flex w-full items-center rounded-none justify-between px-4 py-3 text-sm text-neutral-700 font-semibold hover:bg-gray-50 transition-colors",
                      expandedCategory === category.id &&
                        "bg-neutral-100 ml-2 text-purple-700 font-semibold"
                    )}
                  >
                    <span className="">{category.label}</span>
                    <RightIcon
                      className={cn(
                        "h-4 w-4 text-neutral-1100 transition-transform",
                        expandedCategory === category.id && " text-purple-700 "
                      )}
                    />
                  </Button>
                ))}
              </div>
            </TabsContent>
            {/* Location Tab */}
            <TabsContent value="location" className="mt-0 p-4">
              <div className="space-y-1 h-64">
                <Label className="text-sm font-medium text-gray-700">
                  Country
                </Label>
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger className="w-full border-neutral-450 border ">
                    <SelectValue placeholder="Search and select" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-neutral-450">
                    {countries.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            {/* Operational Tab */}
            <TabsContent value="operational" className="mt-0  ">
              {operationalCategories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  className={cn(
                    "flex w-full items-center justify-between px-4 py-3 text-sm text-neutral-700 font-semibold hover:bg-gray-50 transition-colors",
                    expandedCategory === category.id &&
                      "bg-neutral-100 ml-2 text-purple-700 font-medium"
                  )}
                >
                  <span>{category.label}</span>
                  <RightIcon
                    className={cn(
                      "h-4 w-4 text-neutral-1100 transition-transform",
                      expandedCategory === category.id && " text-purple-700"
                    )}
                  />
                </Button>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Filter Options */}
        <div className="flex-1 bg-neutral-100 p-4">
          {/* Invoice Status */}
          {expandedCategory === "invoice-status" && (
            <div className="space-y-1">
              {invoiceStatuses.map((status) => (
                <div key={status.id} className="flex items-center gap-1">
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex flex-1 cursor-pointer items-center gap-3 text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                    <div className={cn("h-2 w-2 rounded-xs", status.color)} />
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Payment Status */}
          {expandedCategory === "payment-status" && (
            <div className="space-y-1">
              {paymentStatuses.map((status) => (
                <div key={status.id} className="flex items-center gap-1">
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedPaymentStatuses.includes(status.id)}
                      onChange={() => togglePaymentStatus(status.id)}
                      className="h-4 w-4 border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex flex-1 cursor-pointer items-center gap-3 text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                    <div className={cn("h-2 w-2 rounded-xs", status.color)} />
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Customer */}
          {expandedCategory === "customer" && (
            <div className="flex h-[500px] flex-col">
              <div className="border-b border-neutral-250 p-2">
                <div className="relative">
                  <SearchIcon className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    placeholder="Search"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="h-8 pl-8 border-neutral-450 text-sm placeholder:text-neutral-450 font-archivo focus-visible:ring-0"
                  />
                </div>
              </div>

              <div className="flex flex-1 gap-4 overflow-hidden px-4">
                {/* Customer Types */}
                <div className="w-40 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-2">
                    Customer Type
                  </h3>
                  {customerTypes.map((type) => (
                    <div key={type.id} className="flex items-center gap-2 ">
                      <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                        <Checkbox
                          id={type.id}
                          className="border-neutral-450 cursor-pointer h-4 w-4"
                          checked={selectedCustomerTypes.includes(type.id)}
                          onChange={() => toggleCustomerType(type.id)}
                        />
                      </div>
                      <Label
                        htmlFor={type.id}
                        className="font-archivo text-neutral-700 font-medium text-sm cursor-pointer"
                      >
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </div>

                {/* Vertical divider */}
                <div className="w-px h-full bg-neutral-250" />

                {/* Customer List */}
                <div className="flex-1 overflow-y-auto space-y-1 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-1">
                    Customers
                  </h3>
                  {filteredCustomers.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => toggleCustomer(c.id)}
                      className="flex items-center gap-3 p-2 rounded cursor-pointer hover:bg-white"
                    >
                      <Image
                        width={32}
                        height={32}
                        src={c.avatar}
                        alt={c.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div className="flex-1 font-archivo ">
                        <div className="font-semibold text-sm">{c.name}</div>
                        <div className="flex items-center justify-between gap-1">
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <PhoneSmallIcon className="h-3 w-3" /> {c.phone}
                          </div>
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <MailSmallIcon className="h-3 w-3" />
                            {c.email.length > 10
                              ? c.email.slice(0, 10) + "..."
                              : c.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Date Range */}
          {expandedCategory === "date-range" && (
            <div>
              {/* Invoice Date */}
              <Label className="block font-medium text-sm text-neutral-1100">
                Invoice Date
              </Label>
              <div className="relative flex items-center w-full border border-gray-300 rounded-sm bg-white overflow-hidden">
                <Input
                  type="number"
                  placeholder="DD MMM YYYY"
                  value={invoiceDateStart}
                  onChange={(e) => setInvoiceDateStart(e.target.value)}
                  className="flex-1 border-r border-t-0 border-l-0 border-b-0 h-8 border-neutral-450 rounded-none shadow-none focus-visible:ring-0 text-gray-900 placeholder:text-neutral-500 text-sm"
                />
                <div className="w-5 h-5 flex items-center justify-center -ml-2.5 border border-neutral-400 bg-white rounded-full">
                  <ArrowRightSmallIcon className="w-3 h-3 " />
                </div>
                <Input
                  type="number"
                  placeholder="DD MMM YYYY"
                  value={invoiceDateEnd}
                  onChange={(e) => setInvoiceDateEnd(e.target.value)}
                  className="flex-1 border-0 focus-visible:ring-0 h-8 placeholder:text-neutral-500 text-gray-900 "
                />
              </div>

              {/* Due Date */}
              <Label className="block font-medium text-sm mt-4 text-neutral-1100">
                Due Date
              </Label>
              <div className="relative flex items-center w-full border border-gray-300 rounded-sm bg-white overflow-hidden">
                <Input
                  type="text"
                  placeholder="DD MMM YYYY"
                  value={dueDateStart}
                  onChange={(e) => setDueDateStart(e.target.value)}
                  className="flex-1 border-r border-t-0 border-l-0 border-b-0 h-8 border-neutral-450 rounded-none shadow-none focus-visible:ring-0 text-gray-900 placeholder:text-neutral-500 text-sm"
                />
                <div className="w-5 h-5 flex items-center justify-center -ml-2.5 border border-neutral-400 bg-white rounded-full">
                  <ArrowRightSmallIcon className="w-3 h-3" />
                </div>
                <Input
                  type="text"
                  placeholder="DD MMM YYYY"
                  value={dueDateEnd}
                  onChange={(e) => setDueDateEnd(e.target.value)}
                  className="flex-1 border-0 focus-visible:ring-0 text-gray-900 h-8 placeholder:text-gray-400"
                />
              </div>

              {/* Description */}
              <div className="mt-4 pt-4 border-t border-neutral-200/6 flex gap-3 text-xs ">
                <QusIcon className=" w-4 h-4" />
                <div className="flex flex-col ">
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      Start date only
                    </strong>
                    → from that day to today.
                  </p>
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      End date only
                    </strong>
                    → all data before that day.
                  </p>
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      Both dates
                    </strong>
                    → results between them.
                  </p>
                </div>
              </div>
            </div>
          )}
          {/* Invoice Number */}
          {expandedCategory === "invoice-number" && (
            <div className="space-y-4">
              <div className="relative w-full h-8 mb-6.5 max-w-[200px]">
                <Input
                  type="number"
                  placeholder=""
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="
                   w-full h-10 pl-3 pr-10 rounded-md border border-neutral-450 bg-white text-sm text-neutral-900 placeholder:text-neutral-400  focus-visible:ring-0 transition-all duration-150  "
                />
                <Button
                  type="button"
                  className=" absolute right-1 top-[14%] flex items-center justify-center w-8 h-8 bg-neutral-100 rounded-md text-neutral-500 transition-colors"
                >
                  <SearchIcon className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-xs flex items-center py-4 gap-2 border-t border-neutral-250 text-neutral-1100">
                <span>
                  <QusIcon />
                </span>
                Enter whole number or a few digits for quick match.
              </p>
            </div>
          )}
          {/* Invoice Type */}
          {expandedCategory === "invoice-type" && (
            <div className="space-y-2">
              {invoiceType.map((status) => (
                <div
                  key={status.id}
                  className="flex items-center   gap-1 rounded-md  transition-colors cursor-pointer"
                >
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex-1 cursor-pointer flex items-center justify-between text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Saved Filter */}
          {expandedCategory === "saved-filters" && (
            <div className="space-y-2">
              {/* Search input at the top */}
              <div className="flex items-center gap-2 border border-neutral-450 rounded px-2 h-8 w-full max-w-46">
                <SearchIcon className="w-4 h-4 text-neutral-500" />
                <Input
                  type="text"
                  placeholder="Search"
                  className="border-0 shadow-none placeholder:text-neutral-450 placeholder:font-archivo focus-visible:ring-0 focus-visible:ring-offset-0 h-full text-sm flex-1"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* List of saved filters */}
              {SaveFilterType.map((status) => (
                <div
                  key={status.id}
                  className="flex items-center gap-3 rounded-md   transition-colors cursor-pointer"
                >
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex-1 cursor-pointer text-sm flex items-center justify-between"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Financial Categories */}
          {/* Amount Range */}
          {expandedCategory === "amount-range" && (
            <div>
              <Label className="block font-medium text-sm text-neutral-1100">
                Chose Amount Range
              </Label>
              <div className="relative flex items-center w-full border border-gray-300 rounded-sm bg-white overflow-hidden">
                <span className="absolute left-2 text-neutral-1100 text-sm pointer-events-none">
                  Min
                </span>

                <Input
                  type="number"
                  placeholder="0"
                  value={amountMin}
                  onChange={(e) => setAmountMin(e.target.value)}
                  className="flex-1 border-r pl-10 border-t-0 border-l-0 border-b-0 h-8 border-neutral-450 rounded-none shadow-none focus-visible:ring-0 text-gray-900 placeholder:text-neutral-500 text-sm"
                />

                <div className="w-5 h-5 flex items-center justify-center -ml-2.5 border border-neutral-400 bg-white rounded-full">
                  <ArrowRightSmallIcon className="w-3 h-3" />
                </div>

                <span className="absolute right-45 text-neutral-1100 text-sm pointer-events-none">
                  Max
                </span>

                <Input
                  type="number"
                  placeholder="0"
                  value={amountMax}
                  onChange={(e) => setAmountMax(e.target.value)}
                  className="flex-1 border-0 pl-12 focus-visible:ring-0 h-8 placeholder:text-neutral-500 text-gray-900 text-sm"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-200/6 flex gap-3 text-xs ">
                <QusIcon className=" w-4 h-4" />
                <div className="flex flex-col ">
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      Enter only minimum
                    </strong>
                    → shows amounts from that value up
                  </p>
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      Enter only maximum
                    </strong>
                    → shows amounts up to that value
                  </p>
                  <p className="text-neutral-700 flex items-center gap-1">
                    <strong className="font-semibold text-neutral-1100">
                      Enter both
                    </strong>
                    → shows amounts between them
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tax Applied */}
          {expandedCategory === "tax-applied" && (
            <div className="space-y-2">
              {taxApplied.map((status) => (
                <div
                  key={status.id}
                  className="flex items-center   gap-1 rounded-md  transition-colors cursor-pointer"
                >
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex-1 cursor-pointer flex items-center justify-between text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Discount Type */}
          {expandedCategory === "discount-type" && (
            <div className="space-y-1">
              {/* Discounted */}
              <div
                className={`bg-neutral-150 rounded-lg h-12 w-118  px-4 py-2.5 cursor-pointer transition-all ${
                  selectedDiscountType === "discounted"
                }`}
                onClick={() => handleDiscountTypeChange("discounted")}
              >
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="rounded-full duration-500 ease-in-out w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedDiscountType === "discounted"
                            ? "border-purple-700 bg-white"
                            : "border-neutral-450 bg-white"
                        }`}
                      >
                        {selectedDiscountType === "discounted" && (
                          <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-semibold text-neutral-1100">
                    Show Only Discounted
                  </span>
                </div>
              </div>

              {/* Without Discounts */}
              <div
                className={`bg-neutral-150 rounded-lg h-12  w-118 px-4 py-2.5 cursor-pointer transition-all ${
                  selectedDiscountType === "without-discounts"
                }`}
                onClick={() => handleDiscountTypeChange("without-discounts")}
              >
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="rounded-full duration-500 ease-in-out w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedDiscountType === "without-discounts"
                            ? "border-purple-700 bg-white"
                            : "border-neutral-450 bg-white"
                        }`}
                      >
                        {selectedDiscountType === "without-discounts" && (
                          <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-semibold text-neutral-1100">
                    Show Without Discounts
                  </span>
                </div>
              </div>

              {/* Custom Range */}
              <div
                className={`bg-neutral-150 rounded-lg  w-118 cursor-pointer transition-all ${
                  selectedDiscountType === "custom-range"
                }`}
              >
                <div
                  className="px-4 py-2.5 cursor-pointer"
                  onClick={() => handleDiscountTypeChange("custom-range")}
                >
                  <div className="flex items-center gap-2">
                    <div className="rounded-full duration-500 ease-in-out w-6 h-6 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedDiscountType === "custom-range"
                            ? "border-purple-700"
                            : "border-neutral-450"
                        }`}
                      >
                        {selectedDiscountType === "custom-range" && (
                          <div className="w-2.5 h-2.5 bg-purple-700 rounded-full"></div>
                        )}
                      </div>
                    </div>

                    <span className="text-base font-semibold text-neutral-1100">
                      Set Custom Discount Range
                    </span>
                  </div>
                </div>

                {selectedDiscountType === "custom-range" && (
                  <div className="px-5 pb-5 space-y-3">
                    {/* Range Input Fixed */}
                    <div className="relative flex items-center w-full border border-gray-300 rounded-sm bg-white overflow-hidden">
                      <span className="absolute left-2 text-neutral-1100 text-sm pointer-events-none">
                        Min
                      </span>

                      <Input
                        type="number"
                        placeholder="0"
                        value={amountMin}
                        onChange={(e) => setAmountMin(e.target.value)}
                        className="flex-1 border-r pl-10 border-t-0 border-l-0 border-b-0 h-8 border-neutral-450 rounded-none shadow-none focus-visible:ring-0 text-gray-900 placeholder:text-neutral-500 text-sm"
                      />

                      <div className="w-5 h-5 flex items-center justify-center -ml-2.5 border border-neutral-400 bg-white rounded-full">
                        <ArrowRightSmallIcon className="w-3 h-3" />
                      </div>

                      <span className="absolute right-45 text-neutral-1100 text-sm pointer-events-none">
                        Max
                      </span>

                      <Input
                        type="number"
                        placeholder="100"
                        value={amountMax}
                        onChange={(e) => setAmountMax(e.target.value)}
                        className="flex-1 border-0 pl-12 focus-visible:ring-0 h-8 placeholder:text-neutral-500 text-gray-900 text-sm"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-neutral-700">
                      <WarningCircleIcon className="w-4 h-4 " />
                      <span>Can&apos;t Exceed 100</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Balance Due */}
          {expandedCategory === "balance-due" && (
            <div className="space-y-2">
              {balanceDue.map((status) => (
                <div
                  key={status.id}
                  className="flex items-center   gap-1 rounded-md  transition-colors cursor-pointer"
                >
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex-1 cursor-pointer flex items-center justify-between text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Payment Mode */}
          {expandedCategory === "payment-mode" && (
            <div className="space-y-2">
              {paymentMode.map((status) => (
                <div
                  key={status.id}
                  className="flex items-center   gap-1 rounded-md  transition-colors cursor-pointer"
                >
                  <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 rounded border-neutral-450"
                    />
                  </div>
                  <Label
                    htmlFor={status.id}
                    className="flex-1 cursor-pointer flex items-center justify-between text-sm"
                  >
                    <span className="text-neutral-700 text-sm font-medium font-archivo">
                      {status.label}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Location Categories */}
          {expandedCategory === "location" && (
            <div className="flex h-64 flex-col">
              <div className="flex flex-1 gap-4 overflow-hidden px-4">
                {/* Customer Types */}
                <div className="w-40 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-2">
                    Customer Type
                  </h3>
                </div>

                {/* Vertical divider */}
                <div className="w-px h-full bg-neutral-250" />

                {/* Customer List */}
                <div className="flex-1 overflow-y-auto space-y-1 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-1">
                    Customers
                  </h3>
                </div>
              </div>
            </div>
          )}

          {/* Operational Categories */}
          {/* Created By */}
          {expandedCategory === "created-by" && (
            <div className="flex  max-w-95  flex-col">
              <div className="border-b border-neutral-250 p-2">
                <div className="relative">
                  <SearchIcon className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    placeholder="Search"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="h-8 pl-8 border-neutral-450 text-sm placeholder:text-neutral-450 font-archivo focus-visible:ring-0"
                  />
                </div>
              </div>

              <div className="flex">
                {/* Customer List */}
                <div className="flex-1 overflow-y-auto  space-y-1 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-1">
                    Customers
                  </h3>
                  {createBy.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => toggleCustomer(c.id)}
                      className="flex items-center gap-3 p-2 rounded cursor-pointer hover:bg-white"
                    >
                      <Image
                        width={32}
                        height={32}
                        src={c.avatar}
                        alt={c.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div className="flex-1 font-archivo ">
                        <div className="font-semibold text-sm">{c.name}</div>
                        <div className="flex items-center  gap-4">
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <PhoneSmallIcon className="h-3 w-3" /> {c.phone}
                          </div>
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <MailSmallIcon className="h-3 w-3" />
                            {c.email.length > 16
                              ? c.email.slice(0, 16) + "..."
                              : c.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Sales Person */}
          {expandedCategory === "sales-person" && (
            <div className="flex max-w-95  flex-col">
              <div className="border-b border-neutral-250 p-2">
                <div className="relative">
                  <SearchIcon className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2" />
                  <Input
                    placeholder="Search"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="h-8 pl-8 border-neutral-450 text-sm placeholder:text-neutral-450 font-archivo focus-visible:ring-0"
                  />
                </div>
              </div>

              <div className="flex">
                {/* Customer List */}
                <div className="flex-1 overflow-y-auto  space-y-1 py-4">
                  <h3 className="text-sm font-archivo text-neutral-1100 font-normal mb-1">
                    Customers
                  </h3>
                  {salesPerson.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => toggleCustomer(c.id)}
                      className="flex items-center gap-3 p-2 rounded cursor-pointer hover:bg-white"
                    >
                      <Image
                        width={32}
                        height={32}
                        src={c.avatar}
                        alt={c.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div className="flex-1 font-archivo ">
                        <div className="font-semibold text-sm">{c.name}</div>
                        <div className="flex items-center  gap-4">
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <PhoneSmallIcon className="h-3 w-3" /> {c.phone}
                          </div>
                          <div className="text-xs flex items-center text-neutral-700 font-medium gap-1">
                            <MailSmallIcon className="h-3 w-3" />
                            {c.email.length > 16
                              ? c.email.slice(0, 16) + "..."
                              : c.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-2 py-2 border-t border-gray-200">
        <Button
          variant="ghost"
          onClick={clearFilters}
          className="text-red-600 hover:bg-red-50 hover:text-red-700 text-sm font-medium"
        >
          <X className="h-4 w-4 -ml-1" />
          <span className="relative">
            Clear Filter
            <span className="absolute left-0 bottom-0.5 w-3 h-px bg-red-600 "></span>
          </span>
        </Button>

        <Button
          className="relative bg-purple-800 hover:bg-purple-700 text-white text-sm font-medium px-6"
          onClick={applyFilters}
        >
          <span className="relative">
            Apply Filter
            <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white "></span>
          </span>
        </Button>
      </div>
    </div>
  );
}
