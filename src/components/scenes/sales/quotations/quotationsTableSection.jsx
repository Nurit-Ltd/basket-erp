"use client";
import React, { useEffect, useRef, useState } from "react";
import { quotationsData } from "@/data/quotation-table-data";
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

import { cn } from "@/lib/utils";
import {
  ArrowSwapIcon,
  CreateNewPlusIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  FilterIcon,
  MailIcon,
  MarkAcceptedIcon,
  MarkDeclinedIcon,
  PrintIcon,
  SearchIcon,
} from "@/components/shared/svg";
import TablePagination from "@/components/shared/tablePagination";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Download,
  Mail,
  MessageCircle,
  TagIcon,
  Trash2,
  X,
} from "lucide-react";
import AddTagModal from "@/components/shared/add-tag-modal";
import Link from "next/link";
import { Input } from "@/components/ui/input";

import QuotaionsFilter from "./quotations-filter";
import ModalBase from "@/components/shared/modalBase";
import QuotationDetailsModal from "./quotation-details-modal";
import StatusBadge from "@/components/shared/statusBadge";
import ChangeStatusModal from "@/components/shared/changeStatusModal";

const QuotationsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleRowClick = (quotation) => {
    setSelectedQuotation(quotation);
    setIsDetailsModalOpen(true);
  };

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleAll = (checked) => {
    if (checked) {
      setSelected(paginatedQuotations.map((q) => q.id));
    } else {
      setSelected([]);
    }
  };

  const toggleOne = (id, checked) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  };

  const totalItems = quotationsData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedQuotations = quotationsData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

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
      <div className="px-6 pb-16">
        <div className="mb-2">
          {selected.length === 0 ? (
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
                    <SearchIcon className="text-neutral-1100 h-4 w-4" />
                  </Button>
                </form>
                <span className="bg-neutral-1100/6 h-6 w-px" />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-neutral-1100/3 text-neutral-1100 h-8 w-24 rounded-sm border-none px-3 text-sm font-semibold shadow-none"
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
                    className="pop-shadow-sm min-w-124.5 border-none bg-transparent px-0 py-0"
                  >
                    <QuotaionsFilter />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center gap-0">
                <Link href="/sales/quotations/new-quotations">
                  <Button className="flex h-8 items-center gap-2 bg-purple-800 px-4 text-sm font-semibold text-white hover:bg-purple-800/90">
                    <CreateNewPlusIcon className="text-white" />
                    <span className="relative">
                      Add New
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
                    {selected.length}
                  </div>
                  <span className="text-sm leading-none">Selected</span>
                </div>
              </div>
              <Button
                className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
                onClick={() => setSelected([])}
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                  Esc
                </span>
                <X />
              </Button>
            </div>
          )}
        </div>

        <Table ref={tableRef} className="font-archivo overflow-hidden">
          <TableHeader className="flex flex-col">
            <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
              <TableHead className="w-12 px-2 py-1 align-middle">
                <Checkbox
                  checked={
                    paginatedQuotations.length > 0 &&
                    selected.length === paginatedQuotations.length
                  }
                  onCheckedChange={toggleAll}
                  className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                />
              </TableHead>
              {[
                { label: "ID #", min: "min-w-32" },
                { label: "Customer", min: "min-w-60" },
                { label: "Date", min: "min-w-60" },
                { label: "Valid Until", min: "min-w-60" },
                { label: "Amount", min: "min-w-50", right: true },
                { label: "Status", min: "min-w-50" },
                { label: "Invoice", min: "min-w-32" },
              ].map((col) => (
                <TableHead
                  key={col.label}
                  className={`${col.min} group px-2 py-1 align-middle`}
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <div
                        className={`group/data flex items-center gap-1 rounded-md py-1 pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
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
                      className="pop-shadow-sm border-neutral-1100/6 text-neutral-1100 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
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
            {paginatedQuotations.map((quotation) => {
              const isChecked = selected.includes(quotation.id);
              return (
                <TableRow
                  key={quotation.id}
                  onClick={() => handleRowClick(quotation)}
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
                      onCheckedChange={(checked) =>
                        toggleOne(quotation.id, checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                    />
                  </TableCell>
                  <TableCell className="min-w-32 px-2 py-4 align-middle">
                    <span className="text-sm font-semibold text-purple-700 uppercase">
                      {quotation.id}
                    </span>
                  </TableCell>
                  <TableCell className="min-w-60 px-2 py-4 align-middle">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-purple-700">
                        {quotation.customer}
                      </span>
                      <span className="text-[10px] font-medium tracking-wide text-neutral-700 uppercase">
                        {quotation.platform}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="min-w-60 px-2 py-4 align-middle">
                    <span className="text-neutral-1100 text-sm">
                      {quotation.date}
                    </span>
                  </TableCell>
                  <TableCell className="min-w-60 px-2 py-4 align-middle">
                    <span className="text-neutral-1100 text-sm">
                      {quotation.validUntil}
                    </span>
                  </TableCell>
                  <TableCell className="text-neutral-1100 min-w-50 py-4 pr-12 text-right align-middle text-base">
                    ${Number(quotation.amount).toLocaleString()}
                  </TableCell>
                  <TableCell className="min-w-50 px-2 py-4 align-middle">
                    <div className="flex items-center gap-2">
                      {(Array.isArray(quotation.statuses)
                        ? quotation.statuses
                        : []
                      ).map((s) => (
                        <StatusBadge key={s} status={s} variant="quotations" />
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[12ch] min-w-32 truncate px-2 py-4 align-middle text-sm font-semibold text-purple-700">
                    {quotation.invoice}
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
                        className="pop-shadow-sm border-neutral-1100/6 w-50 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
                      >
                        <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                          <DropdownEditIcon className="text-neutral-500" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                          <MarkAcceptedIcon className="text-neutral-500" /> Mark
                          as Accepted
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                          <MarkDeclinedIcon className="text-neutral-500" /> Mark
                          as Declined
                        </DropdownMenuItem>
                        <div className="bg-neutral-1100/6 my-1 h-px" />
                        <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                          <MailIcon className="text-neutral-500!" /> Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-1100/6 flex cursor-pointer gap-2">
                          <PrintIcon className="text-neutral-500" /> Print
                        </DropdownMenuItem>
                        <div className="bg-neutral-1100/6 my-1 h-px" />
                        <DropdownMenuItem className="flex cursor-pointer gap-2 pt-2 text-red-700 hover:bg-red-100">
                          <DropdownTrashIcon className="text-red-500" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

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
