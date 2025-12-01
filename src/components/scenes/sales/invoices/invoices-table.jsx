"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Search,
  Plus,
  ChevronDown,
  Settings as SettingsIcon,
  EllipsisVertical,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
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
  CsvFileIcon,
  CustomizeViewIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  DropdownEditIcon,
  DropdownFolderDownloadIcon,
  DropdownMailIcon,
  DropdownPrintIcon,
  DropdownRecordPaymentIcon,
  DropdownTrashIcon,
  DropdownUnlinkIcon,
  LeftIcon,
  PdfIcon,
  RightIcon,
  SearchIcon,
  SidebarChevronDown,
  SideBarLockIcon,
  SidebarSearch,
} from "@/components/shared/svg";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import CustomViewSheet from "./custom-view-sheet";
import Link from "next/link";

const InvoicesTable = () => {
  const [selectedTab, setSelectedTab] = useState("All Invoices");
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("CSV");

  const tabs = ["All Invoices", "Sent", "Paid", "Overdue", "Draft", "Add View"];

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

  const downloadFile = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };
  const handleDownload = (format) => {
    setSelectedFormat(format);
    if (format === "CSV") {
      downloadFile("data.csv", "name,age\nAlice,25\nBob,30", "text/csv");
    } else if (format === "XLSX") {
      downloadFile(
        "data.xlsx",
        "Example Excel content",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
    } else if (format === "PDF") {
      downloadFile("data.pdf", "Example PDF content", "application/pdf");
    }
  };

  return (
   <div className="">
     <div className="px-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4 md:gap-0">
        <div className="flex items-center gap-0 border-b w-full md:w-[45%] border-[rgba(9,30,66,0.06)] overflow-x-auto scrollbar-hide">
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
                      11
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
                      6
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
                      4
                    </span>
                  )}
                </>
              )}
            </Button>
          ))}
        </div>

        <div className="relative flex items-center gap-3">
          <div className="hidden 2xl:flex items-center gap-2 border border-neutral-450 rounded px-2 h-8 w-full md:w-64">
            <SearchIcon className="w-4 h-4 text-neutral-1100" />
            <Input
              type="text"
              placeholder="Search"
              className="border-0 shadow-none placeholder:text-neutral-450 placeholder:font-archivo focus-visible:ring-0 focus-visible:ring-offset-0 h-auto text-sm flex-1"
            />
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

          <div className="w-px h-6 bg-[rgba(9,30,66,0.06)]" />

         <Sheet>
 
  <SheetTrigger asChild>
    <Button
      variant="secondary"
      className="h-8 px-4 bg-neutral-150 text-neutral-1100 text-sm font-semibold hover:bg-[rgba(9,30,66,0.05)] flex items-center gap-2"
    >
      <CustomizeViewIcon className="w-4 h-4" />

      <span className="hidden 2xl:inline relative">
        Customize View
        <span className="absolute left-0 bottom-0.5 w-3 h-px bg-neutral-1100 "></span>
      </span>
    </Button>
  </SheetTrigger>


  <SheetContent side="top" className="  h-180 border-none  BackdropBlur64 bg-white">
    <CustomViewSheet/>
  </SheetContent>
