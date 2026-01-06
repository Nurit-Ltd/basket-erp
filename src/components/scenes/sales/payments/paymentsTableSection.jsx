"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { paymentsData } from "@/data/payments.data";
import { invoicesData } from "@/data/invoices.data";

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

import {
  ArrowSwapIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  MailIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TablePagination from "@/components/shared/tablePagination";
import TableActionBar from "@/components/shared/tableActionBar";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import AddTagModal from "@/components/shared/add-tag-modal";

import PaymentsFilter from "./payments-filter";
import ModalBase from "@/components/shared/modalBase";
import PaymentsDetailsModal from "./payments-details-modal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";

const PaymentsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isPaymentsDetailsOpen, setIsPaymentsDetailsOpen] = useState(false);
  const [selectedPayments, setSelectedpayments] = useState(null);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = paymentsData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = paymentsData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // Helper to get invoice details by invoiceId
  const getInvoiceDetails = (invoiceId) => {
    return invoicesData.find((inv) => inv.id === invoiceId) || {};
  };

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
    setSelectedpayments(transformedPayment);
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
      <div className="flex grow flex-col px-6 pb-4">
        <TableActionBar
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
          isFilterOpen={isFilterOpen}
          onFilterOpenChange={setIsFilterOpen}
          filterContent={
            <PaymentsFilter onClose={() => setIsFilterOpen(false)} />
          }
          addNewHref="/sales/payments/new-payments"
          addNewLabel="Receive Payment"
          selectedCount={selected.length}
          onClearSelection={() => setSelected([])}
          onChangeStatus={() => setIsStatusModalOpen(true)}
          onTagClick={() => setIsTagModalOpen(true)}
        />

        <div ref={tableRef} className="mt-4 overflow-hidden">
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
                  { label: "From" },
                  { label: "Date" },
                  { label: "Amount", right: true },
                  { label: "Deposit To" },
                  { label: "Reference" },
                  { label: "Source" },
                ].map((col) => (
                  <TableHead
                    key={col.label}
                    variant="primary"
                    className="group"
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <div
                          className={`group/data flex items-center justify-between gap-1 rounded pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
                        >
                          <span
                            className={`text-xs font-semibold text-neutral-700 ${col.right ? "text-right" : "flex-1"}`}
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
                        <DropdownMenuItem>Newest First</DropdownMenuItem>
                        <DropdownMenuItem>Oldest First</DropdownMenuItem>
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
                      className={`w-12 overflow-visible ${isSelected ? "bg-purple-100" : ""} rounded-l-md`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CheckboxWithLabel
                        checked={selected.includes(payment.paymentId)}
                        onCheckedChange={() => toggleOne(payment.paymentId)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {payment.paymentId}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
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
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`text-neutral-1100 text-right text-base leading-none ${isSelected ? "bg-purple-100" : ""}`}
                    >
                      ${Number(payment.amount).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.paymentMethod} ({payment.accountNumber})
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {payment.reference}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`text-neutral-1100 text-base leading-none ${isSelected ? "bg-purple-100" : ""}`}
                    >
                      {invoice.platform || "System"}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`${isSelected ? "bg-purple-100" : ""} rounded-r-md`}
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
