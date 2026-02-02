"use client";

import ModalBase from "@/components/shared/modalBase";
import {
  ArrowSwapIcon,
  DropdownEditIcon,
  MailIcon,
} from "@/components/shared/svg";
import { BlockIcon, PowerIcon, TrashFillIcon } from "@/components/shared/svgs";
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";

import AddTagModal from "@/components/shared/add-tag-modal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import StatusBadge from "@/components/shared/statusBadge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { format } from "date-fns";
import { EllipsisVertical, Plus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import CustomerDetailsModal from "./customer-details-modal";
import CustomersFilter from "./customersFilter";

const CustomersTableSection = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortConfig, setSortConfig] = useState(null);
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

  const activeFilters = useMemo(() => {
    const active = [];

    if (filters.types.length > 0) {
      active.push({
        id: "types",
        label: "Customer Type",
        isCount: true,
        count: filters.types.length,
      });
    }

    if (filters.statuses.length > 0) {
      active.push({
        id: "statuses",
        label: "Status",
        isCount: true,
        count: filters.statuses.length,
      });
    }

    if (filters.dateRange?.from) {
      active.push({
        id: "dateRange",
        label: "Created Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.dateRange.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.dateRange.to
              ? format(filters.dateRange.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.createdBy) {
      active.push({
        id: "createdBy",
        label: "Created By",
        value: filters.createdBy,
        isCount: false,
      });
    }

    if (filters.tags.length > 0) {
      active.push({
        id: "tags",
        label: "Tags",
        isCount: true,
        count: filters.tags.length,
      });
    }

    return active;
  }, [filters]);

  const handleRemoveActiveFilter = (filter) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (filter.id === "types") newFilters.types = [];
      if (filter.id === "statuses") newFilters.statuses = [];
      if (filter.id === "dateRange")
        newFilters.dateRange = { from: undefined, to: undefined };
      if (filter.id === "createdBy") newFilters.createdBy = "";
      if (filter.id === "tags") newFilters.tags = [];
      return newFilters;
    });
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
      <div className="flex grow flex-col px-6 pb-16">
        {/* Action bar */}
        <TableActionBar
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
          activeFilters={activeFilters}
          onRemoveActiveFilter={handleRemoveActiveFilter}
          isFilterOpen={isFilterOpen}
          onFilterOpenChange={setIsFilterOpen}
          filterContent={
            <CustomersFilter
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
              customers={customersData}
            />
          }
          addNewHref="/sales/customers/new-customer"
          addNewLabel="Add New"
          selectedCount={selectedCustomers.length}
          onClearSelection={() => setSelectedCustomers([])}
          onChangeStatus={() => setIsStatusModalOpen(true)}
          onTagClick={() => setIsTagModalOpen(true)}
        />

        {/* Customers Table */}

        <div ref={tableRef} className="mt-2">
          <Table variant="primary">
            <TableHeader variant="primary">
              <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
                <TableHead variant="primary" className="w-12">
                  <CheckboxWithLabel
                    checked={allSelected}
                    onCheckedChange={toggleAll}
                  />
                </TableHead>
                {[
                  {
                    label: "ID #",
                    type: "newestOldest",
                    sortable: true,
                  },
                  {
                    label: "Customer",
                    type: "alpha",
                    sortable: true,
                  },
                  {
                    label: "Mobile",
                    type: null,
                    sortable: false,
                  },
                  {
                    label: "Email",
                    type: null,
                    sortable: false,
                  },
                  {
                    label: "Status",
                    type: "status",
                    sortable: true,
                  },
                  {
                    label: "Source",
                    type: "alpha",
                    sortable: true,
                  },
                  {
                    label: "Receivables",
                    right: true,
                    type: "highLow",
                    sortable: true,
                  },
                ].map((col) => {
                  if (!col.sortable) {
                    return (
                      <TableHead
                        key={col.label}
                        variant="primary"
                        className="group"
                      >
                        <div
                          className={cn(
                            "group/data flex items-center gap-1 rounded py-1",
                            col.right && "justify-end",
                          )}
                        >
                          <span
                            className={cn(
                              "text-xs font-semibold text-neutral-700",
                              col.right ? "text-right" : "flex-1",
                            )}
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
                      variant="primary"
                      className="group"
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <div
                            className={cn(
                              "group/data flex items-center justify-between gap-1 rounded pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100",
                              col.right && "justify-end",
                            )}
                          >
                            <span
                              className={cn(
                                "text-xs font-semibold text-neutral-700",
                                col.right ? "text-right" : "flex-1",
                              )}
                            >
                              {col.label}
                            </span>
                            <Button
                              variant="ghost"
                              className="bg-neutral-1100/6 h-8 w-8 rounded-l-none p-0 text-purple-700 opacity-0 transition-opacity group-hover/data:opacity-100 group-data-[state=open]/data:opacity-100"
                            >
                              <ArrowSwapIcon />
                            </Button>
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" variant="primary">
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
                <TableHead variant="primary" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedCustomers.map((customer) => {
                const isSelected = selectedCustomers.includes(customer.Id);

                return (
                  <TableRow
                    key={customer.Id}
                    variant="primary"
                    onClick={() => handleRowClick(customer)}
                  >
                    <TableCell
                      variant="primary"
                      className={cn(
                        "w-12 overflow-visible rounded-l-md",
                        isSelected && "bg-purple-100",
                      )}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CheckboxWithLabel
                        checked={selectedCustomers.includes(customer.Id)}
                        onCheckedChange={() => toggleSelection(customer.Id)}
                      />
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {truncateId(customer.Id)}
                      </span>
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {customer.name}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {customer.type}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn(isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {customer.phone}
                      </span>
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn(isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {customer.email}
                      </span>
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <StatusBadge status={customer.status} />
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {customer.source}
                      </span>
                    </TableCell>

                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {customer.totalReceivablesAmount}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "rounded-r-md",
                        isSelected && "bg-purple-100",
                      )}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <div className="flex justify-end opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100">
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
                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <DropdownEditIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send SMS
                          </DropdownMenuItem>
                          <hr className="border-neutral-1100/6 my-2" />
                          <span className="text-[10px] font-medium text-neutral-700">
                            Create New
                          </span>
                          <DropdownMenuItem className="group/dropdownMenu mt-1.5 cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <Plus className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <Plus className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Quotations
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer duration-200 ease-out hover:bg-purple-100">
                            <Plus className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Credit Note
                          </DropdownMenuItem>

                          <hr className="border-neutral-1100/6 my-2" />

                          <DropdownMenuItem
                            className={`group/dropdownMenu cursor-pointer duration-200 ease-out ${customer.status === "Active" ? "text-red-700 hover:bg-red-100 " : "text-green-700 hover:bg-green-100"}`}
                          >
                            <PowerIcon
                              className={`h-auto w-3! ${customer.status === "Active" ? "text-red-500" : "text-green-500"}`}
                            />{" "}
                            {customer.status === "Active"
                              ? "Deactivate"
                              : "Activate"}
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className={`group/dropdownMenu cursor-pointer bg-transparent duration-200 ease-out ${customer.status !== "Blocked" ? "text-red-700 hover:bg-red-100 " : "text-green-700 hover:bg-green-100"}`}
                          >
                            <BlockIcon
                              className={`h-auto w-3! ${customer.status !== "Blocked" ? "text-red-500" : "text-green-500"}`}
                            />{" "}
                            {customer.status === "Blocked"
                              ? "Unblock"
                              : "Block"}{" "}
                            Customer
                          </DropdownMenuItem>

                          <DropdownMenuItem className="group/dropdownMenu cursor-pointer bg-transparent text-red-700 duration-200 ease-out hover:bg-red-100">
                            <TrashFillIcon className="h-auto w-3! text-red-500" />{" "}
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
        {({ close }) => <AddTagModal onClose={close} />}
      </ModalBase>
    </>
  );
};

export default CustomersTableSection;
