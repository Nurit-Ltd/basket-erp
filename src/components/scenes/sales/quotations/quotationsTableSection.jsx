"use client";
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
import { quotationsData } from "@/data/quotations.data";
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
  MarkAcceptedIcon,
  MarkDeclinedIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";

import ChangeStatusModal from "@/components/shared/changeStatusModal";
import ModalBase from "@/components/shared/modalBase";
import StatusBadge from "@/components/shared/statusBadge";
import { cn } from "@/lib/utils";
import QuotationDetailsModal from "./quotation-details-modal";
import QuotationsFilter from "./quotations-filter";

const QuotationsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    status: {},
    quotationDate: { from: null, to: null },
    validityDate: { from: null, to: null },
    salesPerson: "",
  });
  const [sortConfig, setSortConfig] = useState({
    key: null,
    order: "desc",
    statusMode: null,
  });

  const handleRowClick = (quotation) => {
    setSelectedQuotation(quotation);
    setIsDetailsModalOpen(true);
  };

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // Apply filters
  const filteredQuotations = useMemo(() => {
    let result = quotationsData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (q) =>
          q.id?.toLowerCase().includes(query) ||
          q.customer?.toLowerCase().includes(query) ||
          q.invoice?.toLowerCase().includes(query),
      );
    }

    // Status filter
    const selectedStatuses = Object.keys(filters.status).filter(
      (key) => filters.status[key],
    );
    if (selectedStatuses.length > 0) {
      result = result.filter((q) =>
        q.statuses?.some((s) => selectedStatuses.includes(s.toLowerCase())),
      );
    }

    // Quotation Date filter
    if (filters.quotationDate?.from) {
      const fromDate = new Date(filters.quotationDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((q) => {
        const qDate = new Date(q.date);
        return qDate >= fromDate;
      });
    }
    if (filters.quotationDate?.to) {
      const toDate = new Date(filters.quotationDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((q) => {
        const qDate = new Date(q.date);
        return qDate <= toDate;
      });
    }

    // Validity Date filter
    if (filters.validityDate?.from) {
      const fromDate = new Date(filters.validityDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((q) => {
        const vDate = new Date(q.validUntil);
        return vDate >= fromDate;
      });
    }
    if (filters.validityDate?.to) {
      const toDate = new Date(filters.validityDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((q) => {
        const vDate = new Date(q.validUntil);
        return vDate <= toDate;
      });
    }

    // Sales Person filter
    if (filters.salesPerson) {
      result = result.filter((q) => q.salesPerson === filters.salesPerson);
    }

    return result;
  }, [searchQuery, filters]);

  const totalItems = filteredQuotations.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const sortedQuotations = useMemo(() => {
    const arr = [...filteredQuotations];
    if (!sortConfig.key) return arr;
    const numberFromString = (str) => {
      if (!str) return -Infinity;
      const m = String(str).match(/\d+/g);
      return m ? Number(m.join("")) : -Infinity;
    };
    const dateValue = (s) => (s ? new Date(s).getTime() : 0);
    const statusPriorityValue = (statuses) => {
      const map = {
        Invoiced: 5,
        Accepted: 4,
        Pending: 3,
        Expired: 2,
        Declined: 1,
      };
      const vals = Array.isArray(statuses)
        ? statuses.map((s) => map[s] || 0)
        : [0];
      return Math.max(...vals);
    };
    const statusAlphaValue = (statuses) => {
      const s = Array.isArray(statuses) && statuses.length ? statuses[0] : "";
      return s;
    };
    arr.sort((a, b) => {
      let va;
      let vb;
      switch (sortConfig.key) {
        case "id":
          va = numberFromString(a.id);
          vb = numberFromString(b.id);
          break;
        case "customer":
          va = a.customer || "";
          vb = b.customer || "";
          break;
        case "date":
          va = dateValue(a.date);
          vb = dateValue(b.date);
          break;
        case "validUntil":
          va = dateValue(a.validUntil);
          vb = dateValue(b.validUntil);
          break;
        case "amount":
          va = Number(a.amount || 0);
          vb = Number(b.amount || 0);
          break;
        case "invoice":
          va = numberFromString(a.invoice);
          vb = numberFromString(b.invoice);
          break;
        case "status":
          if (sortConfig.statusMode === "priority") {
            va = statusPriorityValue(a.statuses);
            vb = statusPriorityValue(b.statuses);
          } else {
            va = statusAlphaValue(a.statuses);
            vb = statusAlphaValue(b.statuses);
          }
          break;
        default:
          va = 0;
          vb = 0;
      }
      let cmp;
      if (typeof va === "string" && typeof vb === "string") {
        cmp = va.localeCompare(vb);
      } else {
        cmp = va - vb;
      }
      return sortConfig.order === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [filteredQuotations, sortConfig]);
  const paginatedQuotations = sortedQuotations.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const allSelected = useMemo(
    () =>
      paginatedQuotations.length > 0 &&
      paginatedQuotations.every((quotation) => selected.includes(quotation.id)),
    [paginatedQuotations, selected],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(paginatedQuotations.map((quotation) => quotation.id));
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

    if (filters.quotationDate?.from) {
      active.push({
        id: "quotationDate",
        label: "Quotation Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.quotationDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.quotationDate.to
              ? format(filters.quotationDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.validityDate?.from) {
      active.push({
        id: "validityDate",
        label: "Validity Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.validityDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.validityDate.to
              ? format(filters.validityDate.to, "dd MMM, yyyy")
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
      if (filter.id === "quotationDate")
        newFilters.quotationDate = { from: null, to: null };
      if (filter.id === "validityDate")
        newFilters.validityDate = { from: null, to: null };
      if (filter.id === "salesPerson") newFilters.salesPerson = "";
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
            <QuotationsFilter
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
            />
          }
          addNewHref="/sales/quotations/new-quotations"
          addNewLabel="Add New"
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
                  { label: "ID #" },
                  { label: "Customer" },
                  { label: "Date" },
                  { label: "Valid Until" },
                  { label: "Amount", right: true },
                  { label: "Status" },
                  { label: "Invoice" },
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
                        {col.label === "Customer" ? (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "customer",
                                  order: "asc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              A - Z
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "customer",
                                  order: "desc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Z - A
                            </DropdownMenuItem>
                          </>
                        ) : col.label === "Amount" ? (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "amount",
                                  order: "desc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              High to Low
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "amount",
                                  order: "asc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Low to High
                            </DropdownMenuItem>
                          </>
                        ) : col.label === "Status" ? (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "status",
                                  order: "desc",
                                  statusMode: "priority",
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Priority Based
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setSortConfig({
                                  key: "status",
                                  order: "asc",
                                  statusMode: "alphabetical",
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Alphabetical
                            </DropdownMenuItem>
                            <div className="bg-neutral-1100/6 mt-1.5 mb-2 h-px" />
                            <DropdownMenuItem
                              className="text-red-700 hover:bg-red-100!"
                              onClick={() => {
                                setSortConfig({
                                  key: null,
                                  order: "desc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Remove Sorting
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                const key =
                                  col.label === "ID #"
                                    ? "id"
                                    : col.label === "Date"
                                      ? "date"
                                      : col.label === "Valid Until"
                                        ? "validUntil"
                                        : "invoice";
                                setSortConfig({
                                  key,
                                  order: "desc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Newest First
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                const key =
                                  col.label === "ID #"
                                    ? "id"
                                    : col.label === "Date"
                                      ? "date"
                                      : col.label === "Valid Until"
                                        ? "validUntil"
                                        : "invoice";
                                setSortConfig({
                                  key,
                                  order: "asc",
                                  statusMode: null,
                                });
                                setCurrentPage(1);
                              }}
                            >
                              Oldest First
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                ))}
                <TableHead variant="primary" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedQuotations.map((quotation) => {
                const isSelected = selected.includes(quotation.id);
                return (
                  <TableRow
                    key={quotation.id}
                    variant="primary"
                    onClick={() => handleRowClick(quotation)}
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
                        checked={selected.includes(quotation.id)}
                        onCheckedChange={() => toggleOne(quotation.id)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {quotation.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {quotation.customer}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {quotation.platform}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {quotation.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {quotation.validUntil}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(quotation.amount).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex items-center gap-2">
                        {(Array.isArray(quotation.statuses)
                          ? quotation.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge
                            key={s}
                            status={s}
                            variant="quotations"
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "pl-4 text-sm font-semibold text-purple-700",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {quotation.invoice}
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
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <DropdownEditIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <MarkAcceptedIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Mark as Accepted
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <MarkDeclinedIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Mark as Declined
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
            <QuotationDetailsModal
              quotation={selectedQuotation}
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
            <ChangeStatusModal variant="quotations" onClose={close} />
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

export default QuotationsTableSection;
