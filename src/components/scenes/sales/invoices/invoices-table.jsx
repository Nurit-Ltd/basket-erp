"use client";

import {
  ArrowSwapIcon,
  CreateNewPlusIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  DropdownEditIcon,
  DropdownMailIcon,
  DropdownPrintIcon,
  DropdownRecordPaymentIcon,
  DropdownTrashIcon,
  FilterIcon,
  LeftIcon,
  RightIcon,
  SearchIcon,
  SidebarChevronDown,
} from "@/components/shared/svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { invoices } from "@/data/invoices-data";
import { cn } from "@/lib/utils";
import { EllipsisVertical, Plus } from "lucide-react";
import { useMemo, useState } from "react";

import AddFiltersPage from "@/components/scenes/sales/invoices/add-filter-modal";
import Link from "next/link";

const InvoicesTable = () => {
  const [selectedTab, setSelectedTab] = useState("All Invoices");
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [showSearch, setShowSearch] = useState(false);

  const tabs = [
    "All Invoices",
    "Due",
    "Overdue",
    "Paid",
    "Partially Paid",
    "Add View",
  ];

  const toggleInvoiceSelection = (id) => {
    setSelectedInvoices((prev) =>
      prev.includes(id) ? prev.filter((inv) => inv !== id) : [...prev, id],
    );
  };

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      if (selectedTab === "All Invoices") return true;
      return invoice.status.toLowerCase() === selectedTab.toLowerCase();
    });
  }, [selectedTab]);

  const totalItems = filteredInvoices.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedInvoices = filteredInvoices.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      if (currentPage <= 2) end = 4;
      if (currentPage >= totalPages - 1) start = totalPages - 3;
      if (start > 2) pages.push("ellipsis-start");
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages - 1) pages.push("ellipsis-end");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div>
      <div className="scrollbar-hide -mt-4 flex w-full items-center gap-0 overflow-x-auto px-4 md:w-[45%]">
        {tabs.map((tab, index) => (
          <Button
            key={tab}
            onClick={() => {
              setSelectedTab(tab);
              setCurrentPage(1);
            }}
            className={cn(
              "relative flex h-8 items-center gap-2 rounded-none border-b-2 px-4 text-sm font-semibold transition-colors",
              selectedTab === tab
                ? "text-neutral-1100 border-purple-700"
                : "border-transparent text-neutral-700",
            )}
          >
            {tab === "Add View" ? (
              <>
                <Plus className="h-4 w-4" />
                {tab}
              </>
            ) : (
              <>
                {tab}

                {index === 0 && (
                  <span
                    className={cn(
                      "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700",
                    )}
                  >
                    21
                  </span>
                )}
                {index === 1 && (
                  <span
                    className={cn(
                      "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700",
                    )}
                  >
                    1
                  </span>
                )}
                {index === 2 && (
                  <span
                    className={cn(
                      "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700",
                    )}
                  >
                    3
                  </span>
                )}
                {index === 3 && (
                  <span
                    className={cn(
                      "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700",
                    )}
                  >
                    3
                  </span>
                )}
                {index === 4 && (
                  <span
                    className={cn(
                      "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700",
                    )}
                  >
                    5
                  </span>
                )}
              </>
            )}
          </Button>
        ))}
      </div>
      <div className="border-neutral-250 border-t bg-neutral-100 py-4">
        <div className="px-4">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-0">
            <div className="flex w-full flex-col gap-4">
              <div className="flex w-full flex-col">
                <div className="mb-6 grid grid-cols-1 gap-2 md:grid-cols-4">
                  <div className="border-neutral-250 flex items-start justify-between rounded-lg border bg-white">
                    <div className="pt-4 pl-4">
                      <p className="text-xs text-neutral-700">Total Invoices</p>
                      <p className="text-neutral-1100 mt-2 mb-4 text-2xl font-light">
                        10
                      </p>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="group mt-0.5 mr-0.5 rounded hover:bg-neutral-100 focus-visible:ring-0">
                          <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-neutral-400" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="font-archivo border-neutral-250 w-36 border-4 bg-white"
                      >
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="border-neutral-250 flex items-start justify-between rounded-lg border bg-white">
                    <div className="pt-4 pl-4">
                      <p className="text-xs text-neutral-700">Total Amount</p>
                      <p className="text-neutral-1100 mt-2 mb-4 text-2xl font-light">
                        $ 31,750
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="group hover:bg-neutral-250 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                          <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="font-archivo border-neutral-250 w-36 border-4 bg-white"
                      >
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="border-neutral-250 flex items-start justify-between rounded-lg border bg-white">
                    <div className="pt-4 pl-4">
                      <p className="text-xs text-neutral-700">Total Paid</p>
                      <p className="text-neutral-1100 mt-2 mb-4 text-2xl font-light">
                        $ 27,200
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="group hover:bg-neutral-250 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                          <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="font-archivo border-neutral-250 w-36 border-4 bg-white"
                      >
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="border-neutral-250 flex items-start justify-between rounded-lg border bg-white">
                    <div className="pt-4 pl-4">
                      <p className="text-xs text-neutral-700">Total Due</p>
                      <p className="text-neutral-1100 mt-2 mb-4 text-2xl font-light">
                        $ 4,050
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="group hover:bg-neutral-250 mt-0.5 mr-0.5 rounded focus-visible:ring-0">
                          <EllipsisVertical className="text-neutral-1100 h-4 w-4 group-hover:text-purple-700" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="font-archivo border-neutral-250 w-36 border-4 bg-white"
                      >
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-neutral-1100 hover:bg-neutral-250 cursor-pointer px-3 py-2 text-xs">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div className="relative flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="border-neutral-250 hidden h-8 w-full items-center gap-2 rounded border bg-white px-2 md:w-50 2xl:flex">
                        <Input
                          type="text"
                          placeholder="Search"
                          className="placeholder:font-archivo h-8 flex-1 rounded-none border-0 text-sm shadow-none placeholder:text-neutral-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        <div className="-mr-1.5 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                          <SearchIcon className="text-neutral-1100 h-4 w-4" />
                        </div>
                      </div>
                      <div className="bg-neutral-250 h-6 w-px"></div>
                      <div className="flex items-center gap-2 border-t border-neutral-100 py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              className="bg-neutral-150 text-neutral-1100 h-8 w-24 rounded-sm border-none px-3 text-sm font-semibold shadow-none"
                            >
                              <FilterIcon className="h-4 w-4" />
                              <span className="relative">
                                Filter
                                <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                              </span>
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent
                            align="start"
                            side="bottom"
                            className="min-w-124.5 border-none bg-transparent px-0 py-0 shadow-none"
                          >
                            <AddFiltersPage />
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <Button
                        onClick={() => setShowSearch(!showSearch)}
                        className="flex items-center rounded-full p-2 transition hover:bg-gray-100 2xl:hidden"
                      >
                        <SearchIcon className="text-neutral-1100 h-5 w-5" />
                      </Button>

                      {showSearch && (
                        <div className="absolute top-10 right-0 left-0 z-50 flex h-8 w-full items-center gap-2 rounded border border-neutral-400/30 bg-white px-2 shadow-sm md:hidden">
                          <SearchIcon className="text-neutral-1100 h-4 w-4" />
                          <Input
                            autoFocus
                            type="text"
                            placeholder="Search..."
                            className="h-auto flex-1 border-0 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0">
                    <Link href="/sales/invoices/new-invoice">
                      <Button className="flex h-8 items-center gap-2 bg-purple-800 px-4 text-sm font-semibold text-white hover:bg-purple-800/90">
                        <CreateNewPlusIcon className="text-white" />
                        <span className="relative">
                          Create New Sale
                          <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                        </span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden overflow-hidden md:block">
            <Table>
              <TableHeader>
                <TableRow className="border-neutral-250 border-b bg-transparent">
                  {/* ID Column */}
                  <TableHead className="flex min-w-32 items-center justify-start gap-1 px-2 py-2">
                    <div className="mt-3.5">
                      <Checkbox
                        checked={selectedInvoices.includes("")}
                        onChange={() => toggleInvoiceSelection("")}
                        className="h-4 w-4"
                      />
                    </div>

                    <div className="group -mb-2 flex min-w-32 items-center gap-1 overflow-hidden rounded px-2 py-1 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100">
                      <span className="flex-1 text-xs leading-3 font-semibold tracking-[0.24px] text-neutral-700">
                        ID #
                      </span>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="hover:bg-neutral-250 -mr-1 h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100"
                          >
                            <ArrowSwapIcon className="text-neutral-1100 h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="border-neutral-250 w-50 rounded-lg border-4 bg-white text-xs font-semibold"
                        >
                          <DropdownMenuItem className="hover:bg-neutral-250">
                            Newest First
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-neutral-250">
                            Oldest First
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>

                  {[
                    {
                      label: "Customer",
                      min: "min-w-50",
                      type: "newestOldest",
                    },
                    { label: "Date", min: "min-w-60", type: "newestOldest" },
                    { label: "Status", min: "min-w-60", type: "status" },
                    {
                      label: "Amount",
                      min: "min-w-60",
                      right: true,
                      type: "highLow",
                    },
                    {
                      label: "Paid",
                      min: "min-w-60",
                      right: true,
                      type: "highLow",
                    },
                    {
                      label: "Due",
                      min: "min-w-60",
                      right: true,
                      type: "highLow",
                    },
                  ].map((col) => {
                    let items = [];
                    if (col.type === "newestOldest")
                      items = ["Newest First", "Oldest First"];
                    else if (col.type === "status")
                      items = [
                        "Priority Based",
                        "Alphabetical",
                        "Remove Sorting",
                      ];
                    else if (col.type === "highLow")
                      items = ["High to Low", "Low to High"];

                    return (
                      <TableHead
                        key={col.label}
                        className={`${col.min} group px-2 py-1`}
                      >
                        <div
                          className={`group/data flex items-center gap-1 rounded py-1 pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""} `}
                        >
                          <span
                            className={`text-xs font-semibold text-neutral-700 ${col.right ? "text-right" : "flex-1"} `}
                          >
                            {col.label}
                          </span>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                className="hover:bg-neutral-250 mr-1 h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100 group-data-[state=open]:opacity-100"
                              >
                                <ArrowSwapIcon className="text-neutral-1100 h-5 w-5" />
                              </Button>
                            </DropdownMenuTrigger>

                            {col.type === "status" ? (
                              <DropdownMenuContent
                                align="end"
                                className="border-neutral-250 w-50 rounded-xl border-4 bg-white shadow-lg"
                              >
                                <DropdownMenuItem className="text-neutral-1100 rounded-md text-sm font-semibold hover:bg-neutral-100">
                                  Priority Based
                                </DropdownMenuItem>

                                <DropdownMenuItem className="text-neutral-1100 rounded-md text-sm font-semibold hover:bg-neutral-100">
                                  Alphabetical
                                </DropdownMenuItem>

                                <div className="bg-neutral-250 my-1 h-px" />

                                <DropdownMenuItem className="rounded-md text-sm font-semibold text-red-600 hover:bg-red-100">
                                  Remove Sorting
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            ) : (
                              <DropdownMenuContent
                                align="end"
                                className="border-neutral-250 w-50 rounded-lg border-4 bg-white text-xs font-semibold"
                              >
                                {items.map((item) => (
                                  <DropdownMenuItem
                                    className="hover:bg-neutral-250"
                                    key={item}
                                  >
                                    {item}
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            )}
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    );
                  })}

                  <TableHead className="w-12 px-2 py-1" />
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedInvoices.map((invoice) => {
                  const isChecked = selectedInvoices.includes(invoice.id);

                  return (
                    <TableRow
                      key={invoice.id}
                      className={cn(
                        "group border-none transition-colors duration-300",
                        isChecked ? "bg-purple-100" : "hover:bg-neutral-250",
                      )}
                    >
                      {/* Checkbox + ID */}
                      <TableCell className="min-w-32 px-2 py-4">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={isChecked}
                            onChange={() => toggleInvoiceSelection(invoice.id)}
                            className="border-neutral-450 h-4 w-4 rounded"
                          />
                          <span className="text-sm font-semibold text-purple-700">
                            {invoice.id}
                          </span>
                        </div>
                      </TableCell>

                      {/* Customer */}
                      <TableCell className="min-w-50 px-2 py-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-purple-700">
                            {invoice.customer}
                          </span>
                          <span className="text-[10px] font-medium text-neutral-700">
                            {invoice.platform}
                          </span>
                        </div>
                      </TableCell>

                      {/* Date */}
                      <TableCell className="min-w-60 px-2 py-4">
                        <span className="text-neutral-1100 text-sm">
                          {invoice.date}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="min-w-60 px-2 py-4">
                        <div className="flex items-center gap-2">
                          <Badge
                            className={cn(
                              "flex items-center gap-1 border-0 px-2 py-1 text-sm font-normal shadow-none",
                              invoice.statusColor,
                            )}
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                invoice.dotColor,
                              )}
                            />
                            {invoice.status}
                          </Badge>

                          {invoice.status2 && (
                            <Badge
                              className={cn(
                                "flex items-center gap-1 border-0 px-2 py-1 text-sm font-normal shadow-none",
                                invoice.status2Color,
                              )}
                            >
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 rounded-full",
                                  invoice.dot2Color,
                                )}
                              />
                              {invoice.status2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>

                      {/* Amount */}
                      <TableCell className="min-w-50 py-4 pr-12 text-right">
                        ${Number(invoice.amount ?? 0).toLocaleString()}
                      </TableCell>

                      {/* Paid */}
                      <TableCell className="min-w-50 py-4 pr-12 text-right">
                        ${Number(invoice.paid ?? 0).toLocaleString()}
                      </TableCell>

                      {/* Due */}
                      <TableCell className="min-w-50 py-4 pr-12 text-right">
                        ${Number(invoice.due ?? 0).toLocaleString()}
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="w-12 px-2 py-4">
                        <div className="opacity-0 transition-opacity group-hover:opacity-100">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-full bg-purple-800"
                              >
                                <EllipsisVertical className="h-4 w-4 text-white" />
                              </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                              align="end"
                              className="border-neutral-250 w-57.5 border-4 bg-white text-sm font-semibold"
                            >
                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                                <DropdownEditIcon /> Edit
                              </DropdownMenuItem>

                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                                <DropdownRecordPaymentIcon /> Receive Payment
                              </DropdownMenuItem>

                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                                <ArrowSwapIcon /> Convert to Credit Note
                              </DropdownMenuItem>

                              <div className="bg-neutral-250 my-1 h-px" />

                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                                <DropdownMailIcon /> Send Email
                              </DropdownMenuItem>

                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer justify-between">
                                <span className="flex items-center gap-2">
                                  <DropdownMailIcon /> Send SMS
                                </span>
                              </DropdownMenuItem>

                              <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                                <DropdownPrintIcon /> Print
                              </DropdownMenuItem>

                              <div className="bg-neutral-250 my-1 h-px" />

                              <DropdownMenuItem className="flex cursor-pointer gap-2 pt-2 text-red-700 hover:bg-red-100">
                                <DropdownTrashIcon /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
        <div className="sticky bottom-0 left-0 w-full">
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[rgba(9,30,66,0.06)] bg-neutral-100 px-6 py-2 shadow-[0px_-24px_16px_0px_rgba(9,30,66,0.03),0px_-12px_8px_0px_rgba(9,30,66,0.03),0px_-6px_4px_0px_rgba(9,30,66,0.03)]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-neutral-700">Show</span>
              <div className="flex h-8 w-20 items-center rounded border border-neutral-400/30 bg-white px-1">
                <Input
                  type="number"
                  value={itemsPerPage}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 25;
                    setItemsPerPage(Math.max(1, value));
                    setCurrentPage(1);
                  }}
                  className="text-neutral-1100 h-auto w-full border-0 p-0 text-center text-sm font-normal focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <div className="bg-neutral-150 p-1">
                  <SidebarChevronDown className="text-neutral-1100 h-4 w-4" />
                </div>
              </div>
              <span className="text-xs font-normal text-neutral-700">
                per page
              </span>
            </div>

            <div className="flex-1 text-center">
              <span className="text-xs font-normal text-neutral-700">
                Showing
                <span className="text-neutral-1100 px-1 font-bold">
                  {startIndex + 1}
                </span>
                from
                <span className="text-neutral-1100 px-1 font-bold">
                  {totalItems}
                </span>
                results
              </span>
            </div>

            <div className="flex items-center gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="hover:bg-neutral-150 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
              >
                <DoubleLeftIcon className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="hover:bg-neutral-150 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
              >
                <LeftIcon className="h-5 w-5" />
              </Button>
              {getPageNumbers().map((page, index) => {
                if (page === "ellipsis-start" || page === "ellipsis-end") {
                  return (
                    <div
                      key={`ellipsis-${index}`}
                      className="flex h-8 items-center justify-center px-3.5"
                    >
                      <span className="text-sm font-semibold text-[#435886]">
                        ...
                      </span>
                    </div>
                  );
                }
                const isActive = page === currentPage;
                return (
                  <Button
                    key={page}
                    variant={isActive ? "secondary" : "default"}
                    onClick={() => handlePageChange(page)}
                    className={cn(
                      "h-8 min-w-8 rounded px-3 text-sm font-semibold",
                      isActive
                        ? "text-neutral-1100 border border-neutral-400/30 bg-neutral-200/6 hover:bg-[rgba(9,30,66,0.08)]"
                        : "text-neutral-1100 hover:bg-neutral-150 bg-transparent",
                    )}
                  >
                    {page}
                  </Button>
                );
              })}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="hover:bg-neutral-150 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
              >
                <RightIcon className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="hover:bg-neutral-150 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
              >
                <DoubleRightIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicesTable;
