"use client";

import ModalBase from "@/components/shared/modalBase";
import {
  ArrowSwapIcon,
  DropdownEditIcon,
  DropdownMailIcon,
} from "@/components/shared/svg";
import { BlockIcon, PowerIcon, TrashFillIcon } from "@/components/shared/svgs";
import TablePagination from "@/components/shared/tablePagination";

import StatusBadge from "@/components/shared/statusBadge";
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
import { useEffect, useMemo, useRef, useState } from "react";
import CustomerDetailsModal from "./customer-details-modal";
import CustomersFilter from "./customersFilter";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import ChangeStatusModal from "@/components/shared/changeStatusModal";
import Link from "next/link";
import AddTagModal from "@/components/shared/add-tag-modal";

const CustomersTableSection = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortConfig, setSortConfig] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    types: [],
    statuses: [],
    dateRange: { from: undefined, to: undefined },
    createdBy: "",
    tags: [],
  });
  const tableRef = useRef(null);

  const handleRowClick = (customer) => {
    setSelectedCustomer(customer);
    setIsDetailsModalOpen(true);
  };

  const toggleSelection = (id) => {
    setSelectedCustomers((prev) =>
      prev.includes(id)
        ? prev.filter((customerId) => customerId !== id)
        : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    let result = customersData;

    // Search filter
    if (searchQuery) {
      const normalizedQuery = searchQuery.toLowerCase();
      result = result.filter(
        (customer) =>
          customer.Id.toLowerCase().includes(normalizedQuery) ||
          customer.name.toLowerCase().includes(normalizedQuery) ||
          customer.email.toLowerCase().includes(normalizedQuery) ||
          customer.phone.toLowerCase().includes(normalizedQuery),
      );
    }

    // Type filter
    if (filters.types.length > 0) {
      result = result.filter((customer) =>
        filters.types.includes(customer.type),
      );
    }

    // Status filter
    if (filters.statuses.length > 0) {
      result = result.filter((customer) => {
        const status = Array.isArray(customer.status)
          ? customer.status[0]
          : customer.status;
        return filters.statuses.includes(status);
      });
    }

    // Date range filter
    if (filters.dateRange?.from) {
      const fromDate = new Date(filters.dateRange.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((customer) => {
        const createdDate = new Date(customer.createdDate);
        return createdDate >= fromDate;
      });
    }
    if (filters.dateRange?.to) {
      const toDate = new Date(filters.dateRange.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((customer) => {
        const createdDate = new Date(customer.createdDate);
        return createdDate <= toDate;
      });
    }

    // Tags filter
    if (filters.tags.length > 0) {
      result = result.filter((customer) =>
        filters.tags.some((tag) => customer.tags?.includes(tag)),
      );
    }

    return result;
  }, [searchQuery, filters]);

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
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCustomers = sorted.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedCustomers([]);
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const allSelected = useMemo(
    () =>
      paginatedCustomers.length > 0 &&
      paginatedCustomers.every((customer) =>
        selectedCustomers.includes(customer.Id),
      ),
    [paginatedCustomers, selectedCustomers],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(paginatedCustomers.map((customer) => customer.Id));
    }
  };

  const truncateId = (id) => (id?.length > 12 ? id.slice(0, 12) + "..." : id);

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

                <DropdownMenu
                  open={isFilterOpen}
                  onOpenChange={setIsFilterOpen}
                >
                  <DropdownMenuTrigger asChild>
                    <Button className="font-archivo hover:bg-neutral-1100/14 bg-neutral-1100/3 h-8 gap-1 rounded-sm px-5 py-2 font-semibold duration-300">
                      <Funnel size={16} />{" "}
                      <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                        Filter
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="border-neutral-1100/6 pop-shadow-sm scrollbar-hide h-auto w-full max-w-108 rounded-lg border-4 bg-transparent p-0 outline-none"
                  >
                    <CustomersFilter
                      onClose={() => setIsFilterOpen(false)}
                      filters={filters}
                      onFiltersChange={setFilters}
                      customers={customersData}
                    />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Link
                href={"/sales/customers/new-customer"}
                className="font-archivo h-8 rounded-sm bg-purple-800 px-3 py-2 text-sm tracking-[0.02em] text-white duration-300 hover:bg-purple-900"
              >
                <span className="flex items-center gap-1">
                  <Plus size={16} />
                  <span className="relative leading-none after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
                    Add New
                  </span>
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsStatusModalOpen(true)}
                    className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300 hover:bg-neutral-200/6"
                  >
                    <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                      Change Status
                    </span>
                  </Button>
                  <div className="border-neutral-1100/14 *:hover:bg-neutral-1100/6 *:border-neutral-1100/14 flex h-8 overflow-hidden rounded-sm border *:*:h-auto *:h-full *:*:w-4 *:w-8 *:rounded-none *:text-purple-950 **:duration-300 *:not-last:border-r *:hover:text-purple-700">
                    <Button onClick={() => setIsTagModalOpen(true)}>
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
                <Button className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent">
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
                className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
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

        <div ref={tableRef} className="mt-4 overflow-hidden">
          <Table className="font-archivo">
            <TableHeader className="flex flex-col">
              <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
                <TableHead className="w-12 px-2 py-1">
                  <CheckboxWithLabel
                    checked={allSelected}
                    onCheckedChange={toggleAll}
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
                        <DropdownMenuContent align="end" variant="purple">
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
                  onClick={() => handleRowClick(customer)}
                  className={`group cursor-pointer rounded-md border-none transition-all duration-300 ${selectedCustomers.includes(customer.Id) ? " bg-purple-100" : "hover:bg-neutral-1100/6 bg-transparent"}`}
                >
                  <TableCell
                    className="w-12 px-2 py-4"
                    onClick={(e) => e.stopPropagation()}
                  >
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
                    <StatusBadge status={customer.status} />
                  </TableCell>

                  <TableCell className="min-w-40 px-2 py-4">
                    <span className="text-neutral-1100 text-sm">
                      {customer.source}
                    </span>
                  </TableCell>

                  <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right text-base">
                    {customer.totalReceivablesAmount}
                  </TableCell>
                  <TableCell
                    className="w-full min-w-12 px-2 py-4"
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
                            className={`h-auto w-3! ${customer.status === "Active" ? "text-red-500" : "text-green-500"}`}
                          />{" "}
                          {customer.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className={`group cursor-pointer ${customer.status !== "Blocked" ? "text-red-700 hover:bg-red-100 " : "text-green-700 hover:bg-green-100"}`}
                        >
                          <BlockIcon
                            className={`h-auto w-3! ${customer.status !== "Blocked" ? "text-red-500" : "text-green-500"}`}
                          />{" "}
                          {customer.status === "Blocked" ? "Unblock" : "Block"}{" "}
                          Customer
                        </DropdownMenuItem>

                        <DropdownMenuItem className="group cursor-pointer text-red-700 hover:bg-red-100">
                          <TrashFillIcon className="h-auto w-3! text-red-500" />{" "}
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
      <TablePagination
        totalItems={totalItems}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
        tableRef={tableRef}
      />

      <ModalBase
        isModalOpen={isDetailsModalOpen}
        setIsModalOpen={setIsDetailsModalOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-210"
      >
        {({ close }) => (
          <CustomerDetailsModal
            customer={selectedCustomer}
            isOpen={isDetailsModalOpen}
            onClose={close}
          />
        )}
      </ModalBase>

      <ModalBase
        isModalOpen={isStatusModalOpen}
        setIsModalOpen={setIsStatusModalOpen}
        alignX="center"
        alignY="center"
        from="bottom"
        maxWidth="max-w-208"
      >
        {({ close }) => (
          <ChangeStatusModal variant="customers" onClose={close} />
        )}
      </ModalBase>
      <ModalBase
        isModalOpen={isTagModalOpen}
        setIsModalOpen={setIsTagModalOpen}
        alignX="center"
        alignY="center"
        from="bottom"
        maxWidth="max-w-120"
      >
        {({ close }) => <AddTagModal variant="customers" onClose={close} />}
      </ModalBase>
    </>
  );
};

export default CustomersTableSection;
