"use client";

import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Funnel, Plus, Search, EllipsisVertical } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowSwapIcon,
  DropdownEditIcon,
  DropdownMailIcon,
  DropdownPrintIcon,
  DropdownTrashIcon,
} from "@/components/shared/svg";
import { customersData } from "@/data/customers.data";

const CustomersTableSection = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSelection = (id) => {
    setSelectedCustomers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    if (!searchQuery) return customersData;
    const q = searchQuery.toLowerCase();
    return customersData.filter(
      (c) =>
        c.Id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((c) => selectedCustomers.includes(c.Id)),
    [filtered, selectedCustomers],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filtered.map((c) => c.Id));
    }
  };

  const truncateId = (id) => (id?.length > 12 ? id.slice(0, 12) + "..." : id);

  const statusBadge = (status) => {
    if (status === "Active") return "bg-green-100 text-green-800";
    if (status === "Inactive") return "bg-neutral-200/6 text-neutral-700";
    if (status === "Overdue") return "bg-yellow-100 text-yellow-800";
    if (status === "Blocked") return "bg-red-100 text-red-800";
    return "bg-neutral-150 text-neutral-900";
  };

  const statusDot = (status) => {
    if (status === "Active") return "bg-green-600";
    if (status === "Inactive") return "bg-neutral-500";
    if (status === "Overdue") return "bg-yellow-400";
    if (status === "Blocked") return "bg-red-600";
    return "bg-neutral-700";
  };

  return (
    <div className="px-5">
      {/* Search, Filter & Add Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {/* Search */}

          <form className="relative" onSubmit={(e) => e.preventDefault()}>
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="font-archivo text-neutral-1100 h-8 w-full max-w-[200px] rounded-sm border border-neutral-200/6 bg-white pr-9 text-sm tracking-[0.02em] placeholder:text-neutral-500 focus:ring-1 focus:ring-purple-900"
            />

            <Button className="absolute top-1 right-1 bottom-1 h-6 w-6 rounded-xs bg-neutral-100 px-0 py-0">
              <Search size={16} />
            </Button>
          </form>

          {/* Divider */}
          <span className="h-6 w-px bg-neutral-200/6" />

          <Button className="font-archivo h-8 gap-1 rounded-sm bg-neutral-100/3 px-5 py-2 font-semibold duration-300 hover:bg-neutral-300/14">
            <Funnel size={16} />{" "}
            <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
              Filter
            </span>
          </Button>
        </div>

        <Button className="font-archivo h-8 rounded-sm bg-purple-800 px-3 py-2 text-sm tracking-[0.02em] text-white duration-300 hover:bg-purple-900">
          <span className="flex items-center gap-1">
            <Plus size={16} />
            <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
              Add New
            </span>
          </span>
        </Button>
      </div>

      {/* Customers Table */}

      <div className="mt-4 hidden overflow-hidden md:block">
        <Table className="font-archivo">
          <TableHeader>
            <TableRow className="border-b border-[rgba(9,30,66,0.06)] bg-transparent">
              <TableHead className="w-12 px-2 py-1">
                <Checkbox
                  checked={allSelected}
                  onChange={toggleAll}
                  className="border-neutral-450 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                />
              </TableHead>
              {[
                { label: "ID #", min: "min-w-32", type: "newestOldest" },
                { label: "Customer", min: "min-w-60", type: "alpha" },
                { label: "Mobile", min: "min-w-50", type: "alpha" },
                { label: "Email", min: "min-w-60", type: "alpha" },
                { label: "Status", min: "min-w-50", type: "status" },
                { label: "Source", min: "min-w-40", type: "alpha" },
                {
                  label: "Receivables",
                  min: "min-w-60",
                  right: true,
                  type: "highLow",
                },
              ].map((col) => {
                let items = [];
                if (col.type === "newestOldest")
                  items = ["Newest First", "Oldest First"];
                else if (col.type === "status")
                  items = ["Priority Based", "Alphabetical", "Remove Sorting"];
                else if (col.type === "highLow")
                  items = ["High to Low", "Low to High"];
                else if (col.type === "alpha") items = ["A to Z", "Z to A"];

                return (
                  <TableHead
                    key={col.label}
                    className={`${col.min} group px-2 py-1`}
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <div
                          className={`group/data flex items-center gap-1 rounded py-1 pr-0 pl-2 hover:bg-purple-100 data-[state=open]:bg-purple-100 ${col.right ? "justify-end" : ""}`}
                        >
                          <span
                            className={`text-xs font-semibold text-neutral-700 ${col.right ? "text-right" : "flex-1"}`}
                          >
                            {col.label}
                          </span>
                          <Button
                            variant="ghost"
                            className="mr-1 h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100 group-data-[state=open]:opacity-100 hover:bg-purple-200"
                          >
                            <ArrowSwapIcon />
                          </Button>
                        </div>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="border bg-white text-xs font-semibold"
                      >
                        {items.map((item) => (
                          <DropdownMenuItem key={item}>{item}</DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                );
              })}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.map((c) => (
              <TableRow
                key={c.Id}
                className="group hover:bg-neutral-250 cursor-pointer border-none transition-colors"
              >
                <TableCell className="w-12 px-2 py-4">
                  <Checkbox
                    checked={selectedCustomers.includes(c.Id)}
                    onChange={() => toggleSelection(c.Id)}
                    className="border-neutral-450 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                  />
                </TableCell>

                <TableCell className="min-w-32 px-2 py-4">
                  <span className="text-sm font-semibold text-purple-700">
                    {truncateId(c.Id)}
                  </span>
                </TableCell>

                <TableCell className="min-w-60 px-2 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-purple-700">
                      {c.name}
                    </span>
                    <span className="text-[10px] font-medium text-neutral-700 capitalize">
                      {c.type}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="min-w-50 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">{c.phone}</span>
                </TableCell>

                <TableCell className="min-w-60 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">{c.email}</span>
                </TableCell>

                <TableCell className="min-w-50 px-2 py-4">
                  <Badge
                    className={`flex w-fit items-center gap-1 rounded-sm border-0 px-2 py-1 text-xs shadow-none ${statusBadge(c.status)}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-sm ${statusDot(c.status)}`}
                    />
                    {c.status}
                  </Badge>
                </TableCell>

                <TableCell className="min-w-40 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">{c.source}</span>
                </TableCell>

                <TableCell className="min-w-60 py-4 pr-12 text-right">
                  {c.totalReceivablesAmount}
                </TableCell>
                <TableCell className="w-12 px-2 py-4">
                  <div className="opacity-0 transition-opacity group-hover:opacity-100">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full bg-purple-800"
                        >
                          <EllipsisVertical className="h-4 w-4 text-white" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="border-neutral-250 w-50 border-4 bg-white text-sm font-semibold"
                      >
                        <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                          <DropdownEditIcon /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                          <DropdownMailIcon /> Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                          <DropdownPrintIcon /> Print
                        </DropdownMenuItem>
                        <DropdownMenuItem className="hover:bg-neutral-250 flex cursor-pointer gap-2">
                          <DropdownTrashIcon /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CustomersTableSection;
