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
import { format } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";

import AddTagModal from "@/components/shared/add-tag-modal";
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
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
import TableActionBar from "@/components/shared/tableActionBar";
import TablePagination from "@/components/shared/tablePagination";

import ChangeStatusModal from "@/components/shared/changeStatusModal";
import ModalBase from "@/components/shared/modalBase";
import { cn } from "@/lib/utils";
import OrderDetailsModal from "./order-details-modal";
import OrdersFilter from "./orders-filter";

const OrdersTableSection = () => {
  const [selected, setSelected] = useState([]);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const tableRef = useRef(null);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    status: {},
    channel: {},
    orderDate: { from: null, to: null },
    courier: "",
    cod: false,
    salesPerson: "",
    itemsIncluding: "",
  });
  const [sortConfig, setSortConfig] = useState({
    column: null,
    direction: null,
  });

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

    const selectedChannels = Object.keys(filters.channel).filter(
      (k) => filters.channel[k],
    );
    if (selectedChannels.length > 0) {
      active.push({
        id: "channel",
        label: "Channel",
        isCount: true,
        count: selectedChannels.length,
      });
    }

    if (filters.orderDate?.from) {
      active.push({
        id: "orderDate",
        label: "Order Date",
        value: (
          <>
            <span className="font-normal text-neutral-500">from</span>
            {format(filters.orderDate.from, "dd MMM, yyyy")}
            <span className="font-normal text-neutral-500">to</span>
            {filters.orderDate.to
              ? format(filters.orderDate.to, "dd MMM, yyyy")
              : "..."}
          </>
        ),
        isCount: false,
      });
    }

    if (filters.courier) {
      active.push({
        id: "courier",
        label: "Courier",
        value: filters.courier,
        isCount: false,
      });
    }

    if (filters.cod) {
      active.push({
        id: "cod",
        label: "COD",
        value: "Yes",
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

    if (filters.itemsIncluding) {
      active.push({
        id: "itemsIncluding",
        label: "Items Including",
        value: filters.itemsIncluding,
        isCount: false,
      });
    }

    return active;
  }, [filters]);

  const handleRemoveActiveFilter = (filter) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (filter.id === "status") newFilters.status = {};
      if (filter.id === "channel") newFilters.channel = {};
      if (filter.id === "orderDate")
        newFilters.orderDate = { from: null, to: null };
      if (filter.id === "courier") newFilters.courier = "";
      if (filter.id === "cod") newFilters.cod = false;
      if (filter.id === "salesPerson") newFilters.salesPerson = "";
      if (filter.id === "itemsIncluding") newFilters.itemsIncluding = "";
      return newFilters;
    });
  };

  // Apply filters
  const filteredOrders = useMemo(() => {
    let result = ordersData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (o) =>
          o.id?.toLowerCase().includes(query) ||
          o.customer?.toLowerCase().includes(query) ||
          o.phone?.toLowerCase().includes(query),
      );
    }

    // Status filter
    const selectedStatuses = Object.keys(filters.status).filter(
      (key) => filters.status[key],
    );
    if (selectedStatuses.length > 0) {
      result = result.filter((o) =>
        o.statuses?.some((s) => selectedStatuses.includes(s.toLowerCase())),
      );
    }

    // Channel filter
    const selectedChannels = Object.keys(filters.channel).filter(
      (key) => filters.channel[key],
    );
    if (selectedChannels.length > 0) {
      result = result.filter((o) =>
        selectedChannels.some((ch) =>
          o.platform?.toLowerCase().includes(ch.toLowerCase()),
        ),
      );
    }

    // Order Date filter
    if (filters.orderDate?.from) {
      const fromDate = new Date(filters.orderDate.from);
      fromDate.setHours(0, 0, 0, 0);
      result = result.filter((o) => {
        const oDate = new Date(o.date);
        return oDate >= fromDate;
      });
    }
    if (filters.orderDate?.to) {
      const toDate = new Date(filters.orderDate.to);
      toDate.setHours(23, 59, 59, 999);
      result = result.filter((o) => {
        const oDate = new Date(o.date);
        return oDate <= toDate;
      });
    }

    // Courier filter
    if (filters.courier) {
      result = result.filter((o) => o.shipping === filters.courier);
    }

    // COD filter
    if (filters.cod) {
      result = result.filter((o) =>
        o.paymentMethod?.toLowerCase().includes("cod"),
      );
    }

    // Sales Person filter
    if (filters.salesPerson) {
      result = result.filter((o) => o.salesPerson === filters.salesPerson);
    }

    // Items Including filter
    if (filters.itemsIncluding) {
      result = result.filter((o) => o.items?.includes(filters.itemsIncluding));
    }

    return result;
  }, [searchQuery, filters]);

  const sortedOrders = useMemo(() => {
    if (!sortConfig.column || !sortConfig.direction) return filteredOrders;

    return [...filteredOrders].sort((a, b) => {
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

        case "channel":
          aVal = a.platform.toLowerCase();
          bVal = b.platform.toLowerCase();
          if (sortConfig.direction === "asc") return aVal.localeCompare(bVal);
          return bVal.localeCompare(aVal);

        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          if (sortConfig.direction === "newest") return bVal - aVal;
          return aVal - bVal;

        case "status":
          const statusPriority = {
            pending: 1,
            accepted: 2,
            declined: 3,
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

        case "amount":
          aVal = Number(a.amount);
          bVal = Number(b.amount);
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "paid":
          aVal = Number(a.paid.replace(/[^0-9.-]/g, ""));
          bVal = Number(b.paid.replace(/[^0-9.-]/g, ""));
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "due":
          aVal = Number(a.due.replace(/[^0-9.-]/g, ""));
          bVal = Number(b.due.replace(/[^0-9.-]/g, ""));
          if (sortConfig.direction === "desc") return bVal - aVal;
          return aVal - bVal;

        case "courier":
          aVal = a.shipping.toLowerCase();
          bVal = b.shipping.toLowerCase();
          if (sortConfig.direction === "newest")
            return bVal.localeCompare(aVal);
          return aVal.localeCompare(bVal);

        default:
          return 0;
      }
    });
  }, [filteredOrders, sortConfig]);

  const totalItems = sortedOrders.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = sortedOrders.slice(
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
      case "channel":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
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
      case "courier":
        return [
          { label: "Newest First", value: "newest" },
          { label: "Oldest First", value: "oldest" },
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
            <OrdersFilter
              onClose={() => setIsFilterOpen(false)}
              filters={filters}
              onFiltersChange={setFilters}
            />
          }
          addNewHref="/sales/orders/new-orders"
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
                  { label: "ID #", column: "id" },
                  { label: "Customer", column: "customer" },
                  { label: "Channel", column: "channel" },
                  { label: "Order Date", column: "date" },
                  { label: "Status", column: "status" },
                  { label: "Amount", column: "amount", right: true },
                  { label: "Paid", column: "paid", right: true },
                  { label: "Due", column: "due", right: true },
                  { label: "Courier", column: "courier" },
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
                      className={cn(
                        "w-12 overflow-visible rounded-l-md",
                        isSelected && "bg-purple-100",
                      )}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CheckboxWithLabel
                        checked={selected.includes(order.id)}
                        onCheckedChange={() => toggleOne(order.id)}
                      />
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-sm leading-none font-semibold text-purple-700 uppercase">
                        {order.id}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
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
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {order.platform}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <span className="text-neutral-1100 text-sm leading-none">
                        {order.date}
                      </span>
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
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
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      ${Number(order.amount).toLocaleString()}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {order.paid}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn(
                        "text-neutral-1100 pr-10 text-right text-base leading-none",
                        isSelected && "bg-purple-100",
                      )}
                    >
                      {order.due}
                    </TableCell>
                    <TableCell
                      variant="primary"
                      className={cn("pl-4", isSelected && "bg-purple-100")}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-purple-700">
                          {order.shipping}
                        </span>
                        <span className="bg-neutral-1100/3 flex items-center gap-1 rounded-sm px-1 py-1 text-[10px] text-neutral-700">
                          <CodIcon className="h-3 w-3 text-neutral-700" />
                          {order.paymentMethod}
                        </span>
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