</Sheet>

          <div className="flex items-center gap-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex">
                  <Button
                    variant="secondary"
                    className="h-8 px-4 bg-neutral-150 text-neutral-1100 text-sm font-semibold hover:bg-[rgba(9,30,66,0.05)] rounded-r-none border-r-0 flex items-center gap-2"
                  >
                    <span className="hidden  items-center gap-1 md:flex relative">
                      Download
                      <span className="absolute left-0 bottom-0.5 w-3 h-px bg-neutral-1100 "></span>
                      {selectedFormat}
                    </span>
                  </Button>

                  <Button
                    variant="secondary"
                    className="h-8 px-2 bg-neutral-150 text-neutral-1100 hover:bg-[rgba(9,30,66,0.05)] rounded-l-none border-l border-white"
                  >
                    <SidebarChevronDown className="w-4 h-4" />
                  </Button>
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="bg-white w-49 font-archivo text-neutral-1100 font-semibold border-4 border-neutral-250 "
              >
                <DropdownMenuItem className="hover:bg-neutral-250" onClick={() => handleDownload("CSV")}>
                  <CsvFileIcon /> Download .csv
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-neutral-250" onClick={() => handleDownload("XLSX")}>
                  <CsvFileIcon /> Download .xlsx
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-neutral-250" onClick={() => handleDownload("PDF")}>
                  <PdfIcon /> Download .pdf
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-0">
            <Button className="h-8 px-4 bg-purple-800 text-white text-sm font-semibold hover:bg-purple-800/90 rounded-r-none border-r border-white/20">
              <span className="relative">
                Add New
                <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white"></span>
              </span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="h-8 px-3 bg-purple-800 text-white hover:bg-purple-800/90 rounded-l-none border-l border-white">
                  <SidebarChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-51 bg-white border-4 text-neutral-500 text-sm font-semibold border-neutral-250 rounded-md"
                align="end"
              >
                 <Link href="/sales/invoices/new-invoice">
                 <DropdownMenuItem className="text-neutral-1100 cursor-pointer hover:bg-neutral-250 ">
                  New Invoice
                </DropdownMenuItem>
                 </Link>
                <DropdownMenuItem className="text-neutral-1100 cursor-pointer hover:bg-neutral-250">
                  Upload Invoice
                </DropdownMenuItem>
                <DropdownMenuItem className="border-b pb-4 cursor-pointer border-neutral-250 flex items-center justify-between rounded-none">
                  Scan Invoice
                  <SideBarLockIcon />
                </DropdownMenuItem>
                <DropdownMenuItem className="pt-4 cursor-pointer flex items-center justify-between">
                  New Subscription
                  <SideBarLockIcon />
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer flex items-center justify-between">
                  New Credit Note
                  <SideBarLockIcon />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div className="hidden md:block overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b  border-[rgba(9,30,66,0.06)] hover:bg-transparent">
              <TableHead className="w-12 py-3 px-3 text-center">
                <Checkbox
                  type="checkbox"
                  className="w-4 h-4 rounded border-neutral-450"
                />
              </TableHead>
              <TableHead className="w-[200px] py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                ID #
              </TableHead>
              <TableHead className="py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Customer
              </TableHead>
              <TableHead className="py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Date Issued
              </TableHead>
              <TableHead className="py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Due Date
              </TableHead>
              <TableHead className="w-51 py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Status
              </TableHead>
              <TableHead className="py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Payment Mode
              </TableHead>
              <TableHead className="text-right py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Amount
              </TableHead>
              <TableHead className="text-right py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Paid
              </TableHead>
              <TableHead className="text-right py-3 px-2 text-xs font-semibold text-neutral-700 uppercase tracking-wide">
                Balance
              </TableHead>
              <TableHead className="w-12 py-3"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedInvoices.map((invoice) => (
              <TableRow
                key={invoice.id}
                className="group hover:bg-neutral-250 transition-colors border-b-0 "
              >
                <TableCell className="w-12 py-4 px-9">
                  <Checkbox
                    type="checkbox"
                    checked={selectedInvoices.includes(invoice.id)}
                    onChange={() => toggleInvoiceSelection(invoice.id)}
                    className="w-4 h-4 rounded border-neutral-450"
                  />
                </TableCell>
                <TableCell className="w-[200px] py-4 px-2">
                  <span className="text-sm font-semibold text-purple-700">
                    {invoice.id}
                  </span>
                </TableCell>
                <TableCell className="py-4 px-2">
                  <span className="text-sm font-semibold text-purple-700">
                    {invoice.customer}
                  </span>
                </TableCell>
                <TableCell className="py-4 px-2">
                  <span className="text-sm font-normal text-neutral-1100">
                    {invoice.dateIssued}
                  </span>
                </TableCell>
                <TableCell className="py-4 px-2">
                  <span className="text-sm font-normal text-neutral-1100">
                    {invoice.dueDate}
                  </span>
                </TableCell>
                <TableCell className="w-[205px] py-4 px-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={cn(
                        "px-2 py-1 rounded flex items-center gap-1 text-xs font-normal border-0",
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
                          "px-2 py-1 rounded flex items-center gap-1 text-xs font-normal border-0",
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
                <TableCell className="py-4 px-2">
                  <span className="text-sm font-normal text-neutral-1100">
                    {invoice.paymentMode}
                  </span>
                </TableCell>
                <TableCell className="text-right py-4 px-2">
                  <span className="text-base font-normal text-neutral-1100">
                    $ {invoice.amount.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="text-right py-4 px-2">
                  <span className="text-base font-normal text-neutral-1100">
                    $ {invoice.paid.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="text-right py-4 px-2">
                  <span className="text-base font-normal text-neutral-1100">
                    $ {invoice.balance.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell className="w-12 py-4">
                  <div className="opacity-0 pl-6 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full cursor-pointer bg-purple-800"
                        >
                          <EllipsisVertical className="w-4 h-4 text-white" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-white border-4 w-50 font-semibold text-sm text-neutral-1100 border-neutral-250 "
                      >
                        <DropdownMenuItem className="flex items-center hover:bg-neutral-250 cursor-pointer gap-2">
                          <DropdownEditIcon/>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="border-b pb-2 hover:bg-neutral-250 cursor-pointer rounded-none flex items-center gap-2 border-neutral-250">
                          <DropdownRecordPaymentIcon />
                          Record Payment
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center hover:bg-neutral-250 cursor-pointer gap-2">
                          <DropdownFolderDownloadIcon />
                          Download as PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center hover:bg-neutral-250 cursor-pointer gap-2">
                          <DropdownPrintIcon />
                          Print
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center hover:bg-neutral-250 cursor-pointer gap-2">
                          <DropdownMailIcon />
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="border-b pb-2  text-neutral-500 cursor-pointer justify-between rounded-none flex items-center  border-neutral-250">
                          <span className="flex items-center gap-2">
                            <DropdownUnlinkIcon />
                            Share Link
                          </span>
                          <SideBarLockIcon />
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center hover:bg-red-100 cursor-pointer gap-2 text-red-700 pt-2">
                          <DropdownTrashIcon />
                          Delete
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
              <span className="font-semibold ml-1 text-neutral-1100">
                {startIndex + 1}
              </span>
              from
              <span className="font-semibold ml-1 text-neutral-1100">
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
  );
};

export default InvoicesTable;
