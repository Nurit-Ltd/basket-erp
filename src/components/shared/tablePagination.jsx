"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  DoubleLeftIcon,
  DoubleRightIcon,
  LeftIcon,
  RightIcon,
  SidebarChevronDown,
} from "@/components/shared/svg";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PRESET_OPTIONS = [10, 25, 50, 100];

const TablePagination = ({
  totalItems,
  currentPage,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  tableRef,
}) => {
  const [inputValue, setInputValue] = useState(itemsPerPage.toString());
  const inputRef = useRef(null);

  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayedEnd =
    totalItems === 0 ? 0 : Math.min(totalItems, startIndex + itemsPerPage);

  useEffect(() => {
    setInputValue(itemsPerPage.toString());
  }, [itemsPerPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      scrollToTop();
    }
  };

  const scrollToTop = () => {
    if (tableRef?.current) {
      tableRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const applyItemsPerPage = () => {
    const value = parseInt(inputValue) || 25;
    const clampedValue = Math.max(1, Math.min(value, 500));
    onItemsPerPageChange(clampedValue);
    setInputValue(clampedValue.toString());
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") {
      applyItemsPerPage();
      inputRef.current?.blur();
    }
  };

  const handleInputBlur = () => {
    applyItemsPerPage();
  };

  const handlePresetSelect = (value) => {
    onItemsPerPageChange(value);
    setInputValue(value.toString());
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      if (currentPage <= 2) end = 4;
      if (currentPage >= totalPages - 1) start = totalPages - 3;
      if (start > 2) pages.push("ellipsis-start");
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages - 1) pages.push("ellipsis-end");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="sticky right-0 bottom-0 left-0 z-40 flex items-center justify-between gap-2 border-t border-[rgba(9,30,66,0.06)] bg-neutral-100 px-6 py-2 shadow-[0px_-24px_16px_0px_rgba(9,30,66,0.03),0px_-12px_8px_0px_rgba(9,30,66,0.03),0px_-6px_4px_0px_rgba(9,30,66,0.03)]">
      <div className="flex items-center gap-2">
        <span className="text-xs font-normal text-neutral-700">Show</span>
        <div className="flex h-8 w-20 items-center rounded border border-neutral-400/30 bg-white px-1">
          <Input
            ref={inputRef}
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            onBlur={handleInputBlur}
            className="text-neutral-1100 h-auto w-full border-0 p-0 text-center text-sm font-normal focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="bg-neutral-1100/3 cursor-pointer rounded p-1 hover:bg-neutral-200">
                <SidebarChevronDown className="text-neutral-1100 h-4 w-4" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="pop-shadow-sm border-neutral-1100/6 text-neutral-1100 min-w-20 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold"
            >
              {PRESET_OPTIONS.map((option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => handlePresetSelect(option)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-sm duration-300",
                    itemsPerPage === option
                      ? "bg-purple-100"
                      : "hover:bg-purple-100",
                  )}
                >
                  <span>{option}</span>
                  {itemsPerPage === option && (
                    <Check className="h-4 w-4 text-purple-700" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <span className="text-xs font-normal text-neutral-700">per page</span>
      </div>

      <div className="flex-1 text-center">
        <span className="text-xs font-normal text-neutral-700">
          Showing
          <span className="text-neutral-1100 px-1 font-bold">
            {displayedStart}
          </span>
          to
          <span className="text-neutral-1100 px-1 font-bold">
            {displayedEnd}
          </span>
          from
          <span className="text-neutral-1100 px-1 font-bold">{totalItems}</span>
          results
        </span>
      </div>

      <div className="flex items-center gap-0.5">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
          className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
        >
          <DoubleLeftIcon className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="hover:bg-neutral-1100/3 text-neutral-1100 h-8 w-8 rounded-full disabled:opacity-50"
        >
          <LeftIcon className="h-5 w-5" />
        </Button>
        {getPageNumbers().map((page, index) => {
          if (page === "ellipsis-start" || page === "ellipsis-end") {
            return (
              <div
                key={`ellipsis-${index}`}
                className="flex h-8 items-center justify-center px-3.5"
              >
                <span className="text-sm font-semibold text-[#435886]">
                  ...
                </span>
              </div>
            );
          }
          const isActive = page === currentPage;
          return (
            <Button
              key={page}
              variant={isActive ? "secondary" : "default"}
              onClick={() => handlePageChange(page)}
              className={cn(
                "h-8 min-w-8 rounded border px-3 text-sm font-semibold transition-all duration-300",
                isActive
                  ? "text-neutral-1100 bg-neutral-1100/14 border-neutral-400/30"
                  : "text-neutral-1100 hover:bg-neutral-1100/6 border-transparent bg-transparent",
              )}
            >
              {page}
            </Button>
          );
        })}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="hover:bg-neutral-1100/3 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
        >
          <RightIcon className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="hover:bg-neutral-1100/3 h-8 w-8 rounded-full text-[#13084D] disabled:opacity-50"
        >
          <DoubleRightIcon className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default TablePagination;
