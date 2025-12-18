"use client";
import { useEffect, useState } from "react";
import { ordersData } from "@/data/orders-table-data";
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
  ArrowSwapIcon,
  CodIcon,
  CreateNewPlusIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  FilterIcon,
  LeftIcon,
  MailIcon,
  MarkAcceptedIcon,
  MarkDeclinedIcon,
  PrintIcon,
  RightIcon,
  SearchIcon,
  SidebarChevronDown,
} from "@/components/shared/svg";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Mail, MessageCircle, Plus, TagIcon, X } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

import OrdersTableCard from "./orders-table-card";
import OrdersFilter from "./orders-filter";
import OrderDetailsModal from "./order-details-modal";
import ModalBase from "@/components/shared/modalBase";

const OrdersTable = () => {
  const [selected, setSelected] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrdersDetailsOpen, setIsOrdersDetailsOpen] = useState(false);
  const [selectedOrders, setSelectedorders] = useState(null);
  const tabs = [
    { label: "All Orders", count: 21 },
    { label: "Pending", count: 3 },
    { label: "Processing", count: 5 },
    { label: "Completed", count: 10 },
    { label: "Cancelled", count: 2 },
    { label: "Refunded", count: 1 },
    { label: "Add View" },
  ];

  const statusBadge = (status) => {
    if (status === "Draft") return "bg-neutral-1100/3 text-neutral-700";
    if (status === "Pending") return "bg-yellow-300 text-neutral-1100";
    if (status === "Confirmed") return "bg-teal-100 text-teal-800";
    if (status === "Partially Paid") return "bg-yellow-100 text-yellow-800";
    if (status === "Shipping") return "bg-blue-100 text-blue-800";
    if (status === "Delivered") return "bg-green-100 text-green-800";
    if (status === "Cancelled") return "bg-orange-100 text-orange-800";
    if (status === "Returned") return "bg-red-100 text-red-800";
    if (status === "Paid") return "bg-green-100 text-green-800";
    return "bg-neutral-1100/3 text-neutral-700";
  };

  const statusDot = (status) => {
    if (status === "Draft") return "bg-neutral-500";
    if (status === "Pending") return "bg-neutral-1100";
    if (status === "Confirmed") return "bg-teal-600";
    if (status === "Partially Paid") return "bg-yellow-400";
    if (status === "Shipping") return "bg-blue-600";
    if (status === "Delivered") return "bg-green-600";
    if (status === "Cancelled") return "bg-orange-600";
    if (status === "Returned") return "bg-red-600";
    if (status === "Paid") return "bg-green-600";
    return "bg-neutral-700";
  };
  const [itemsPerPage, setItemsPerPage] = useState(25);

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedTab, setSelectedTab] = useState("All Orders");

  const filteredOrders = ordersData.filter((order) => {
    if (selectedTab === "All Orders" || selectedTab === "Add View") return true;

    const statuses = Array.isArray(order.status) ? order.status : [];
    return statuses.some((s) => s.label === selectedTab);
  });

  const toggleAll = (checked) => {
    if (checked) {
      setSelected(ordersData.map((q) => q.id));
    } else {
      setSelected([]);
    }
  };
  const handleRowClick = (order) => {
    setSelectedorders(order);
    setIsOrdersDetailsOpen(true);
  };

  const toggleOne = (id, checked) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  };
  const totalItems = filteredOrders.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, endIndex);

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
        <OrdersTableCard />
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
                          <OrdersFilter />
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
                    <Link href="/sales/orders/new-orders">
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
                    <Button className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300 hover:bg-neutral-200/6">
                      <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                        Change Status
                      </span>
                    </Button>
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

            <Table className="font-archivo overflow-hidden">
              <TableHeader className="flex flex-col">
                <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
                  {/* Select all */}
                  <TableHead className="w-12 px-2 py-1 align-middle">
                    <Checkbox
                      checked={selected.length === ordersData.length}
                      onCheckedChange={toggleAll}
                      className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                    />
                  </TableHead>

                  {[
                    { label: "ID #", min: "min-w-32" },
                    { label: "Customer", min: "min-w-50" },
                    { label: "Channel", min: "min-w-36.5" },

                    { label: "Order Date", min: "min-w-36.5" },
                    { label: "Status", min: "min-w-60" },
                    { label: "Amount", min: "min-w-36.5", right: true },
                    { label: "Paid", min: "min-w-36.5", right: true },
                    { label: "Due", min: "min-w-36.5", right: true },
                    { label: "Courier", min: "min-w-50" },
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
                          ) : col.label === "Amount" ||
                            col.label === "Paid" ||
                            col.label === "Due" ? (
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
                {ordersData.map((order) => {
                  const isChecked = selected.includes(order.id);
                  return (
                    <TableRow
                      key={order.id}
                      onClick={() => handleRowClick(order)}
                      className={cn(
                        "group cursor-pointer rounded-md border-none transition-all duration-300",
                        isChecked
                          ? "bg-purple-100"
                          : "hover:bg-neutral-1100/6 bg-transparent",
                      )}
                    >
                      {/* Checkbox */}
                      <TableCell className="w-12 px-2 py-4 align-middle">
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            toggleOne(order.id, checked)
                          }
                          onClick={(e) => e.stopPropagation()}
                          className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                        />
                      </TableCell>

                      {/* ID */}
                      <TableCell className="min-w-32 px-2 py-4 align-middle">
                        <span className="block max-w-[12ch] truncate text-sm font-semibold text-purple-700 uppercase">
                          {order.id}
                        </span>
                      </TableCell>

                      {/* Customer */}
                      <TableCell className="min-w-50 px-2 py-4 align-middle">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-purple-700">
                            {order.customer}
                          </span>
                          <span className="text-xs font-medium tracking-wide text-neutral-700 uppercase">
                            {order.phone}
                          </span>
                        </div>
                      </TableCell>

                      {/* Channel */}
                      <TableCell className="min-w-36.5 px-2 py-4 align-middle">
                        <span className="text-neutral-1100 text-sm">
                          {order.platform}
                        </span>
                      </TableCell>
                      {/* Date */}
                      <TableCell className="min-w-36.5 px-2 py-4 align-middle">
                        <span className="text-neutral-1100 text-sm">
                          {order.date}
                        </span>
                      </TableCell>
                      {/* Status */}
                      <TableCell className="min-w-60 px-2 py-4 align-middle">
                        <div className="flex items-center gap-2">
                          {(Array.isArray(order.statuses)
                            ? order.statuses
                            : []
                          ).map((s) => (
                            <Badge
                              key={s}
                              className={cn(
                                "flex items-center gap-1 rounded-sm border-0 px-2 py-1 text-sm shadow-none",
                                statusBadge(s),
                              )}
                            >
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 rounded-sm",
                                  statusDot(s),
                                )}
                              />
                              {s}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>

                      {/* Amount */}
                      <TableCell className="text-neutral-1100 min-w-36.5 py-4 pr-12 text-right align-middle text-base">
                        ${Number(order.amount).toLocaleString()}
                      </TableCell>

                      {/* Paid */}
                      <TableCell className="text-neutral-1100 min-w-36.5 py-4 pr-12 text-right align-middle text-base">
                        {order.paid}
                      </TableCell>
                      {/* Due */}
                      <TableCell className="text-neutral-1100 min-w-36.5 py-4 pr-12 text-right align-middle text-base">
                        {order.due}
                      </TableCell>
                      {/* Courier */}
                      <TableCell className="min-w-40 px-2 py-4 align-middle text-sm font-semibold text-purple-700">
                        <div className="flex items-center justify-between">
                          <span> {order.shipping}</span>
                          <span className="bg-neutral-1100/3 flex items-center gap-1 rounded-sm px-1 py-1 text-[10px] font-normal text-neutral-700">
                            <CodIcon className="h-3 w-3 text-neutral-700" />
                            {order.paymentMethod}
                          </span>
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="w-full min-w-12 px-2 py-4 align-middle">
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
                <div className="bg-neutral-1100/3 p-1">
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
                className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
              >
                <DoubleLeftIcon className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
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
                      <span className="text-neutral-1100 text-sm font-semibold">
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
                        : "text-neutral-1100 hover:bg-neutral-1100/3 bg-transparent",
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
                className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
              >
                <RightIcon className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
              >
                <DoubleRightIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <ModalBase
        isModalOpen={isOrdersDetailsOpen}
        setIsModalOpen={setIsOrdersDetailsOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-235"
      >
        {({ close }) => (
          <OrderDetailsModal order={selectedOrders} onClose={close} />
        )}
      </ModalBase>
    </div>
  );
};

export default OrdersTable;
