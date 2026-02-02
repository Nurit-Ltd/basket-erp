"use client";
import AddTagModal from "@/components/shared/add-tag-modal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import ModalBase from "@/components/shared/modalBase";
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
import { invoicesData } from "@/data/invoices.data";
import { paymentsData } from "@/data/payments.data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
import PaymentsDetailsModal from "./payments-details-modal";
import PaymentsFilter from "./payments-filter";

const PaymentsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isPaymentsDetailsOpen, setIsPaymentsDetailsOpen] = useState(false);
  const [selectedPayments, setSelectedPayments] = useState(null);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    paymentDate: { from: null, to: null },
    depositTo: "",
    source: { system: false, facebook: false, woocommerce: false },
  });
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: null,
  });

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // Helper to get invoice details by invoiceId
  const getInvoiceDetails = (invoiceId) => {
    return invoicesData.find((inv) => inv.id === invoiceId) || {};
  };

  // Apply filters
  const filteredPayments = useMemo(() => {
    let result = paymentsData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((p) => {
        const invoice = getInvoiceDetails(p.invoiceId);
        return (
          p.paymentId?.toLowerCase().includes(query) ||
          invoice.customer?.toLowerCase().includes(query) ||
          p.reference?.toLowerCase().includes(query)
        );
      });
    }

    // Payment Date filter
    if (filters.paymentDate?.from) {
      const fromDate = new Date(filters.paymentDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((p) => {
        const pDate = new Date(p.date);
        return pDate >= fromDate;
      });
    }
    if (filters.paymentDate?.to) {
      const toDate = new Date(filters.paymentDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((p) => {
        const pDate = new Date(p.date);
        return pDate <= toDate;
      });
    }

    // Deposit To filter
    if (filters.depositTo) {
      result = result.filter((p) =>
        `${p.paymentMethod} (${p.accountNumber})`.includes(filters.depositTo),
      );
    }

    // Source filter
    const selectedSources = Object.keys(filters.source).filter(
      (key) => filters.source[key],
    );
    if (selectedSources.length > 0) {
      result = result.filter((p) => {
        const invoice = getInvoiceDetails(p.invoiceId);
        return selectedSources.some((src) =>
          invoice.platform?.toLowerCase().includes(src.toLowerCase()),
        );
      });
    }

    return result;
  }, [searchQuery, filters]);

  const sortedPayments = useMemo(() => {
    if (!sortConfig.column || !sortConfig.direction) return filteredPayments;

    return [...filteredPayments].sort((a, b) => {
      let aVal, bVal;

      switch (sortConfig.column) {
        case "id":
          aVal = a.paymentId;
          bVal = b.paymentId;
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "from":
          const aInvoice = getInvoiceDetails(a.invoiceId);
          const bInvoice = getInvoiceDetails(b.invoiceId);
          aVal = (aInvoice.customer || "Unknown").toLowerCase();
          bVal = (bInvoice.customer || "Unknown").toLowerCase();
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          if (sortConfig.direction === "newest") return bVal - aVal;
          return aVal - bVal;

        case "amount":
          aVal = Number(a.amount);
          bVal = Number(b.amount);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "depositTo":
          aVal = `${a.paymentMethod} (${a.accountNumber})`.toLowerCase();
          bVal = `${b.paymentMethod} (${b.accountNumber})`.toLowerCase();
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "reference":
          aVal = a.reference.toLowerCase();
          bVal = b.reference.toLowerCase();
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        case "source":
          const aInv = getInvoiceDetails(a.invoiceId);
          const bInv = getInvoiceDetails(b.invoiceId);
          aVal = (aInv.platform || "System").toLowerCase();
          bVal = (bInv.platform || "System").toLowerCase();
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        default:
          return 0;
      }
    });
  }, [sortConfig, filteredPayments]);

  const totalItems = sortedPayments.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedPayments.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const allSelected = useMemo(
    () =>
      paginatedData.length > 0 &&
      paginatedData.every((payment) => selected.includes(payment.paymentId)),
    [paginatedData, selected],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(paginatedData.map((payment) => payment.paymentId));
    }
  };

  const toggleOne = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleRowClick = (payment) => {
    const invoice = getInvoiceDetails(payment.invoiceId);
    // Transform payment data to match modal's expected format
    const transformedPayment = {
      id: payment.paymentId,
      from: invoice.customer || "Unknown",
      subFrom: invoice.customerId || payment.invoiceId,
      date: payment.date,
      amount: payment.amount,
      depositTo: `${payment.paymentMethod} (${payment.accountNumber})`,
      reference: payment.reference,
      source: invoice.platform || "System",
      statuses: invoice.statuses || [],
      // Include original data for reference
      invoiceId: payment.invoiceId,
      paymentMethod: payment.paymentMethod,
      accountNumber: payment.accountNumber,
    };
    setSelectedPayments(transformedPayment);
    setIsPaymentsDetailsOpen(true);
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

  const getSortMenuItems = (column) => {
    switch (column) {
      case "id":
      case "date":
      case "depositTo":
      case "reference":
      case "source":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
        ];
      case "from":
        return [
          { label: "A - Z", value: "asc" },
          { label: "Z - A", value: "desc" },
        ];
      case "amount":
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
      if (event.key === "Escape" && selected.length > 0) {
        setSelected([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected.length]);

  const activeFilters = useMemo(() => {
    const active = [];

    if (filters.paymentDate?.from) {
      active.push({
        id: "paymentDate",
        label: "Payment Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.paymentDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.paymentDate.to
              ? format(filters.paymentDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.depositTo) {
      active.push({
        id: "depositTo",
        label: "Deposit To",
        value: filters.depositTo,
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
      if (filter.id === "paymentDate")
        newFilters.paymentDate = { from: null, to: null };
      if (filter.id === "depositTo") newFilters.depositTo = "";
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
            <PaymentsFilter
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
            />
          }
          addNewHref="/sales/payments/new-payments"
          addNewLabel="Receive Payment"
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
                  { label: "From", column: "from" },
                  { label: "Date", column: "date" },
                  { label: "Amount", column: "amount", right: true },
                  { label: "Deposit To", column: "depositTo" },
                  { label: "Reference", column: "reference" },
                  { label: "Source", column: "source" },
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
                        {getSortMenuItems(col.column).map((item, idx) => (
                          <DropdownMenuItem
                            key={idx}
                            onClick={() => handleSort(col.column, item.value)}
                          >
                            {item.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                ))}
                <TableHead variant="primary" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedData.map((payment, index) => {
                const isSelected = selected.includes(payment.paymentId);
                const invoice = getInvoiceDetails(payment.invoiceId);
                return (
                  <TableRow
                    key={`${payment.paymentId}-${index}`}
                    variant="primary"
                    onClick={() => handleRowClick(payment)}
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
                        checked={selected.includes(payment.paymentId)}
                        onCheckedChange={() => toggleOne(payment.paymentId)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {payment.paymentId}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {invoice.customer || "Unknown"}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {invoice.customerId || payment.invoiceId}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(payment.amount).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.paymentMethod} ({payment.accountNumber})
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.reference}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pl-4 text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {invoice.platform || "System"}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "pl-4",
                        isSelected && "rounded-r-md bg-purple-100",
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
          isModalOpen={isPaymentsDetailsOpen}
          setIsModalOpen={setIsPaymentsDetailsOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-235"
        >
          {({ close }) => (
            <PaymentsDetailsModal payments={selectedPayments} onClose={close} />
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
            <ChangeStatusModal variant="payments" onClose={close} />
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

export default PaymentsTableSection;
