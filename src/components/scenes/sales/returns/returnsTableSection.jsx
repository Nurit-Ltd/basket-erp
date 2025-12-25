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
import { returnsTableData } from "@/data/returns-table-data";
import { useEffect, useRef, useState } from "react";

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
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import AddTagModal from "@/components/shared/add-tag-modal";

import RetunsFilter from "./returns-filter";
import ModalBase from "@/components/shared/modalBase";
import ReturnsDetailsModal from "./returns-details-modal";
import ChangeStatusModal from "@/components/shared/changeStatusModal";

const ReturnsTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleRowClick = (returnItem) => {
    setSelectedReturn(returnItem);
    setIsDetailsModalOpen(true);
  };

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleAll = (checked) => {
    if (checked) {
      setSelected(paginatedData.map((q) => q.id));
    } else {
      setSelected([]);
    }
  };

  const toggleOne = (id, checked) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  };

  const totalItems = returnsTableData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = returnsTableData.slice(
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
          <TableActionBar
            searchQuery={searchQuery}
            onSearchChange={(value) => {
              setSearchQuery(value);
              setCurrentPage(1);
            }}
            isFilterOpen={isFilterOpen}
            onFilterOpenChange={setIsFilterOpen}
            filterContent={
              <RetunsFilter onClose={() => setIsFilterOpen(false)} />
            }
            showAddNew={false}
            selectedCount={selected.length}
            onClearSelection={() => setSelected([])}
            onChangeStatus={() => setIsStatusModalOpen(true)}
            onTagClick={() => setIsTagModalOpen(true)}
            showDelete={false}
          />
        </div>

        <Table ref={tableRef} className="font-archivo overflow-hidden">
          <TableHeader className="flex flex-col">
            <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
              <TableHead className="w-12 px-2 py-1 align-middle">
                <Checkbox
                  checked={
                    paginatedData.length > 0 &&
                    selected.length === paginatedData.length
                  }
                  onCheckedChange={toggleAll}
                  className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                />
              </TableHead>
              {[
                { label: "ID #", min: "min-w-32" },
                { label: "From", min: "min-w-50" },
                { label: "Request Date", min: "min-w-45" },
                { label: "Invoice", min: "min-w-45" },
                { label: "Quantity", min: "min-w-45", right: true },
                { label: "Value", min: "min-w-45", right: true },
                { label: "Credit Note Amount", min: "min-w-45", right: true },
                { label: "Status", min: "min-w-45" },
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
            {paginatedData.map((returns) => {
              const isChecked = selected.includes(returns.id);
              return (
                <TableRow
                  key={returns.id}
                  onClick={() => handleRowClick(returns)}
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
                        toggleOne(returns.id, checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded"
                    />
                  </TableCell>
                  <TableCell className="min-w-32 px-4 py-4 align-middle">
                    <span className="block max-w-[12ch] truncate text-sm font-semibold text-purple-700 uppercase">
                      {returns.id}
                    </span>
                  </TableCell>
                  <TableCell className="min-w-50 px-4 py-4 align-middle">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-purple-700">
                        {returns.name}
                      </span>
                      <span className="text-xs font-medium tracking-wide text-neutral-700 uppercase">
                        {returns.customerId}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="min-w-45 px-4 py-4 align-middle">
                    <span className="text-neutral-1100 text-sm">
                      {returns.requestDate}
                    </span>
                  </TableCell>
                  <TableCell className="min-w-45 px-4 py-4 align-middle">
                    <span className="text-sm font-semibold text-purple-700">
                      {returns.invoice}
                    </span>
                  </TableCell>
                  <TableCell className="text-neutral-1100 min-w-40 px-7 py-4 text-right align-middle text-sm">
                    {returns.quantity}
                  </TableCell>
                  <TableCell className="text-neutral-1100 min-w-45 px-7 py-4 text-right align-middle text-base">
                    ${Number(returns.value).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-neutral-1100 min-w-45 px-7 py-4 text-right align-middle text-base">
                    {returns.creditNoteAmount}
                  </TableCell>
                  <TableCell className="min-w-45 py-4 pl-8.5 align-middle">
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
