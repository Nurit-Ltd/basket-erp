"use client";

import {
  ArrowSwapIcon,
  CreateNewPlusIcon,
  FilterIcon,
  SearchIcon,
} from "@/components/shared/svg";
import TablePagination from "@/components/shared/tablePagination";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/shared/statusBadge";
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
import { invoicesData } from "@/data/invoices.data";
import { paymentsData } from "@/data/payments.data";
import { cn } from "@/lib/utils";
import {
  Download,
  EllipsisVertical,
  Mail,
  MessageCircle,
  TagIcon,
  Trash2,
  X,
} from "lucide-react";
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

import AddFiltersPage from "@/components/scenes/sales/invoices/add-filter-modal";
import ModalBase from "@/components/shared/modalBase";
import Link from "next/link";
import InvoiceDetailsModal from "./invoiceDetailsModal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";

const InvoicesTableSection = () => {
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isInvoiceDetailsOpen, setIsInvoiceDetailsOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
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

  const totalItems = invoices.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedInvoices = invoices.slice(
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

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && selectedInvoices.length > 0) {
        setSelectedInvoices([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedInvoices.length]);

  return (
    <>
      <div className="px-6 pb-16">
        <div className="mb-6">
          {selectedInvoices.length === 0 ? (
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="border-neutral-1100/6 flex h-8 w-full items-center gap-2 rounded border bg-white px-2 md:w-50">
                  <Input
                    type="text"
                    placeholder="Search"
                    className="placeholder:font-archivo h-8 flex-1 rounded-none border-0 text-sm shadow-none placeholder:text-neutral-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <div className="-mr-1.5 flex h-6 w-6 items-center justify-center rounded-xs bg-neutral-100">
                    <SearchIcon className="text-neutral-1100 h-4 w-4" />
                  </div>
                </div>
                <div className="flex items-center gap-2 border-neutral-100">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        className="bg-neutral-1100/3 text-neutral-1100 h-8 w-24 rounded-sm border-none px-3 py-0! text-sm font-semibold shadow-none"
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
                      className="min-w-124.5 border-none bg-white px-0 py-0 shadow-none"
                    >
                      <AddFiltersPage />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              <div className="flex items-center gap-0">
                <Link href="/sales/invoices/new-invoice">
                  <Button className="flex h-8 items-center gap-2 bg-purple-800 px-4 text-sm font-semibold text-white hover:bg-purple-800/90">
                    <CreateNewPlusIcon className="text-white" />
                    <span className="relative">
                      Create New Sale
                      <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsStatusModalOpen(true)}
                    className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 hover:bg-neutral-1100/6 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300"
                  >
                    <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                      Change Status
                    </span>
                  </Button>
                  <div className="border-neutral-1100/14 *:hover:bg-neutral-1100/6 *:border-neutral-1100/14 flex h-8 overflow-hidden rounded-sm border *:*:h-auto *:h-full *:*:w-4 *:w-8 *:rounded-none *:text-purple-950 **:duration-300 *:not-last:border-r *:hover:text-purple-700">
                    <Button>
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
                <Button
                  className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
                  onClick={() => setSelectedInvoices([])}
                >
                  <Trash2 />
                  <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                    Delete
                  </span>
                </Button>
                <span className="bg-neutral-1100/6 h-6 w-px" />
                <div className="font-archivo text-neutral-1100 flex items-center gap-1 tracking-[0.02em]">
                  <div className="flex h-6 items-center justify-center rounded-full bg-purple-200 px-1.5 text-xs">
                    {selectedInvoices.length}
                  </div>
                  <span className="text-sm leading-none">Selected</span>
                </div>
              </div>
              <Button
                className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
                onClick={() => setSelectedInvoices([])}
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                  Esc
                </span>
                <X />
              </Button>
            </div>
          )}
        </div>

        <div ref={tableRef} className="overflow-hidden">
          <Table className="font-archivo">
            <TableHeader className="flex flex-col">
              <TableRow className="border-neutral-1100/6 border-b bg-transparent">
                <TableHead className="w-12 px-2 py-1 align-middle">
                  <Checkbox
                    checked={
                      paginatedInvoices.length > 0 &&
                      selectedInvoices.length === paginatedInvoices.length
                    }
                    onChange={(e) => {
                      e.stopPropagation();
                      if (
                        selectedInvoices.length === paginatedInvoices.length
                      ) {
                        setSelectedInvoices([]);
                      } else {
                        setSelectedInvoices(paginatedInvoices.map((i) => i.id));
                      }
                    }}
                    className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                  />
                </TableHead>
                {[
                  { label: "ID #", min: "min-w-32" },
                  { label: "Customer", min: "min-w-50" },
                  { label: "Date", min: "min-w-60" },
                  { label: "Status", min: "min-w-60" },
                  { label: "Amount", min: "min-w-60", right: true },
                  { label: "Paid", min: "min-w-60", right: true },
                  { label: "Due", min: "min-w-60", right: true },
                ].map((col) => (
                  <TableHead
                    key={col.label}
                    className={`${col.min} group px-2 py-1 align-middle`}
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <div
                          className={`group/data flex items-center gap-1 rounded-md py-1 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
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
                        className="pop-shadow-sm text-neutral-1100 border-neutral-1100/6 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                      >
                        <DropdownMenuItem className="hover:bg-neutral-1100/6">
                          Newest First
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-1100/6">
                          Oldest First
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                ))}
                <TableHead className="w-full min-w-12" />
              </TableRow>
            </TableHeader>

            <TableBody className="flex flex-col gap-0.5 pt-1">
              {paginatedInvoices.map((invoice) => {
                const isChecked = selectedInvoices.includes(invoice.id);
                return (
                  <TableRow
                    key={invoice.id}
                    onClick={() => handleRowClick(invoice)}
                    className={cn(
                      "group cursor-pointer rounded-md border-none transition-all duration-300",
                      isChecked
                        ? "bg-purple-100"
                        : "hover:bg-neutral-1100/6 bg-transparent",
                    )}
                  >
                    <TableCell
                      className="w-12 px-2 py-4 align-middle"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Checkbox
                        checked={isChecked}
                        onChange={(e) => {
                          e.stopPropagation();
                          toggleInvoiceSelection(invoice.id);
                        }}
                        className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                      />
                    </TableCell>
                    <TableCell className="min-w-32 px-2 py-4 align-middle">
                      <span className="block max-w-[12ch] truncate text-sm font-semibold text-purple-700 uppercase">
                        {invoice.id}
                      </span>
                    </TableCell>
                    <TableCell className="min-w-50 px-2 py-4 align-middle">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold text-purple-700">
                          {invoice.customer}
                        </span>
                        <span className="text-[10px] font-medium tracking-wide text-neutral-700 uppercase">
                          {invoice.platform}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-60 px-2 py-4 align-middle">
                      <span className="text-neutral-1100 text-sm">
                        {invoice.date}
                      </span>
                    </TableCell>
                    <TableCell className="min-w-60 px-2 py-4 align-middle">
                      <div className="flex items-center gap-2">
                        {(Array.isArray(invoice.statuses)
                          ? invoice.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge key={s} status={s} variant="invoice" />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right align-middle text-base">
                      ${Number(invoice.amount ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right align-middle text-base">
                      ${Number(invoice.paid ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right align-middle text-base">
                      ${Number(invoice.due ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell
                      className="w-full min-w-12 px-2 py-4 align-middle"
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
                          className="pop-shadow-sm border-neutral-1100/6 w-57.5 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                        >
                          <DropdownMenuItem className="hover:bg-purple-100">
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-purple-100">
                            Receive Payment
                          </DropdownMenuItem>
                          <DropdownMenuItem className="hover:bg-purple-100">
                            Convert to Credit Note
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
