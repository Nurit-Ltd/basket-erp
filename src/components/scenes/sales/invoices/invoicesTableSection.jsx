"use client";

import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import StatusBadge from "@/components/shared/statusBadge";
import {
  ArrowSwapIcon,
  DocumentIcon,
  DropdownEditIcon,
  MailIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";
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
import { invoicesData } from "@/data/invoices.data";
import { paymentsData } from "@/data/payments.data";
import { format } from "date-fns";
import { EllipsisVertical } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const invoices = invoicesData.map((inv) => {
  const customer = customersData.find((c) => c.Id === inv.customerId);
  const payments = paymentsData.filter((p) => p.invoiceId === inv.id);
  return {
    ...inv,
    customer: customer ? customer.name : inv.customer,
    platform: customer ? customer.source : inv.platform,
    customerDetails: customer,
    payments: payments,
  };
});

import InvoiceFilters from "@/components/scenes/sales/invoices/invoiceFilters";
import AddTagModal from "@/components/shared/add-tag-modal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";
import ModalBase from "@/components/shared/modalBase";
import { BankNotesIcon, TrashFillIcon } from "@/components/shared/svgs";
import { cn } from "@/lib/utils";
import InvoiceDetailsModal from "./invoiceDetailsModal";

const InvoicesTableSection = () => {
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isInvoiceDetailsOpen, setIsInvoiceDetailsOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    status: {
      draft: false,
      due: false,
      overdue: false,
      paid: false,
      partiallyPaid: false,
    },
    invoiceDate: { from: null, to: null },
    dueDate: { from: null, to: null },
    salesPerson: "",
    source: {
      system: false,
      facebook: false,
      woocommerce: false,
    },
  });
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: null,
  });
  const tableRef = useRef(null);

  const toggleInvoiceSelection = (id) => {
    setSelectedInvoices((prev) =>
      prev.includes(id) ? prev.filter((inv) => inv !== id) : [...prev, id],
    );
  };

  const handleRowClick = (invoice) => {
    setSelectedInvoice(invoice);
    setIsInvoiceDetailsOpen(true);
  };

  // Apply filters
  const filteredInvoices = useMemo(() => {
    let result = invoices;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (inv) =>
          inv.id?.toLowerCase().includes(query) ||
          inv.customer?.toLowerCase().includes(query) ||
          inv.platform?.toLowerCase().includes(query),
      );
    }

    // Status filter
    const selectedStatuses = Object.keys(filters.status).filter(
      (key) => filters.status[key],
    );
    if (selectedStatuses.length > 0) {
      result = result.filter((inv) =>
        inv.statuses?.some((s) => selectedStatuses.includes(s.toLowerCase())),
      );
    }

    // Invoice Date filter
    if (filters.invoiceDate?.from) {
      const fromDate = new Date(filters.invoiceDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate >= fromDate;
      });
    }
    if (filters.invoiceDate?.to) {
      const toDate = new Date(filters.invoiceDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((inv) => {
        const invDate = new Date(inv.date);
        return invDate <= toDate;
      });
    }

    // Due Date filter
    if (filters.dueDate?.from) {
      const fromDate = new Date(filters.dueDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((inv) => {
        const dueDate = new Date(inv.dueDate);
        return dueDate >= fromDate;
      });
    }
    if (filters.dueDate?.to) {
      const toDate = new Date(filters.dueDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((inv) => {
        const dueDate = new Date(inv.dueDate);
        return dueDate <= toDate;
      });
    }

    // Sales Person filter
    if (filters.salesPerson) {
      result = result.filter((inv) => inv.salesPerson === filters.salesPerson);
    }

    // Source filter
    const selectedSources = Object.keys(filters.source).filter(
      (key) => filters.source[key],
    );
    if (selectedSources.length > 0) {
      result = result.filter((inv) =>
        selectedSources.some((src) =>
          inv.platform?.toLowerCase().includes(src.toLowerCase()),
        ),
      );
    }

    return result;
  }, [searchQuery, filters]);

  const sortedInvoices = useMemo(() => {
    if (!sortConfig.column || !sortConfig.direction) return filteredInvoices;

    return [...filteredInvoices].sort((a, b) => {
      let aVal, bVal;

      switch (sortConfig.column) {
        case "id":
          aVal = a.id;
          bVal = b.id;
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "customer":
          aVal = a.customer.toLowerCase();
          bVal = b.customer.toLowerCase();
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          if (sortConfig.direction === "newest") return bVal - aVal;
          return aVal - bVal;

        case "status":
          const statusPriority = {
            draft: 1,
            pending: 2,
            paid: 3,
            overdue: 4,
            cancelled: 5,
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

        case "amount":
          aVal = Number(a.amount ?? 0);
          bVal = Number(b.amount ?? 0);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "paid":
          aVal = Number(a.paid ?? 0);
          bVal = Number(b.paid ?? 0);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "due":
          aVal = Number(a.due ?? 0);
          bVal = Number(b.due ?? 0);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        default:
          return 0;
      }
    });
  }, [sortConfig, filteredInvoices]);

  const totalItems = sortedInvoices.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedInvoices = sortedInvoices.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedInvoices([]);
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
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
        ];
      case "customer":
        return [
          { label: "A - Z", value: "asc" },
          { label: "Z - A", value: "desc" },
        ];
      case "date":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
        ];
      case "status":
        return [
          { label: "Priority Based", value: "priority" },
          { label: "Alphabetical", value: "asc" },
          { divider: true },
          { label: "Remove Sorting", value: null, danger: true },
        ];
      case "amount":
      case "paid":
      case "due":
        return [
          { label: "High to Low", value: "desc" },
          { label: "Low to High", value: "asc" },
        ];
      default:
        return [];
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && selectedInvoices.length > 0) {
        setSelectedInvoices([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedInvoices.length]);

  const allSelected = useMemo(
    () =>
      paginatedInvoices.length > 0 &&
      paginatedInvoices.every((invoice) =>
        selectedInvoices.includes(invoice.id),
      ),
    [paginatedInvoices, selectedInvoices],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(paginatedInvoices.map((invoice) => invoice.id));
    }
  };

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

    if (filters.invoiceDate?.from) {
      active.push({
        id: "invoiceDate",
        label: "Invoice Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.invoiceDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.invoiceDate.to
              ? format(filters.invoiceDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.dueDate?.from) {
      active.push({
        id: "dueDate",
        label: "Due Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.dueDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.dueDate.to
              ? format(filters.dueDate.to, "dd MMM, yyyy")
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

    const selectedSources = Object.keys(filters.source).filter(
      (k) => filters.source[k],
    );
    if (selectedSources.length > 0) {
      active.push({
        id: "source",
        label: "Source",
        isCount: true,
        count: selectedSources.length,
      });
    }

    return active;
  }, [filters]);

  const handleRemoveActiveFilter = (filter) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (filter.id === "status")
        newFilters.status = {
          draft: false,
          due: false,
          overdue: false,
          paid: false,
          partiallyPaid: false,
        };
      if (filter.id === "invoiceDate")
        newFilters.invoiceDate = { from: null, to: null };
      if (filter.id === "dueDate")
        newFilters.dueDate = { from: null, to: null };
      if (filter.id === "salesPerson") newFilters.salesPerson = "";
      if (filter.id === "source")
        newFilters.source = {
          system: false,
          facebook: false,
          woocommerce: false,
        };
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
            <InvoiceFilters
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
            />
          }
          addNewHref="/sales/invoices/new-invoice"
          addNewLabel="Create New Sale"
          selectedCount={selectedInvoices.length}
          onClearSelection={() => setSelectedInvoices([])}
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
                  { label: "ID #", column: "id", min: "min-w-32" },
                  { label: "Customer", column: "customer", min: "min-w-50" },
                  { label: "Date", column: "date", min: "min-w-60" },
                  { label: "Status", column: "status", min: "min-w-60" },
                  {
                    label: "Amount",
                    column: "amount",
                    min: "min-w-60",
                    right: true,
                  },
                  {
                    label: "Paid",
                    column: "paid",
                    min: "min-w-60",
                    right: true,
                  },
                  { label: "Due", column: "due", min: "min-w-60", right: true },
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
                              col.right && "text-right",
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
              {paginatedInvoices.map((invoice) => {
                const isSelected = selectedInvoices.includes(invoice.id);
                return (
                  <TableRow
                    key={invoice.id}
                    variant="primary"
                    onClick={() => handleRowClick(invoice)}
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
                        checked={selectedInvoices.includes(invoice.id)}
                        onCheckedChange={() =>
                          toggleInvoiceSelection(invoice.id)
                        }
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {invoice.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {invoice.customer}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {invoice.platform}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {invoice.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex items-center gap-2">
                        {(Array.isArray(invoice.statuses)
                          ? invoice.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge key={s} status={s} variant="invoice" />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(invoice.amount ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(invoice.paid ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(invoice.due ?? 0).toLocaleString()}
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
                            <BankNotesIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Receive Payment
                          </DropdownMenuItem>
                          <DropdownMenuItem className="group/dropdownMenu flex cursor-pointer gap-2 duration-200 ease-out hover:bg-purple-100">
                            <DocumentIcon className="text-neutral-500 duration-200 ease-out group-hover/dropdownMenu:text-purple-700" />{" "}
                            Convert to Credit Note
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
                            <TrashFillIcon className="text-red-500" /> Delete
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
          isModalOpen={isInvoiceDetailsOpen}
          setIsModalOpen={setIsInvoiceDetailsOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-210"
        >
          {({ close }) => (
            <InvoiceDetailsModal invoice={selectedInvoice} onClose={close} />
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
            <ChangeStatusModal variant="invoices" onClose={close} />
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

export default InvoicesTableSection;
