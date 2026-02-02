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
import { creditNotesData } from "@/data/creditNotes.data";
import { format } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";

import AddTagModal from "@/components/shared/add-tag-modal";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import {
  ArrowSwapIcon,
  DocumentIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  MailIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";

import ChangeStatusModal from "@/components/shared/changeStatusModal";
import ModalBase from "@/components/shared/modalBase";
import { BankNotesIcon } from "@/components/shared/svgs";
import { cn } from "@/lib/utils";
import AllocateCreditNoteModal from "./allocate-credit-note-modal";
import CreditNotesDetailsModal from "./credit-notes-details-modal";
import CreditNotesFilter from "./credit-notes-filter";
import RefundModal from "./refund-modal";

const CreditNotesTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedCredit, setSelectedCredit] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAllocateModalOpen, setIsAllocateModalOpen] = useState(false);
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: {},
    date: { from: null, to: null },
    salesPerson: "",
    createdBy: "",
  });
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: null,
  });

  const handleRowClick = (credit) => {
    setSelectedCredit(credit);
    setIsDetailsModalOpen(true);
  };

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // Apply filters
  const filteredCreditNotes = useMemo(() => {
    let result = creditNotesData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.id?.toLowerCase().includes(query) ||
          c.returnId?.toLowerCase().includes(query) ||
          c.customer?.toLowerCase().includes(query),
      );
    }

    // Status filter
    const selectedStatuses = Object.keys(filters.status).filter(
      (key) => filters.status[key],
    );
    if (selectedStatuses.length > 0) {
      result = result.filter((c) =>
        c.statuses?.some((s) => selectedStatuses.includes(s.toLowerCase())),
      );
    }

    // Date filter
    if (filters.date?.from) {
      const fromDate = new Date(filters.date.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((c) => {
        const cDate = new Date(c.createdDate);
        return cDate >= fromDate;
      });
    }
    if (filters.date?.to) {
      const toDate = new Date(filters.date.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((c) => {
        const cDate = new Date(c.createdDate);
        return cDate <= toDate;
      });
    }

    // Sales Person filter
    if (filters.salesPerson) {
      result = result.filter((c) => c.salesPerson === filters.salesPerson);
    }

    // Created By filter
    if (filters.createdBy) {
      result = result.filter((c) => c.createdBy === filters.createdBy);
    }

    return result;
  }, [searchQuery, filters]);

  const sortedCreditNotes = useMemo(() => {
    if (!sortConfig.column || !sortConfig.direction) return filteredCreditNotes;

    return [...filteredCreditNotes].sort((a, b) => {
      let aVal, bVal;

      switch (sortConfig.column) {
        case "id":
        case "returnId":
          aVal = sortConfig.column === "id" ? a.id : a.returnId;
          bVal = sortConfig.column === "id" ? b.id : b.returnId;
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "customer":
          aVal = a.customer.toLowerCase();
          bVal = b.customer.toLowerCase();
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "date":
          aVal = new Date(a.createdDate);
          bVal = new Date(b.createdDate);
          if (sortConfig.direction === "newest") return bVal - aVal;
          return aVal - bVal;

        case "credit":
        case "used":
        case "remaining":
          aVal = Number(a[sortConfig.column]);
          bVal = Number(b[sortConfig.column]);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "status":
          const statusPriority = { active: 1, partial: 2, used: 3, expired: 4 };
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
  }, [sortConfig, filteredCreditNotes]);

  const totalItems = sortedCreditNotes.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedCreditNotes.slice(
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
      case "returnId":
      case "date":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
        ];
      case "customer":
        return [
          { label: "A - Z", value: "asc" },
          { label: "Z - A", value: "desc" },
        ];
      case "credit":
      case "used":
      case "remaining":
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
        return null; // No sorting for "Used As" column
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

    if (filters.date?.from) {
      active.push({
        id: "date",
        label: "Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.date.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.date.to ? format(filters.date.to, "dd MMM, yyyy") : "..."}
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

    if (filters.createdBy) {
      active.push({
        id: "createdBy",
        label: "Created By",
        value: filters.createdBy,
        isCount: false,
      });
    }

    return active;
  }, [filters]);

  const handleRemoveActiveFilter = (filter) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (filter.id === "status") newFilters.status = {};
      if (filter.id === "date") newFilters.date = { from: null, to: null };
      if (filter.id === "salesPerson") newFilters.salesPerson = "";
      if (filter.id === "createdBy") newFilters.createdBy = "";
      return newFilters;
    });
  };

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
            <CreditNotesFilter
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
                  { label: "Return ID", column: "returnId" },
                  { label: "Customer", column: "customer" },
                  { label: "Created Date", column: "date" },
                  { label: "Credit $", column: "credit", right: true },
                  { label: "Used $", column: "used", right: true },
                  { label: "Remaining $", column: "remaining", right: true },
                  { label: "Used As", column: "usedAs" },
                  { label: "Status", column: "status" },
                ].map((col) => {
                  const sortItems = getSortMenuItems(col.column);

                  return (
                    <TableHead
                      key={col.label}
                      variant="primary"
                      className="group"
                    >
                      {sortItems ? (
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
                            {sortItems.map((item, idx) =>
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
                      ) : (
                        <div className="flex items-center pl-2">
                          <span className="text-xs font-semibold text-neutral-700">
                            {col.label}
                          </span>
                        </div>
                      )}
                    </TableHead>
                  );
                })}
                <TableHead variant="primary" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedData.map((credit) => {
                const isSelected = selected.includes(credit.id);
                return (
                  <TableRow
                    key={credit.id}
                    variant="primary"
                    onClick={() => handleRowClick(credit)}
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
                        checked={selected.includes(credit.id)}
                        onCheckedChange={() => toggleOne(credit.id)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700">
                        {credit.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700">
                        {credit.returnId}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {credit.customer}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {credit.customerId}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {credit.createdDate}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(credit.credit).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(credit.used).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(credit.remaining).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {credit.usedAs && credit.usedAs.length > 0
                          ? credit.usedAs.join(", ")
                          : "-"}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex items-center gap-2">
                        {(Array.isArray(credit.statuses)
                          ? credit.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge
                            key={s}
                            status={s}
                            variant="creditNotes"
                          />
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
                          variant="primary"
                          align="end"
                          className="pop-shadow-sm border-neutral-1100/6 w-52 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm leading-none font-semibold"
                        >
                          <DropdownMenuItem
                            className="group/dropdownMenu"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCredit(credit);
                              setIsAllocateModalOpen(true);
                            }}
                          >
                            <DocumentIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Allocate to Invoice
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="group/dropdownMenu"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCredit(credit);
                              setIsRefundModalOpen(true);
                            }}
                          >
                            <BankNotesIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Apply for Refund
                          </DropdownMenuItem>
                          <hr className="border-neutral-1100/6" />
                          <DropdownMenuItem className="group/dropdownMenu">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu">
                            <MailIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Send SMS
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu">
                            <PrintIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Print
                          </DropdownMenuItem>
                          <hr className="border-neutral-1100/6" />
                          <DropdownMenuItem className="flex cursor-pointer text-red-700 hover:bg-red-100!">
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
            <CreditNotesDetailsModal
              credit={selectedCredit}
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
            <ChangeStatusModal variant="creditNotes" onClose={close} />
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
          isModalOpen={isAllocateModalOpen}
          setIsModalOpen={setIsAllocateModalOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-239"
        >
          {({ close }) => <AllocateCreditNoteModal onClose={close} />}
        </ModalBase>

        <ModalBase
          isModalOpen={isRefundModalOpen}
          setIsModalOpen={setIsRefundModalOpen}
          alignX="center"
          alignY="center"
          from="bottom"
          maxWidth="max-w-140"
        >
          {({ close }) => <RefundModal onClose={close} />}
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

export default CreditNotesTableSection;
