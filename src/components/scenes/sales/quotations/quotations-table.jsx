"use client";
import React, { useEffect, useRef, useState } from "react";
import { quotationsData } from "@/data/quotation-table-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

import { cn } from "@/lib/utils";
import {
  ArrowRightSmallIcon,
  ArrowSwapIcon,
  CreateNewPlusIcon,
  CrossIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  FilterIcon,
  MailIcon,
  MarkAcceptedIcon,
  MarkDeclinedIcon,
  PrintIcon,
  SearchIcon,
} from "@/components/shared/svg";
import TablePagination from "@/components/shared/tablePagination";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowRight,
  Download,
  Mail,
  MessageCircle,
  Plus,
  TagIcon,
  X,
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

import QuotationsTableCard from "./quotations-table-card";
import QuotaionsFilter from "./quotations-filter";
import ModalBase from "@/components/shared/modalBase";
import QuotationDetailsModal from "./quotation-details-modal";
import StatusBadge from "@/components/shared/statusBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const QuotationsTable = () => {
  const [selected, setSelected] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  const [activeStatus, setActiveStatus] = useState("active");
  const [inactiveStatus, setInactiveStatus] = useState("inactive");
  const [blockedStatus, setBlockedStatus] = useState("blocked");

  const handleRowClick = (quotation) => {
    setSelectedQuotation(quotation);
    setIsDetailsModalOpen(true);
  };
  const tabs = [
    { label: "All Invoices", count: 21 },
    { label: "Pending", count: 3 },
    { label: "Accepted", count: 5 },

    { label: "Expired", count: 1 },
    { label: "Declined", count: 0 },
    { label: "Invoiced", count: 3 },
    { label: "Add View" },
  ];
  const [itemsPerPage, setItemsPerPage] = useState(25);

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedTab, setSelectedTab] = useState("All Invoices");

  const filteredQuotations = quotationsData.filter((quotation) => {
    if (selectedTab === "All Invoices" || selectedTab === "Add View")
      return true;

    const statuses = Array.isArray(quotation.status) ? quotation.status : [];
    return statuses.some((s) => s.label === selectedTab);
  });

  const toggleAll = (checked) => {
    if (checked) {
      setSelected(quotationsData.map((q) => q.id));
    } else {
      setSelected([]);
    }
  };

  const toggleOne = (id, checked) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  };
  const totalItems = filteredQuotations.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedQuotations = filteredQuotations.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && selected.length > 0) {
        setSelected([]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected.length]);
  return (
    <div className="">
      <div className="bg-white">
        <div className="scrollbar-hide -mt-6 flex w-full items-center gap-0 overflow-x-auto bg-white px-4">
          {tabs.map((tab, index) => (
            <Button
              key={`${tab.label}-${index}`}
              onClick={() => {
                setSelectedTab(tab.label);
                setCurrentPage(1);
              }}
              className={cn(
                "relative flex h-8 items-center gap-2 rounded-none border-b-2 px-4 text-sm font-semibold transition-colors",
                selectedTab === tab.label
                  ? "text-neutral-1100 border-purple-700"
                  : "border-transparent text-neutral-700",
              )}
            >
              {tab.label === "Add View" ? (
                <>
                  <Plus className="h-4 w-4" />
                  {tab.label}
                </>
              ) : (
                <>
                  {tab.label}
                  {tab.count !== undefined && (
                    <span
                      className={cn(
                        "rounded bg-[rgba(9,30,66,0.06)] px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase",
                        selectedTab === tab.label
                          ? "text-neutral-1100"
                          : "text-neutral-700",
                      )}
                    >
                      {tab.count}
                    </span>
                  )}
                </>
              )}
            </Button>
          ))}
        </div>
      </div>
      <div className="border-neutral-1100/6 border-t py-4">
        <QuotationsTableCard />
        <div className="px-4">
          <div className="hidden overflow-hidden md:block">
            <div className="mb-2">
              {selected.length === 0 ? (
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="border-neutral-1100/6 hidden h-8 w-full items-center gap-2 rounded border bg-white px-2 md:w-50 2xl:flex">
                      <Input
                        type="text"
                        placeholder="Search"
                        className="placeholder:font-archivo h-8 flex-1 rounded-none border-0 text-sm shadow-none placeholder:text-neutral-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                      <div className="-mr-1.5 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                        <SearchIcon className="text-neutral-1100 h-4 w-4" />
                      </div>
                    </div>
                    <div className="bg-neutral-1100/6 h-6 w-px"></div>
                    <div className="flex items-center gap-2 border-t border-neutral-100 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="bg-neutral-1100/3 text-neutral-1100 h-8 w-24 rounded-sm border-none px-3 text-sm font-semibold shadow-none"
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
                          className="pop-shadow-sm min-w-124.5 border-none bg-transparent px-0 py-0"
                        >
                          <QuotaionsFilter />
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
                  <div className="flex items-center gap-0">
                    <Link href="/sales/quotations/new-quotations">
                      <Button className="flex h-8 items-center gap-2 bg-purple-800 px-4 text-sm font-semibold text-white hover:bg-purple-800/90">
                        <CreateNewPlusIcon className="text-white" />
                        <span className="relative">
                          Add New
                          <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                        </span>
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex w-full items-center justify-between gap-2 pb-2">
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={() => setIsStatusModalOpen(true)}
                      className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300 hover:bg-neutral-200/6"
                    >
                      <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                        Change Status
                      </span>
                    </Button>

                    {/* Modal */}
                    {isStatusModalOpen && (
                      <div className="bg-neutral-1100/48 fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="border-neutral-1100/6 w-208 rounded-lg border-4 bg-white">
                          {/* Header */}
                          <div className="flex items-center justify-between p-8 pb-6">
                            <h1 className="text-neutral-1100 text-2xl font-semibold">
                              Change Customer's Status in Bulk
                            </h1>

                            <Button
                              onClick={() => setIsStatusModalOpen(false)}
                              className="h-6 w-6 rounded-sm border border-red-400 text-red-500 transition-colors hover:bg-red-50"
                            >
                              <CrossIcon className="size-5" />
                            </Button>
                          </div>

                          {/* Status Rows */}
                          <div className="space-y-2 px-8 pb-8">
                            {/* Active */}
                            <div className="rounded-sm bg-neutral-100 px-4 py-2">
                              <div className="flex items-center gap-6">
                                <div className="w-19">
                                  <div className="flex h-5.5 w-fit items-center gap-1 rounded-md bg-green-100 px-2 text-green-800">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-600" />
                                    <span className="text-sm">Active</span>
                                  </div>
                                </div>

                                <ArrowRightSmallIcon className="size-5 text-neutral-500" />

                                <Select
                                  value={activeStatus}
                                  onValueChange={setActiveStatus}
                                >
                                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 h-8! w-50 bg-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="text-neutral-1100 border-neutral-1100/6 pop-shadow-sm border-4 bg-white">
                                    <SelectItem value="deactived">
                                      Deactivate
                                    </SelectItem>
                                    <SelectItem value="block">Block</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            {/* Inactive */}
                            <div className="rounded-sm bg-neutral-100 px-4 py-2">
                              <div className="flex items-center gap-6">
                                <div className="bg-neutral-1100/6 flex h-5.5 w-fit items-center gap-1 rounded-md px-2 text-neutral-700">
                                  <div className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                                  <span className="text-sm">Inactive</span>
                                </div>

                                <ArrowRightSmallIcon className="size-5 text-neutral-500" />

                                <Select
                                  value={inactiveStatus}
                                  onValueChange={setInactiveStatus}
                                >
                                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 h-8! w-50 bg-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="text-neutral-1100 border-neutral-1100/6 pop-shadow-sm border-4 bg-white">
                                    <SelectItem value="actived">
                                      Activate
                                    </SelectItem>
                                    <SelectItem value="block">Block</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            {/* Blocked */}
                            <div className="rounded-sm bg-neutral-100 px-4 py-2">
                              <div className="flex items-center gap-6">
                                <div className="flex h-5.5 w-fit items-center gap-1 rounded-md bg-red-100 px-2 text-red-800">
                                  <div className="h-1.5 w-1.5 rounded-full bg-red-600" />
                                  <span className="text-sm">Blocked</span>
                                </div>

                                <ArrowRightSmallIcon className="size-5 text-neutral-500" />

                                <Select
                                  value={blockedStatus}
                                  onValueChange={setBlockedStatus}
                                >
                                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 h-8! w-50 bg-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="text-neutral-1100 border-none bg-white">
                                    <SelectItem value="actived">
                                      Activate
                                    </SelectItem>
                                    <SelectItem value="deactived">
                                      Deactivate
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>

                          <div className="border-neutral-1100/6 bg-neutral-1100/6 flex items-center justify-end gap-4 border-t px-8 py-4">
                            <Button
                              variant="ghost"
                              onClick={() => setIsStatusModalOpen(false)}
                              className="text-neutral-1100 hover:bg-neutral-1100/6 bg-neutral-1100/3 w-24 px-3 py-2 text-sm font-semibold"
                            >
                              <span className="relative">
                                Cancel
                                <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
                              </span>
                            </Button>

                            <Button
                              onClick={() => setIsStatusModalOpen(false)}
                              className="h-8 rounded-sm bg-purple-800 px-6 text-white hover:bg-purple-400"
                            >
                              <span className="relative">
                                Update
                                <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                              </span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border-neutral-1100/14 *:hover:bg-neutral-1100/6 *:border-neutral-1100/14 flex h-8 overflow-hidden rounded-sm border *:*:h-auto *:h-full *:*:w-4 *:w-8 *:rounded-none *:text-purple-950 **:duration-300 *:not-last:border-r *:hover:text-purple-700">
                      <Button onClick={() => setIsModalOpen(true)}>
                        <TagIcon />
                      </Button>
                      <Button>
                        <Download />
                      </Button>
                      <Button>
                        <MessageCircle />
                      </Button>
                      <Button>
                        <Mail />
                      </Button>
                    </div>
                    <span className="bg-neutral-1100/6 h-6 w-px" />
                    <div className="font-archivo text-neutral-1100 flex items-center gap-1 tracking-[0.02em]">
                      <div className="flex h-6 items-center justify-center rounded-full bg-purple-200 px-1.5 text-xs">
                        {selected.length}
                      </div>
                      <span className="text-sm leading-none">Selected</span>
                    </div>
                  </div>
                  <Button
                    className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
                    onClick={() => setSelected([])}
                  >
                    <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                      Esc
                    </span>
                    <X />
                  </Button>
                </div>
              )}
            </div>

            <Table ref={tableRef} className="font-archivo overflow-hidden">
              <TableHeader className="flex flex-col">
                <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
                  {/* Select all */}
                  <TableHead className="w-12 px-2 py-1 align-middle">
                    <Checkbox
                      checked={selected.length === quotationsData.length}
                      onCheckedChange={toggleAll}
                      className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                    />
                  </TableHead>

                  {[
                    { label: "ID #", min: "min-w-32" },
                    { label: "Customer", min: "min-w-60" },
                    { label: "Date", min: "min-w-60" },
                    { label: "Valid Until", min: "min-w-60" },
                    { label: "Amount", min: "min-w-50", right: true },
                    { label: "Status", min: "min-w-50" },
                    { label: "Invoice", min: "min-w-32" },
                  ].map((col) => (
                    <TableHead
                      key={col.label}
                      className={`${col.min} group px-2 py-1 align-middle`}
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <div
                            className={`group/data flex items-center gap-1 rounded-md py-1 pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
                          >
                            <span
                              className={`text-xs font-semibold tracking-[0.24px] text-neutral-700 ${col.right ? "text-right" : "flex-1"}`}
                            >
                              {col.label}
                            </span>
                            <Button
                              variant="ghost"
                              className="mr-1 h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100 group-data-[state=open]:opacity-100 hover:bg-purple-200"
                            >
                              <ArrowSwapIcon className="text-neutral-1100 h-5 w-5" />
                            </Button>
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="pop-shadow-sm border-neutral-1100/6 text-neutral-1100 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                        >
                          {col.label === "Customer" ? (
                            <>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                A – Z
                              </DropdownMenuItem>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                Z – A
                              </DropdownMenuItem>
                            </>
                          ) : col.label === "Amount" ? (
                            <>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                High to Low
                              </DropdownMenuItem>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                Low to High
                              </DropdownMenuItem>
                            </>
                          ) : col.label === "Status" ? (
                            <>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                Priority Based
                              </DropdownMenuItem>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6 border-neutral-1100/6 border-b pb-2">
                                Alphabetical
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-700 hover:bg-red-100">
                                Remove Sorting
                              </DropdownMenuItem>
                            </>
                          ) : (
                            <>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                Newest First
                              </DropdownMenuItem>
                              <DropdownMenuItem className="hover:bg-neutral-1100/6">
                                Oldest First
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableHead>
                  ))}

                  <TableHead className="w-full min-w-12" />
                </TableRow>
              </TableHeader>

              <TableBody className="flex flex-col gap-0.5 pt-1">
                {quotationsData.map((quotation) => {
                  const isChecked = selected.includes(quotation.id);
                  return (
                    <TableRow
                      key={quotation.id}
                      onClick={() => handleRowClick(quotation)}
                      className={cn(
                        "group cursor-pointer rounded-md border-none transition-all duration-300",
                        isChecked
                          ? "bg-purple-100"
                          : "hover:bg-neutral-1100/6 bg-transparent",
                      )}
                    >
                      {/* Checkbox */}
                      <TableCell
                        className="w-12 px-2 py-4 align-middle"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            toggleOne(quotation.id, checked)
                          }
                          onClick={(e) => e.stopPropagation()}
                          className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                        />
                      </TableCell>

                      {/* ID */}
                      <TableCell className="min-w-32 px-2 py-4 align-middle">
                        <span className="text-sm font-semibold text-purple-700 uppercase">
                          {quotation.id}
                        </span>
                      </TableCell>

                      {/* Customer */}
                      <TableCell className="min-w-60 px-2 py-4 align-middle">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-purple-700">
                            {quotation.customer}
                          </span>
                          <span className="text-[10px] font-medium tracking-wide text-neutral-700 uppercase">
                            {quotation.platform}
                          </span>
                        </div>
                      </TableCell>

                      {/* Date */}
                      <TableCell className="min-w-60 px-2 py-4 align-middle">
                        <span className="text-neutral-1100 text-sm">
                          {quotation.date}
                        </span>
                      </TableCell>

                      {/* Valid Until */}
                      <TableCell className="min-w-60 px-2 py-4 align-middle">
                        <span className="text-neutral-1100 text-sm">
                          {quotation.validUntil}
                        </span>
                      </TableCell>

                      {/* Amount */}
                      <TableCell className="text-neutral-1100 min-w-50 py-4 pr-12 text-right align-middle text-base">
                        ${Number(quotation.amount).toLocaleString()}
                      </TableCell>

                      {/* Status */}
                      <TableCell className="min-w-50 px-2 py-4 align-middle">
                        <div className="flex items-center gap-2">
                          {(Array.isArray(quotation.statuses)
                            ? quotation.statuses
                            : []
                          ).map((s) => (
                            <StatusBadge
                              key={s}
                              status={s}
                              variant="quotation"
                            />
                          ))}
                        </div>
                      </TableCell>

                      {/* Invoice */}
                      <TableCell className="max-w-[12ch] min-w-32 truncate px-2 py-4 align-middle text-sm font-semibold text-purple-700">
                        {quotation.invoice}
                      </TableCell>

                      {/* Actions */}
                      <TableCell
                        className="w-full min-w-12 px-2 py-4 align-middle"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <div className="flex w-full justify-end opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-full bg-purple-800"
                              >
                                <EllipsisVertical className="h-4 w-4 text-white" />
                              </Button>
                            </div>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="pop-shadow-sm border-neutral-1100/6 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                          >
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                              <DropdownEditIcon className="text-neutral-500" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                              <MarkAcceptedIcon className="text-neutral-500" />
                              Mark as Accepted
                            </DropdownMenuItem>
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                              <MarkDeclinedIcon className="text-neutral-500" />
                              Mark as Declined
                            </DropdownMenuItem>
                            <div className="bg-neutral-1100/6 my-1 h-px" />
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                              <MailIcon className="text-neutral-500!" /> Send
                              Email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer justify-between">
                              <span className="flex items-center gap-2">
                                <MailIcon className="text-neutral-500" /> Send
                                SMS
                              </span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                              <PrintIcon className="text-neutral-500" />
                              Print
                            </DropdownMenuItem>
                            <div className="bg-neutral-1100/6 my-1 h-px" />
                            <DropdownMenuItem className="flex cursor-pointer gap-2 pt-2 text-red-700 hover:bg-red-100">
                              <DropdownTrashIcon className="text-red-500" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
        <TablePagination
          totalItems={totalItems}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
          tableRef={tableRef}
        />
      </div>

      <ModalBase
        isModalOpen={isDetailsModalOpen}
        setIsModalOpen={setIsDetailsModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-210"
      >
        {({ close }) => (
          <QuotationDetailsModal
            quotation={selectedQuotation}
            isOpen={isDetailsModalOpen}
            onClose={close}
          />
        )}
      </ModalBase>
    </div>
  );
};

export default QuotationsTable;
