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
import { ordersData } from "@/data/orders-table-data";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  ArrowSwapIcon,
  CodIcon,
  DropdownEditIcon,
  DropdownTrashIcon,
  EllipsisVertical,
  MailIcon,
  MarkAcceptedIcon,
  MarkDeclinedIcon,
  PrintIcon,
} from "@/components/shared/svg";
import TablePagination from "@/components/shared/tablePagination";
import TableActionBar from "@/components/shared/tableActionBar";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import AddTagModal from "@/components/shared/add-tag-modal";

import ModalBase from "@/components/shared/modalBase";
import OrderDetailsModal from "./order-details-modal";
import OrdersFilter from "./orders-filter";
import ChangeStatusModal from "@/components/shared/changeStatusModal";

const OrdersTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = ordersData.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = ordersData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const allSelected = useMemo(
    () =>
      paginatedOrders.length > 0 &&
      paginatedOrders.every((order) => selected.includes(order.id)),
    [paginatedOrders, selected],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(paginatedOrders.map((order) => order.id));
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

  const handleRowClick = (order) => {
    setSelectedOrder(order);
    setIsOrderDetailsOpen(true);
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
            <OrdersFilter onClose={() => setIsFilterOpen(false)} />
          }
          addNewHref="/sales/orders/new-orders"
          addNewLabel="Add New"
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
                  { label: "Customer" },
                  { label: "Channel" },
                  { label: "Order Date" },
                  { label: "Status" },
                  { label: "Amount", right: true },
                  { label: "Paid", right: true },
                  { label: "Due", right: true },
                  { label: "Courier" },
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
              {paginatedOrders.map((order) => {
                const isSelected = selected.includes(order.id);
                return (
                  <TableRow
                    key={order.id}
                    variant="primary"
                    onClick={() => handleRowClick(order)}
                  >
                    <TableCell
                      variant="primary"
                      className={`w-12 overflow-visible ${isSelected ? "bg-purple-100" : ""} rounded-l-md`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CheckboxWithLabel
                        checked={selected.includes(order.id)}
                        onCheckedChange={() => toggleOne(order.id)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {order.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm leading-none font-semibold text-purple-700">
                          {order.customer}
                        </span>
                        <span className="text-[10px] leading-none font-medium text-neutral-700 uppercase">
                          {order.phone}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {order.platform}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {order.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <div className="flex items-center gap-2">
                        {(Array.isArray(order.statuses)
                          ? order.statuses
                          : []
                        ).map((s) => (
                          <StatusBadge key={s} status={s} variant="order" />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`text-neutral-1100 text-right text-base leading-none ${isSelected ? "bg-purple-100" : ""}`}
                    >
                      ${Number(order.amount).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`text-neutral-1100 text-right text-base leading-none ${isSelected ? "bg-purple-100" : ""}`}
                    >
                      {order.paid}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={`text-neutral-1100 text-right text-base leading-none ${isSelected ? "bg-purple-100" : ""}`}
                    >
                      {order.due}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={isSelected ? "bg-purple-100" : ""}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-purple-700">
                          {order.shipping}
                        </span>
                        <span className="bg-neutral-1100/3 flex items-center gap-1 rounded-sm px-1 py-1 text-[10px] font-normal text-neutral-700">
                          <CodIcon className="h-3 w-3 text-neutral-700" />
                          {order.paymentMethod}
                        </span>
                      </div>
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
          isModalOpen={isOrderDetailsOpen}
          setIsModalOpen={setIsOrderDetailsOpen}
          alignX="right"
          alignY="top"
          from="right"
          maxWidth="max-w-210"
        >
          {({ close }) => (
            <OrderDetailsModal order={selectedOrder} onClose={close} />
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
            <ChangeStatusModal variant="orders" onClose={close} />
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

export default OrdersTableSection;
