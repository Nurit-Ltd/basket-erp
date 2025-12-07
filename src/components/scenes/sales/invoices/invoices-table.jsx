"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Search,
  Plus,
  ChevronDown,
  Settings as SettingsIcon,
  EllipsisVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { invoices } from "@/data/invoices-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowSwapIcon,
  CreateNewSaleIcon,
  CreditNotesIcon,
  CsvFileIcon,
  CustomizeViewIcon,
  DefineConditionPlusIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  DropdownEditIcon,
  DropdownFolderDownloadIcon,
  DropdownMailIcon,
  DropdownPrintIcon,
  DropdownRecordPaymentIcon,
  DropdownTrashIcon,
  DropdownUnlinkIcon,
  FilterIcon,
  LeftIcon,
  PdfIcon,
  RightIcon,
  SearchIcon,
  SidebarChevronDown,
  SideBarLockIcon,
  SidebarSearch,
} from "@/components/shared/svg";

import Link from "next/link";
import AddFiltersPage from "./add-filter-modal";

const InvoicesTable = () => {
  const [selectedTab, setSelectedTab] = useState("All Invoices");
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [showSearch, setShowSearch] = useState(false);

  const tabs = ["All Invoices", "Due","Overdue", "Paid",  "Partially Paid", "Add View"];

  const toggleInvoiceSelection = (id) => {
    setSelectedInvoices((prev) =>
      prev.includes(id) ? prev.filter((inv) => inv !== id) : [...prev, id]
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

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTab]);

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
      <div className="flex items-center px-4 -mt-4 gap-0 w-full md:w-[45%] overflow-x-auto scrollbar-hide">
        {tabs.map((tab, index) => (
          <Button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={cn(
              "px-4 h-8 flex rounded-none items-center gap-2 text-sm font-semibold border-b-2 transition-colors relative",
              selectedTab === tab
                ? "text-neutral-1100 border-purple-700"
                : "text-neutral-700 border-transparent"
            )}
          >
            {tab === "Add View" ? (
              <>
                <Plus className="w-4 h-4" />
                {tab}
              </>
            ) : (
              <>
                {tab}

                {index === 0 && (
                  <span
                    className={cn(
                      "bg-[rgba(9,30,66,0.06)] text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700"
                    )}
                  >
                    21
                  </span>
                )}
                {index === 1 && (
                  <span
                    className={cn(
                      "bg-[rgba(9,30,66,0.06)] text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700"
                    )}
                  >
                    1
                  </span>
                )}
                {index === 2 && (
                  <span
                    className={cn(
                      "bg-[rgba(9,30,66,0.06)] text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700"
                    )}
                  >
                    3
                  </span>
                )}
                {index === 3 && (
                  <span
                    className={cn(
                      "bg-[rgba(9,30,66,0.06)] text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700"
                    )}
                  >
                    3
                  </span>
                )}
                {index === 4 && (
                  <span
                    className={cn(
                      "bg-[rgba(9,30,66,0.06)] text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide",
                      selectedTab === tab
                        ? "text-neutral-1100"
                        : "text-neutral-700"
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
      <div className="bg-neutral-100 py-4 border-t border-neutral-250">
        <div className="px-4">
          <div className="flex  flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4 md:gap-0">
            <div className="flex flex-col gap-4 w-full">
              <div className="flex flex-col w-full ">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2  mb-6">
                  {/* Stat Card - Total Invoices */}
                  <div className="bg-white border border-neutral-250 rounded-lg  flex justify-between items-start">
                    <div className="pt-4 pl-4 ">
                      <p className="text-xs  text-neutral-700">
                        Total Invoices
                      </p>
                      <p className="text-2xl font-light text-neutral-1100 mt-2 mb-4">
                        10
                      </p>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="mt-0.5 mr-0.5 focus-visible:ring-0 rounded group hover:bg-neutral-100">
                          <EllipsisVertical className="w-4 h-4 text-neutral-1100 group-hover:text-neutral-400" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="w-36 bg-white border font-archivo   border-neutral-250"
                      >
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* --- OTHER CARDS --- */}
                  <div className="bg-white border border-neutral-250 rounded-lg flex justify-between items-start">
                    <div className="pt-4 pl-4">
                      <p className="text-xs  text-neutral-700">Total Amount</p>
                      <p className="text-2xl font-light text-neutral-1100 mt-2 mb-4">
                        $ 31,750
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="mt-0.5 mr-0.5 focus-visible:ring-0 rounded group hover:bg-neutral-100">
                          <EllipsisVertical className="w-4 h-4 text-neutral-1100 group-hover:text-neutral-400" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="w-36 bg-white border font-archivo  border-neutral-250"
                      >
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="bg-white border border-neutral-250 rounded-lg flex justify-between items-start">
                    <div className="pt-4 pl-4">
                      <p className="text-xs  text-neutral-700">
                        Total Paid
                      </p>
                      <p className="text-2xl font-light text-neutral-1100 mt-2 mb-4">
                       $ 27,200
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="mt-0.5 mr-0.5 focus-visible:ring-0 rounded group hover:bg-neutral-100">
                          <EllipsisVertical className="w-4 h-4 text-neutral-1100 group-hover:text-neutral-400" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="w-36 bg-white border font-archivo  border-neutral-250"
                      >
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="bg-white border border-neutral-250 rounded-lg flex justify-between items-start">
                    <div className="pt-4 pl-4">
                      <p className="text-xs  text-neutral-700">Total Due</p>
                      <p className="text-2xl font-light text-neutral-1100 mt-2 mb-4">
                        $ 4,050
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="mt-0.5 mr-0.5 focus-visible:ring-0 rounded group hover:bg-neutral-100">
                          <EllipsisVertical className="w-4 h-4 text-neutral-1100 group-hover:text-neutral-400" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        className="w-36 bg-white border font-archivo  border-neutral-250"
                      >
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="px-3 py-2 text-neutral-1100 hover:bg-neutral-250 text-xs cursor-pointer">
                          Refresh
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div className="relative flex justify-between items-center ">
                  <div>
                    <div className="flex items-center gap-3 ">
                      <div className="hidden 2xl:flex items-center gap-2 border bg-white border-neutral-450 rounded px-2 h-8 w-full md:w-50">
                        <Input
                          type="text"
                          placeholder="Search"
                          className="border-0 bg-white rounded-none h-8 shadow-none placeholder:text-neutral-500 placeholder:font-archivo focus-visible:ring-0 focus-visible:ring-offset-0 h-auto text-sm flex-1"
                        />
                        <div className="w-6 h-6 flex items-center justify-center rounded-xs -mr-1.5 bg-neutral-100">
                          <SearchIcon className="w-4 h-4 text-neutral-1100" />
                        </div>
                      </div>
                      <div className="w-px h-6 bg-neutral-250 "></div>
                      <div className="flex items-center gap-2  py-3 border-t border-neutral-100">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              className="h-8 px-3 w-24 border-none bg-neutral-150 rounded-sm text-neutral-1100 text-sm font-semibold  shadow-none"
                            >
                              <FilterIcon className="w-4 h-4" />
                              <span className="relative ">
                                Filter
                                <span className="absolute left-0 bottom-0.5 w-3 h-px bg-neutral-1100"></span>
                              </span>
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent
                            align="start"
                            side="bottom"
                            className="px-0 py-0 bg-transparent border-none shadow-none min-w-124.5"
                          >
                            <AddFiltersPage />
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <Button
                        onClick={() => setShowSearch(!showSearch)}
                        className="2xl:hidden flex items-center p-2 rounded-full hover:bg-gray-100 transition"
                      >
                        <SearchIcon className="w-5 h-5 text-neutral-1100" />
                      </Button>

                      {showSearch && (
                        <div className="absolute top-10 left-0 right-0 flex md:hidden items-center gap-2 border border-neutral-400/30 bg-white rounded px-2 h-8 w-full shadow-sm z-50">
                          <SearchIcon className="w-4 h-4 text-neutral-1100" />
                          <Input
                            autoFocus
                            type="text"
                            placeholder="Search..."
                            className="border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 h-auto text-sm flex-1"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0">
                     <Link href="/sales/invoices/new-invoice">
                     <Button className="h-8 px-4 flex items-center gap-2 bg-purple-800 text-white text-sm font-semibold hover:bg-purple-800/90 ">
                      <CreateNewSaleIcon className="text-white"/>
                      <span className="relative ">
                       
                       Create New Sale
                        <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white"></span>
                      </span>
                    </Button>
                     </Link>

                   
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-transparent border-b border-[rgba(9,30,66,0.06)]">
                  {/* ID Column */}
                  <TableHead className="flex gap-1 items-center justify-start min-w-32 px-2 py-2">
                    <div className="mt-3.5">
                      <Checkbox
                        checked={selectedInvoices.includes("")}
                        onChange={() => toggleInvoiceSelection("")}
                        className="w-4 h-4"
                      />
                    </div>

                    <div
                      className="
      flex items-center gap-1 pl-2 px-2 -mb-2 py-1 min-w-32 
      hover:bg-purple-100 rounded overflow-hidden group
      data-[state=open]:bg-purple-100
    "
                    >
                      <span className="flex-1 font-semibold text-neutral-700 text-xs tracking-[0.24px] leading-3">
                        ID #
                      </span>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="
            w-8 h-8 p-0 -mr-1
            opacity-0
            group-hover:opacity-100
            hover:bg-neutral-250
            data-[state=open]:opacity-100
            transition-opacity
          "
                          >
                            <ArrowSwapIcon className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          className="
          bg-white border-4 w-50 border-neutral-250 
          rounded-lg text-xs font-semibold
        "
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

                  {/* Other Columns */}
                  {[
                    {
                      label: "Customer",
                      min: "min-w-50",
                      type: "newestOldest",
                    },
                    { label: "Date", min: "min-w-60", type: "newestOldest" },
                    { label: "Status", min: "min-w-60", type: "status" }, // SPECIAL DROPDOWN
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
                    // Default dropdown items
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
                        className={`${col.min} px-2 py-1 group`}
                      >
                        <div
                          className={`
            flex items-center gap-1 hover:bg-purple-100 rounded pl-2 pr-0 py-1 group/data
            data-[state=open]:bg-purple-100
            ${col.right ? "justify-end" : ""}
          `}
                        >
                          <span
                            className={`
              font-semibold text-neutral-700 text-xs 
              ${col.right ? "text-right" : "flex-1"}
            `}
                          >
                            {col.label}
                          </span>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                className="
                               w-8 h-8 p-0
                               opacity-0
                               mr-1
                               group-hover:opacity-100
                             hover:bg-neutral-250
                               group-data-[state=open]:opacity-100
                               transition-opacity
                              "
                              >
                                <ArrowSwapIcon className="w-5 h-5" />
                              </Button>
                            </DropdownMenuTrigger>

                            {col.type === "status" ? (
                              <DropdownMenuContent
                                align="end"
                                className="
                               bg-white 
                                 border-4 border-neutral-250 
                                 rounded-xl 
                                 shadow-lg 
                                 w-50 
                                 
                                 "
                              >
                                <DropdownMenuItem
                                  className="
                   
                                 text-sm
                                 font-semibold 
                               text-neutral-1100
                               hover:bg-neutral-100
                                 rounded-md
                                  "
                                >
                                  Priority Based
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                  className="
                   
                                   text-sm
                                   font-semibold 
                                   text-neutral-1100
                                 hover:bg-neutral-100
                                   rounded-md
                                   "
                                >
                                  Alphabetical
                                </DropdownMenuItem>

                                <div className="my-1 h-px bg-neutral-250" />

                                <DropdownMenuItem
                                  className="
                   
                                     text-sm
                                     font-semibold 
                                     text-red-600
                                   hover:bg-red-100
                                      rounded-md
                    
                                      "
                                >
                                  Remove Sorting
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            ) : (
                              <DropdownMenuContent
                                align="end"
                                className="bg-white border-4 w-50 border-neutral-250 rounded-lg text-xs font-semibold"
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
                {paginatedInvoices.map((invoice) => (
                  <TableRow
                    key={invoice.id}
                    className="group hover:bg-neutral-250 transition-colors border-none"
                  >
                    {/* Checkbox + ID */}
                    <TableCell className="min-w-32 px-2 py-4">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedInvoices.includes(invoice.id)}
                          onChange={() => toggleInvoiceSelection(invoice.id)}
                          className="w-4 h-4 rounded border-neutral-450"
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
                      <span className="text-sm text-neutral-1100">
                        {invoice.date}
                      </span>
                    </TableCell>

                    {/* Status */}
                    <TableCell className="min-w-60 px-2 py-4">
                      <div className="flex items-center gap-2">
                        <Badge
                          className={cn(
                            "px-2 py-1 flex items-center shadow-none gap-1 text-sm font-normal border-0",
                            invoice.statusColor
                          )}
                        >
                          <span
                            className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              invoice.dotColor
                            )}
                          />
                          {invoice.status}
                        </Badge>
                        {invoice.status2 && (
                          <Badge
                            className={cn(
                              "px-2 py-1 flex items-center shadow-none gap-1 text-sm font-normal border-0",
                              invoice.status2Color
                            )}
                          >
                            <span
                              className={cn(
                                "w-1.5 h-1.5 rounded-full",
                                invoice.dot2Color
                              )}
                            />
                            {invoice.status2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    {/* Amount */}
                    <TableCell className="min-w-50 pr-12 py-4 text-right">
                      ${Number(invoice.amount ?? 0).toLocaleString()}
                    </TableCell>

                    {/* Paid */}
                    <TableCell className="min-w-50 pr-12 py-4 text-right">
                      ${Number(invoice.paid ?? 0).toLocaleString()}
                    </TableCell>

                    {/* Due */}
                    <TableCell className="min-w-50 pr-12 py-4 text-right">
                      ${Number(invoice.due ?? 0).toLocaleString()}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="w-12 px-2 py-4">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-purple-800 rounded-full"
                            >
                              <EllipsisVertical className="w-4 h-4 text-white" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent
                            align="end"
                            className="bg-white border-4 border-neutral-250 text-sm w-57.5 font-semibold"
                          >
                            <DropdownMenuItem className="flex gap-2 hover:bg-neutral-250 cursor-pointer">
                              <DropdownEditIcon /> Edit
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex gap-2 hover:bg-neutral-250 cursor-pointer ">
                              <DropdownRecordPaymentIcon /> Receive Payment
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex gap-2 hover:bg-neutral-250 cursor-pointer">
                              <CreditNotesIcon /> Convert to Credit Note
                            </DropdownMenuItem>
                            <div className="my-1 h-px bg-neutral-250" />

                            <DropdownMenuItem className="flex gap-2 mt-1 hover:bg-neutral-250 cursor-pointer">
                              <DropdownMailIcon /> Send Email
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex items-center justify-between hover:bg-neutral-250 cursor-pointer">
                              <span className="flex items-center gap-2">
                                <DropdownMailIcon /> Send SMS
                              </span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex gap-2 hover:bg-neutral-250 cursor-pointer">
                              <DropdownPrintIcon /> Print
                            </DropdownMenuItem>
                            <div className="my-1 h-px bg-neutral-250" />

                            <DropdownMenuItem className="flex gap-2 text-red-700 hover:bg-red-100 cursor-pointer pt-2">
                              <DropdownTrashIcon /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
        <div className="sticky bottom-0 left-0 w-full">
          <div className="flex  items-center justify-between gap-2 px-6 py-2 bg-neutral-100 mt-4 border-t border-[rgba(9,30,66,0.06)] shadow-[0px_-24px_16px_0px_rgba(9,30,66,0.03),0px_-12px_8px_0px_rgba(9,30,66,0.03),0px_-6px_4px_0px_rgba(9,30,66,0.03)]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal text-neutral-700">Show</span>
              <div className="flex items-center  px-1 border border-neutral-400/30 rounded bg-white h-8 w-20">
                <Input
                  type="number"
                  value={itemsPerPage}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 25;
                    setItemsPerPage(Math.max(1, value));
                    setCurrentPage(1);
                  }}
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-auto p-0 text-sm font-normal text-neutral-1100 text-center w-full"
                />
                <div className="bg-neutral-150 p-1">
                  <SidebarChevronDown className="w-4 h-4  text-neutral-1100 " />
                </div>
              </div>
              <span className="text-xs font-normal text-neutral-700">
                per page
              </span>
            </div>

            <div className="flex-1  text-center">
              <span className="text-xs font-normal text-neutral-700">
                Showing
                <span className="font-bold px-1  text-neutral-1100">
                  {startIndex + 1}
                </span>
                from
                <span className="font-bold px-1 text-neutral-1100">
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
                className="h-8 w-8 rounded-full hover:bg-neutral-150 text-[#13084D] disabled:opacity-50"
              >
                <DoubleLeftIcon className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-8 w-8 rounded-full hover:bg-neutral-150 text-[#13084D] disabled:opacity-50"
              >
                <LeftIcon className="w-5 h-5" />
              </Button>
              {getPageNumbers().map((page, index) => {
                if (page === "ellipsis-start" || page === "ellipsis-end") {
                  return (
                    <div
                      key={`ellipsis-${index}`}
                      className="flex items-center justify-center h-8 px-3.5"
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
                      "h-8 min-w-8 px-3 rounded text-sm font-semibold",
                      isActive
                        ? "bg-neutral-200/6 border border-neutral-400/30  text-neutral-1100 hover:bg-[rgba(9,30,66,0.08)]"
                        : "bg-transparent text-neutral-1100 hover:bg-neutral-150"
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
                className="h-8 w-8 rounded-full hover:bg-neutral-150 text-[#13084D] disabled:opacity-50"
              >
                <RightIcon className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="h-8 w-8 rounded-full hover:bg-neutral-150 text-[#13084D] disabled:opacity-50"
              >
                <DoubleRightIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicesTable;
