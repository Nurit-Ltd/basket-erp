"use client";

import ModalBase from "@/components/shared/modalBase";
import {
  ArrowSwapIcon,
  DoubleLeftIcon,
  DoubleRightIcon,
  DropdownEditIcon,
  DropdownMailIcon,
  LeftIcon,
  RightIcon,
  SidebarChevronDown,
} from "@/components/shared/svg";
import { BlockIcon, PowerIcon, TrashFillIcon } from "@/components/shared/svgs";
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
import { customersData } from "@/data/customers.data";
import { cn } from "@/lib/utils";
import {
  Download,
  EllipsisVertical,
  Funnel,
  Mail,
  MessageCircle,
  Plus,
  Search,
  TagIcon,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AddTagsModal from "./addTagsModal";

const CustomersTableSection = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortConfig, setSortConfig] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleSelection = (id) => {
    setSelectedCustomers((prev) =>
      prev.includes(id)
        ? prev.filter((customerId) => customerId !== id)
        : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    if (!searchQuery) return customersData;
    const normalizedQuery = searchQuery.toLowerCase();
    return customersData.filter(
      (customer) =>
        customer.Id.toLowerCase().includes(normalizedQuery) ||
        customer.name.toLowerCase().includes(normalizedQuery) ||
        customer.email.toLowerCase().includes(normalizedQuery) ||
        customer.phone.toLowerCase().includes(normalizedQuery),
    );
  }, [searchQuery]);

  const parseMoney = (value) => {
    if (!value) return 0;
    const numericValue = parseFloat(String(value).replace(/[^0-9.-]/g, ""));
    return Number.isNaN(numericValue) ? 0 : numericValue;
  };

  const compareStrings = (firstString, secondString) =>
    firstString.localeCompare(secondString, undefined, { sensitivity: "base" });

  const statusWeightActiveFirst = (status) => {
    const priorityMap = { Active: 0, Inactive: 1, Overdue: 2, Blocked: 3 };
    return priorityMap[status] ?? 99;
  };

  const statusWeightInactiveFirst = (status) => {
    const priorityMap = { Inactive: 0, Active: 1, Overdue: 2, Blocked: 3 };
    return priorityMap[status] ?? 99;
  };

  const sorted = useMemo(() => {
    const customersToSort = [...filtered];
    if (!sortConfig) return customersToSort;
    return customersToSort.sort((leftCustomer, rightCustomer) => {
      switch (sortConfig.key) {
        case "idDate": {
          const leftCreatedDate = new Date(leftCustomer.createdDate);
          const rightCreatedDate = new Date(rightCustomer.createdDate);
          return sortConfig.direction === "desc"
            ? rightCreatedDate - leftCreatedDate
            : leftCreatedDate - rightCreatedDate;
        }
        case "name": {
          const stringCompareResult = compareStrings(
            leftCustomer.name,
            rightCustomer.name,
          );
          return sortConfig.direction === "asc"
            ? stringCompareResult
            : -stringCompareResult;
        }
        case "statusActive": {
          const leftStatusWeight = statusWeightActiveFirst(leftCustomer.status);
          const rightStatusWeight = statusWeightActiveFirst(
            rightCustomer.status,
          );
          if (leftStatusWeight !== rightStatusWeight)
            return leftStatusWeight - rightStatusWeight;
          return compareStrings(leftCustomer.name, rightCustomer.name);
        }
        case "statusInactive": {
          const leftStatusWeight = statusWeightInactiveFirst(
            leftCustomer.status,
          );
          const rightStatusWeight = statusWeightInactiveFirst(
            rightCustomer.status,
          );
          if (leftStatusWeight !== rightStatusWeight)
            return leftStatusWeight - rightStatusWeight;
          return compareStrings(leftCustomer.name, rightCustomer.name);
        }
        case "source": {
          const stringCompareResult = compareStrings(
            leftCustomer.source,
            rightCustomer.source,
          );
          return sortConfig.direction === "asc"
            ? stringCompareResult
            : -stringCompareResult;
        }
        case "receivables": {
          const leftReceivablesAmount = parseMoney(
            leftCustomer.totalReceivablesAmount,
          );
          const rightReceivablesAmount = parseMoney(
            rightCustomer.totalReceivablesAmount,
          );
          return sortConfig.direction === "desc"
            ? rightReceivablesAmount - leftReceivablesAmount
            : leftReceivablesAmount - rightReceivablesAmount;
        }
        default:
          return 0;
      }
    });
  }, [filtered, sortConfig]);

  const totalItems = sorted.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCustomers = sorted.slice(startIndex, endIndex);
  const displayedStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayedEnd =
    totalItems === 0
      ? 0
      : Math.min(totalItems, startIndex + paginatedCustomers.length);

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

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((customer) => selectedCustomers.includes(customer.Id)),
    [filtered, selectedCustomers],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filtered.map((customer) => customer.Id));
    }
  };

  const truncateId = (id) => (id?.length > 12 ? id.slice(0, 12) + "..." : id);

  const statusBadge = (status) => {
    if (status === "Active") return "bg-green-100 text-green-800";
    if (status === "Inactive") return "bg-neutral-200/6 text-neutral-700";
    if (status === "Overdue") return "bg-yellow-100 text-yellow-800";
    if (status === "Blocked") return "bg-red-100 text-red-800";
    return "bg-neutral-1100/3 text-neutral-900";
  };

  const statusDot = (status) => {
    if (status === "Active") return "bg-green-600";
    if (status === "Inactive") return "bg-neutral-500";
    if (status === "Overdue") return "bg-yellow-400";
    if (status === "Blocked") return "bg-red-600";
    return "bg-neutral-700";
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && selectedCustomers.length > 0) {
        setSelectedCustomers([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCustomers.length]);

  return (
    <>
      <div className="px-5 pb-16">
        {/* Action bar */}

        <div>
          {selectedCustomers.length === 0 ? (
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <form className="relative" onSubmit={(e) => e.preventDefault()}>
                  <Input
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="font-archivo text-neutral-1100 h-8 w-full max-w-[200px] rounded-sm border border-neutral-200/6 bg-white pr-9 text-sm tracking-[0.02em] placeholder:text-neutral-500 focus:ring-1 focus:ring-purple-900"
                  />
                  <Button className="absolute top-1 right-1 bottom-1 h-6 w-6 rounded-xs bg-neutral-100 px-0 py-0">
                    <Search size={16} />
                  </Button>
                </form>
                <span className="bg-neutral-1100/6 h-6 w-px" />
                <Button className="font-archivo hover:bg-neutral-1100/14 bg-neutral-1100/3 h-8 gap-1 rounded-sm px-5 py-2 font-semibold duration-300">
                  <Funnel size={16} />{" "}
                  <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                    Filter
                  </span>
                </Button>
              </div>
              <Button className="font-archivo h-8 rounded-sm bg-purple-800 px-3 py-2 text-sm tracking-[0.02em] text-white duration-300 hover:bg-purple-900">
                <span className="flex items-center gap-1">
                  <Plus size={16} />
                  <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
                    Add New
                  </span>
                </span>
              </Button>
            </div>
          ) : (
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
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
                </div>
                <span className="bg-neutral-1100/6 h-6 w-px" />
                <Button className="h-8 rounded-none bg-transparent !px-0 pl-0 text-red-700 hover:bg-transparent">
                  <Trash2 />{" "}
                  <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                    Delete
                  </span>
                </Button>
                <span className="bg-neutral-1100/6 h-6 w-px" />
                <div className="font-archivo text-neutral-1100 flex items-center gap-1 tracking-[0.02em]">
                  <div className="flex h-6 items-center justify-center rounded-full bg-purple-200 px-1.5 text-xs">
                    {selectedCustomers.length}
                  </div>{" "}
                  <span className="text-sm leading-none">Selected</span>
                </div>
              </div>
              <Button
                className="h-8 rounded-none bg-transparent !px-0 pl-0 text-red-700 hover:bg-transparent"
                onClick={() => setSelectedCustomers([])}
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                  Esc
                </span>
                <X />
              </Button>
            </div>
          )}
        </div>

        {/* Customers Table */}

        <div className="mt-4 overflow-hidden">
          <Table className="font-archivo">
            <TableHeader className="flex flex-col">
              <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
                <TableHead className="w-12 px-2 py-1">
                  <Checkbox
                    checked={allSelected}
                    onChange={toggleAll}
                    className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                  />
                </TableHead>
                {[
                  {
                    label: "ID #",
                    min: "min-w-32",
                    type: "newestOldest",
                    sortable: true,
                  },
                  {
                    label: "Customer",
                    min: "min-w-60",
                    type: "alpha",
                    sortable: true,
                  },
                  {
                    label: "Mobile",
                    min: "min-w-50",
                    type: null,
                    sortable: false,
                  },
                  {
                    label: "Email",
                    min: "min-w-60",
                    type: null,
                    sortable: false,
                  },
                  {
                    label: "Status",
                    min: "min-w-50",
                    type: "status",
                    sortable: true,
                  },
                  {
                    label: "Source",
                    min: "min-w-40",
                    type: "alpha",
                    sortable: true,
                  },
                  {
                    label: "Receivables",
                    min: "min-w-60",
                    right: true,
                    type: "highLow",
                    sortable: true,
                  },
                ].map((col) => {
                  if (!col.sortable) {
                    return (
                      <TableHead
                        key={col.label}
                        className={`${col.min} group px-2 py-1`}
                      >
                        <div
                          className={`group/data flex items-center gap-1 rounded py-1 pr-0 pl-2 ${col.right ? "justify-end" : ""}`}
                        >
                          <span
                            className={`text-xs font-semibold text-neutral-700 ${col.right ? "text-right" : "flex-1"}`}
                          >
                            {col.label}
                          </span>
                        </div>
                      </TableHead>
                    );
                  }

                  const items = [];
                  if (col.type === "newestOldest") {
                    items.push({
                      label: "Newest First",
                      onClick: () => {
                        setSortConfig({ key: "idDate", direction: "desc" });
                        setCurrentPage(1);
                      },
                    });
                    items.push({
                      label: "Oldest First",
                      onClick: () => {
                        setSortConfig({ key: "idDate", direction: "asc" });
                        setCurrentPage(1);
                      },
                    });
                  } else if (col.type === "status") {
                    items.push({
                      label: "Active First",
                      onClick: () => {
                        setSortConfig({ key: "statusActive" });
                        setCurrentPage(1);
                      },
                    });
                    items.push({
                      label: "Inactive First",
                      onClick: () => {
                        setSortConfig({ key: "statusInactive" });
                        setCurrentPage(1);
                      },
                    });
                  } else if (col.type === "highLow") {
                    items.push({
                      label: "High to Low",
                      onClick: () => {
                        setSortConfig({
                          key: "receivables",
                          direction: "desc",
                        });
                        setCurrentPage(1);
                      },
                    });
                    items.push({
                      label: "Low to High",
                      onClick: () => {
                        setSortConfig({ key: "receivables", direction: "asc" });
                        setCurrentPage(1);
                      },
                    });
                  } else if (col.type === "alpha") {
                    const key = col.label === "Customer" ? "name" : "source";
                    items.push({
                      label: "A to Z",
                      onClick: () => {
                        setSortConfig({ key, direction: "asc" });
                        setCurrentPage(1);
                      },
                    });
                    items.push({
                      label: "Z to A",
                      onClick: () => {
                        setSortConfig({ key, direction: "desc" });
                        setCurrentPage(1);
                      },
                    });
                  }

                  return (
                    <TableHead
                      key={col.label}
                      className={`${col.min} group px-2 py-1`}
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <div
                            className={`group/data flex items-center gap-1 rounded py-1 pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
                          >
                            <span
                              className={`text-xs font-semibold text-neutral-700 ${col.right ? "text-right" : "flex-1"}`}
                            >
                              {col.label}
                            </span>
                            <Button
                              variant="ghost"
                              className="mr-1 h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100 group-data-[state=open]:opacity-100 hover:bg-purple-200"
                            >
                              <ArrowSwapIcon />
                            </Button>
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="pop-shadow-sm border-neutral-1100/6 text-neutral-1100 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold **:cursor-pointer **:rounded-sm **:duration-300 **:hover:bg-purple-100"
                        >
                          {items.map((item) => (
                            <DropdownMenuItem
                              key={item.label}
                              onClick={item.onClick}
                            >
                              {item.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableHead>
                  );
                })}
                <TableHead className="w-full min-w-12" />
              </TableRow>
            </TableHeader>

            <TableBody className="flex flex-col gap-0.5 pt-1">
              {paginatedCustomers.map((customer) => (
                <TableRow
                  key={customer.Id}
                  className={`group cursor-pointer rounded-md border-none transition-all duration-300 ${selectedCustomers.includes(customer.Id) ? " bg-purple-100" : "hover:bg-neutral-1100/6 bg-transparent"}`}
                >
                  <TableCell className="w-12 px-2 py-4">
                    <Checkbox
                      checked={selectedCustomers.includes(customer.Id)}
                      onChange={() => toggleSelection(customer.Id)}
                      className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                    />
                  </TableCell>

                  <TableCell className="min-w-32 px-2 py-4">
                    <span className="text-sm font-semibold text-purple-700 uppercase">
                      {truncateId(customer.Id)}
                    </span>
                  </TableCell>

                  <TableCell className="min-w-60 px-2 py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-purple-700">
                        {customer.name}
                      </span>
                      <span className="text-[10px] font-medium text-neutral-700 uppercase">
                        {customer.type}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="min-w-50 px-2 py-4">
                    <span className="text-neutral-1100 text-sm">
                      {customer.phone}
                    </span>
                  </TableCell>

                  <TableCell className="min-w-60 px-2 py-4">
                    <span className="text-neutral-1100 text-sm">
                      {customer.email}
                    </span>
                  </TableCell>

                  <TableCell className="min-w-50 px-2 py-4">
                    <Badge
                      className={`flex w-fit items-center gap-1 rounded-sm border-0 px-2 py-1 text-sm shadow-none ${statusBadge(customer.status)}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-sm ${statusDot(customer.status)}`}
                      />
                      {customer.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="min-w-40 px-2 py-4">
                    <span className="text-neutral-1100 text-sm">
                      {customer.source}
                    </span>
                  </TableCell>

                  <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right text-base">
                    {customer.totalReceivablesAmount}
                  </TableCell>
                  <TableCell className="w-full min-w-12 px-2 py-4">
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
                        className="pop-shadow-sm border-neutral-1100/6 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm leading-none font-semibold"
                      >
                        <DropdownMenuItem className="group cursor-pointer hover:bg-purple-100">
                          <DropdownEditIcon /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group cursor-pointer hover:bg-purple-100">
                          <DropdownMailIcon /> Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group cursor-pointer hover:bg-purple-100">
                          <DropdownMailIcon /> Send SMS
                        </DropdownMenuItem>
                        <hr className="border-neutral-1100/6 my-2" />
                        <span className="text-[10px] font-medium text-neutral-700">
                          Create New
                        </span>
                        <DropdownMenuItem className="group mt-1.5 cursor-pointer hover:bg-purple-100">
                          <Plus /> Invoice
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group cursor-pointer hover:bg-purple-100">
                          <Plus /> Quotations
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group cursor-pointer hover:bg-purple-100">
                          <Plus /> Credit Note
                        </DropdownMenuItem>

                        <hr className="border-neutral-1100/6 my-2" />

                        <DropdownMenuItem
                          className={`group cursor-pointer ${customer.status === "Active" ? "text-red-700 hover:bg-red-100 " : "text-green-700 hover:bg-green-100"}`}
                        >
                          <PowerIcon
                            className={`h-auto !w-3 ${customer.status === "Active" ? "text-red-500" : "text-green-500"}`}
                          />{" "}
                          {customer.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className={`group cursor-pointer ${customer.status !== "Blocked" ? "text-red-700 hover:bg-red-100 " : "text-green-700 hover:bg-green-100"}`}
                        >
                          <BlockIcon
                            className={`h-auto !w-3 ${customer.status !== "Blocked" ? "text-red-500" : "text-green-500"}`}
                          />{" "}
                          {customer.status === "Blocked" ? "Unblock" : "Block"}{" "}
                          Customer
                        </DropdownMenuItem>

                        <DropdownMenuItem className="group cursor-pointer text-red-700 hover:bg-red-100">
                          <TrashFillIcon className="h-auto !w-3 text-red-500" />{" "}
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      <div className="sticky right-0 bottom-0 left-0 z-40 flex items-center justify-between gap-2 border-t border-[rgba(9,30,66,0.06)] bg-neutral-100 px-6 py-2 shadow-[0px_-24px_16px_0px_rgba(9,30,66,0.03),0px_-12px_8px_0px_rgba(9,30,66,0.03),0px_-6px_4px_0px_rgba(9,30,66,0.03)]">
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
          <span className="text-xs font-normal text-neutral-700">per page</span>
        </div>

        <div className="flex-1 text-center">
          <span className="text-xs font-normal text-neutral-700">
            Showing
            <span className="text-neutral-1100 px-1 font-bold">
              {displayedStart}
            </span>
            to
            <span className="text-neutral-1100 px-1 font-bold">
              {displayedEnd}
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
                  "h-8 min-w-8 rounded border px-3 text-sm font-semibold transition-all duration-300",
                  isActive
                    ? "text-neutral-1100 bg-neutral-1100/14 border-neutral-400/30"
                    : "text-neutral-1100 hover:bg-neutral-1100/6 border-transparent bg-transparent",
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
            className="hover:bg-neutral-1100/3 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
          >
            <RightIcon className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="hover:bg-neutral-1100/3 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
          >
            <DoubleRightIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <ModalBase
        from="top"
        alignX="right"
        alignY="top"
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      >
        <AddTagsModal />
      </ModalBase>
    </>
  );
};

export default CustomersTableSection;
