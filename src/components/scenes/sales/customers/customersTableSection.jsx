"use client";

import {
  ArrowSwapIcon,
  DropdownEditIcon,
  DropdownMailIcon,
  DropdownTrashIcon,
} from "@/components/shared/svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import {
  Download,
  EllipsisVertical,
  Funnel,
  Mail,
  MessageCircle,
  Plus,
  Search,
  TagIcon,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CustomersTableSection = () => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSelection = (id) => {
    setSelectedCustomers((prev) =>
      prev.includes(id)
        ? prev.filter((customerId) => customerId !== id)
        : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    if (!searchQuery) return customersData;
    const normalizedQuery = searchQuery.toLowerCase();
    return customersData.filter(
      (customer) =>
        customer.Id.toLowerCase().includes(normalizedQuery) ||
        customer.name.toLowerCase().includes(normalizedQuery) ||
        customer.email.toLowerCase().includes(normalizedQuery) ||
        customer.phone.toLowerCase().includes(normalizedQuery),
    );
  }, [searchQuery]);

  const allSelected = useMemo(
    () =>
      filtered.length > 0 &&
      filtered.every((customer) => selectedCustomers.includes(customer.Id)),
    [filtered, selectedCustomers],
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filtered.map((customer) => customer.Id));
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

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && selectedCustomers.length > 0) {
        setSelectedCustomers([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCustomers.length]);

  return (
    <div className="px-5">
      {/* Action bar */}

      <div>
        {selectedCustomers.length === 0 ? (
          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex items-center gap-3">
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
              <span className="bg-neutral-1100/6 h-6 w-px" />
              <Button className="font-archivo hover:bg-neutral-1100/14 bg-neutral-1100/3 h-8 gap-1 rounded-sm px-5 py-2 font-semibold duration-300">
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
        ) : (
          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <Button className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300 hover:bg-neutral-200/6">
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
              <Button className="rounded-none bg-transparent !px-0 pl-0 text-red-700 hover:bg-transparent">
                <Trash2 />{" "}
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                  Delete
                </span>
              </Button>
              <span className="bg-neutral-1100/6 h-6 w-px" />
              <div className="font-archivo text-neutral-1100 flex items-center gap-1 tracking-[0.02em]">
                <div className="flex h-6 items-center justify-center rounded-full bg-purple-200 px-1.5 text-xs">
                  {selectedCustomers.length}
                </div>{" "}
                <span className="text-sm leading-none">Selected</span>
              </div>
            </div>
            <Button
              className="rounded-none bg-transparent !px-0 pl-0 text-red-700 hover:bg-transparent"
              onClick={() => setSelectedCustomers([])}
            >
              <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                Esc
              </span>
              <X />
            </Button>
          </div>
        )}
      </div>

      {/* Customers Table */}

      <div className="mt-4 overflow-hidden">
        <Table className="font-archivo">
          <TableHeader className="flex flex-col">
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

          <TableBody className="flex flex-col gap-0.5 pt-1">
            {filtered.map((customer) => (
              <TableRow
                key={customer.Id}
                className={`group hover:bg-neutral-250 cursor-pointer rounded-md border-none transition-all duration-300 ${selectedCustomers.includes(customer.Id) ? " bg-purple-100" : "bg-transparent"}`}
              >
                <TableCell className="w-12 px-2 py-4">
                  <Checkbox
                    checked={selectedCustomers.includes(customer.Id)}
                    onChange={() => toggleSelection(customer.Id)}
                    className="border-neutral-450 relative h-4 w-4 cursor-pointer rounded before:absolute before:top-1/2 before:left-1/2 before:z-0 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10"
                  />
                </TableCell>

                <TableCell className="min-w-32 px-2 py-4">
                  <span className="text-sm font-semibold text-purple-700">
                    {truncateId(customer.Id)}
                  </span>
                </TableCell>

                <TableCell className="min-w-60 px-2 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-purple-700">
                      {customer.name}
                    </span>
                    <span className="text-[10px] font-medium text-neutral-700 uppercase">
                      {customer.type}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="min-w-50 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">
                    {customer.phone}
                  </span>
                </TableCell>

                <TableCell className="min-w-60 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">
                    {customer.email}
                  </span>
                </TableCell>

                <TableCell className="min-w-50 px-2 py-4">
                  <Badge
                    className={`flex w-fit items-center gap-1 rounded-sm border-0 px-2 py-1 text-sm shadow-none ${statusBadge(customer.status)}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-sm ${statusDot(customer.status)}`}
                    />
                    {customer.status}
                  </Badge>
                </TableCell>

                <TableCell className="min-w-40 px-2 py-4">
                  <span className="text-neutral-1100 text-sm">
                    {customer.source}
                  </span>
                </TableCell>

                <TableCell className="text-neutral-1100 min-w-60 py-4 pr-12 text-right text-base">
                  {customer.totalReceivablesAmount}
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
                        className="border-neutral-250 w-50 border-4 bg-white text-sm font-semibold **:hover:bg-purple-100"
                      >
                        <DropdownMenuItem className="group">
                          <DropdownEditIcon className="group-hover:text-purple-700" />{" "}
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group">
                          <DropdownMailIcon className="group-hover:[&_path]:fill-purple-700" />{" "}
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group">
                          <DropdownMailIcon className="group-hover:[&_path]:fill-purple-700" />{" "}
                          Send SMS
                        </DropdownMenuItem>
                        <DropdownMenuItem className="group">
                          <DropdownTrashIcon className="group-hover:[&_path]:fill-purple-700" />{" "}
                          Delete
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
