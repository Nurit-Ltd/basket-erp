"use client";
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
import { returnsData } from "@/data/returns.data";
import { format } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";

import AddTagModal from "@/components/shared/add-tag-modal";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import {
  ArrowSwapIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  MailIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";

import ChangeStatusModal from "@/components/shared/changeStatusModal";
import ModalBase from "@/components/shared/modalBase";
import ReturnsDetailsModal from "./returns-details-modal";
import ReturnsFilter from "./returns-filter";
import ReturnsReceivePaymentModal from "./returns-receive-payment-modal";
import { cn } from "@/lib/utils";

const ReturnsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: {},
    requestedDate: { from: null, to: null },
    receivedDate: { from: null, to: null },
    salesPerson: "",
  });
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: null,
  });

  const handleRowClick = (returnItem) => {
    setSelectedReturn(returnItem);
    setIsDetailsModalOpen(true);
  };

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const activeFilters = useMemo(() => {
    const active = [];

    const selectedStatuses = Object.keys(filters.status).filter(
      (k) => filters.status[k],
    );
    if (selectedStatuses.length > 0) {
      active.push({
        id: "status",
        label: "Status",
        isCount: true,
        count: selectedStatuses.length,
      });
    }

    if (filters.requestedDate?.from) {
      active.push({
        id: "requestedDate",
        label: "Requested Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.requestedDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.requestedDate.to
              ? format(filters.requestedDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.receivedDate?.from) {
      active.push({
        id: "receivedDate",
        label: "Received Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.receivedDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.receivedDate.to
              ? format(filters.receivedDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.salesPerson) {
      active.push({
        id: "salesPerson",
        label: "Sales Person",
        value: filters.salesPerson,
        isCount: false,
      });
    }

    return active;
  }, [filters]);

  const handleRemoveActiveFilter = (filter) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (filter.id === "status") newFilters.status = {};
      if (filter.id === "requestedDate")
        newFilters.requestedDate = { from: null, to: null };
      if (filter.id === "receivedDate")
        newFilters.receivedDate = { from: null, to: null };
      if (filter.id === "salesPerson") newFilters.salesPerson = "";
      return newFilters;
    });
  };

  // Apply filters
  const filteredReturns = useMemo(() => {
    let result = returnsData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.id?.toLowerCase().includes(query) ||
          r.customer?.toLowerCase().includes(query) ||
          r.invoice?.toLowerCase().includes(query),
      );
    }

    // Status filter
    const selectedStatuses = Object.keys(filters.status).filter(
      (key) => filters.status[key],
    );
    if (selectedStatuses.length > 0) {
      result = result.filter((r) =>
        r.statuses?.some((s) => selectedStatuses.includes(s.toLowerCase())),
      );
    }

    // Requested Date filter
    if (filters.requestedDate?.from) {
      const fromDate = new Date(filters.requestedDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((r) => {
        const rDate = new Date(r.date);
        return rDate >= fromDate;
      });
    }
    if (filters.requestedDate?.to) {
      const toDate = new Date(filters.requestedDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((r) => {
        const rDate = new Date(r.date);
        return rDate <= toDate;
      });
    }

    // Received Date filter
    if (filters.receivedDate?.from) {
      const fromDate = new Date(filters.receivedDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((r) => {
        const receivedDate = new Date(r.receivedDate);
        return receivedDate >= fromDate;
      });
    }
    if (filters.receivedDate?.to) {
      const toDate = new Date(filters.receivedDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((r) => {
        const receivedDate = new Date(r.receivedDate);
        return receivedDate <= toDate;
      });
    }

    // Sales Person filter
    if (filters.salesPerson) {
      result = result.filter((r) => r.salesPerson === filters.salesPerson);
    }

    return result;
  }, [searchQuery, filters]);

  const sortedReturns = useMemo(() => {
    if (!sortConfig.column || !sortConfig.direction) return filteredReturns;

    return [...filteredReturns].sort((a, b) => {
      let aVal, bVal;

      switch (sortConfig.column) {
        case "id":
          aVal = a.id;
          bVal = b.id;
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "from":
          aVal = a.customer.toLowerCase();
          bVal = b.customer.toLowerCase();
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          if (sortConfig.direction === "newest") return bVal - aVal;
          return aVal - bVal;

        case "invoice":
          aVal = a.invoice;
          bVal = b.invoice;
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "quantity":
          aVal = Number(a.quantity);
          bVal = Number(b.quantity);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "value":
          aVal = Number(a.value);
          bVal = Number(b.value);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "creditNote":
          aVal = a.creditEligible.replace(/[^0-9.-]/g, "");
          bVal = b.creditEligible.replace(/[^0-9.-]/g, "");
          if (sortConfig.direction === "desc")
            return Number(bVal) - Number(aVal);
          return Number(aVal) - Number(bVal);

        case "status":
          const statusPriority = {
            pending: 1,
            approved: 2,
            rejected: 3,
            completed: 4,
          };
          const aStatus = Array.isArray(a.statuses) ? a.statuses[0] : "";
          const bStatus = Array.isArray(b.statuses) ? b.statuses[0] : "";

          if (sortConfig.direction === "priority") {
            return (
              (statusPriority[aStatus] || 999) -
              (statusPriority[bStatus] || 999)
            );
          }
          if (sortConfig.direction === "asc")
            return aStatus.localeCompare(bStatus);
          return bStatus.localeCompare(aStatus);

        default:
          return 0;
      }
    });
  }, [sortConfig, filteredReturns]);

  const totalItems = sortedReturns.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedReturns.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const allSelected = useMemo(
    () =>
      paginatedData.length > 0 &&
      paginatedData.every((item) => selected.includes(item.id)),
    [paginatedData, selected],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(paginatedData.map((item) => item.id));
    }
  };

  const toggleOne = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelected([]);
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const handleSort = (column, direction) => {
    setSortConfig({ column, direction });
    setCurrentPage(1);
  };

  const handleRemoveSorting = () => {
    setSortConfig({ column: null, direction: null });
    setCurrentPage(1);
  };

  const getSortMenuItems = (column) => {
    switch (column) {
      case "id":
      case "date":
      case "invoice":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
        ];
      case "from":
        return [
          { label: "A - Z", value: "asc" },
          { label: "Z - A", value: "desc" },
        ];
      case "quantity":
      case "value":
      case "creditNote":
        return [
          { label: "High to Low", value: "desc" },
          { label: "Low to High", value: "asc" },
        ];
      case "status":
        return [
          { label: "Priority Based", value: "priority" },
          { label: "Alphabetical", value: "asc" },
          { divider: true },
          { label: "Remove Sorting", value: null, danger: true },
        ];
      default:
        return [];
    }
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
    <>
      <div className="flex grow flex-col px-6 pb-16">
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
            <ReturnsFilter
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
            />
          }
          showAddNew={false}
          selectedCount={selected.length}
          onClearSelection={() => setSelected([])}
          onChangeStatus={() => setIsStatusModalOpen(true)}
          onTagClick={() => setIsTagModalOpen(true)}
          showDelete={false}
        />

        <div ref={tableRef} className="mt-4">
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
                  { label: "ID #", column: "id" },
                  { label: "From", column: "from" },
                  { label: "Request Date", column: "date" },
                  { label: "Invoice", column: "invoice" },
                  { label: "Quantity", column: "quantity", right: true },
                  { label: "Value", column: "value", right: true },
                  {
                    label: "Credit Note Amount",
                    column: "creditNote",
                    right: true,
                  },
                  { label: "Status", column: "status" },
                ].map((col) => (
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
                        {getSortMenuItems(col.column).map((item, idx) =>
                          item.divider ? (
                            <div
                              key={idx}
                              className="bg-neutral-1100/6 my-1 h-px"
                            />
                          ) : (
                            <DropdownMenuItem
                              key={idx}
                              onClick={() =>
                                item.value === null
                                  ? handleRemoveSorting()
                                  : handleSort(col.column, item.value)
                              }
                              className={
                                item.danger
                                  ? "text-red-700 hover:bg-red-100"
                                  : ""
                              }
                            >
                              {item.label}
                            </DropdownMenuItem>
                          ),
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                ))}
                <TableHead variant="primary" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedData.map((returns) => {
                const isSelected = selected.includes(returns.id);
                return (
                  <TableRow
                    key={returns.id}
                    variant="primary"
                    onClick={() => handleRowClick(returns)}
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
                        checked={selected.includes(returns.id)}
                        onCheckedChange={() => toggleOne(returns.id)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {returns.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {returns.customer}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {returns.customerId}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {returns.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700">
                        {returns.invoice}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-sm leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {returns.quantity}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(returns.value).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {returns.creditEligible}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex items-center gap-2">
                        {(Array.isArray(returns.statuses)
                          ? returns.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge key={s} status={s} variant="returns" />
                        ))}
                      </div>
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
                          <DropdownMenuItem
                            className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedReturn(returns);
                              setIsEditModalOpen(true);
                            }}
                          >
                            <DropdownEditIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Edit
                          </DropdownMenuItem>
                          <div className="bg-neutral-1100/6 my-1 h-px" />
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send SMS
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <PrintIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Print
                          </DropdownMenuItem>
                          <div className="bg-neutral-1100/6 my-1 h-px" />
                          <DropdownMenuItem className="flex cursor-pointer gap-2 pt-2 text-red-700 duration-200 ease-out hover:bg-red-100">
                            <DropdownTrashIcon className="text-red-500" />{" "}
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

        <ModalBase
          isModalOpen={isDetailsModalOpen}
          setIsModalOpen={setIsDetailsModalOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-210"
        >
          {({ close }) => (
            <ReturnsDetailsModal
              returns={selectedReturn}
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
            <ChangeStatusModal variant="returns" onClose={close} />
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

        <ModalBase
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-7xl"
        >
          {({ close }) => <ReturnsReceivePaymentModal onClose={close} />}
        </ModalBase>
      </div>
      <TablePagination
        totalItems={totalItems}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
        tableRef={tableRef}
      />
    </>
  );
};

export default ReturnsTableSection;
