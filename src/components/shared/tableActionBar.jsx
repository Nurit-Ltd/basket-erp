"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Download,
  Funnel,
  Mail,
  MessageCircle,
  Plus,
  Search,
  TagIcon,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";

const TableActionBar = ({
  // Search props
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search",
  // Filter props
  isFilterOpen,
  onFilterOpenChange,
  filterContent,
  // Add new props
  addNewHref,
  addNewLabel = "Add New",
  showAddNew = true,
  // Selection props
  selectedCount = 0,
  onClearSelection,
  onChangeStatus,
  onTagClick,
  onDeleteClick,
  showDelete = true,
  // Custom action buttons (for extending)
  customActions,
}) => {
  const hasSelection = selectedCount > 0;

  if (!hasSelection) {
    return (
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <form className="relative" onSubmit={(e) => e.preventDefault()}>
            <Input
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="font-archivo text-neutral-1100 h-8 w-full max-w-[200px] rounded-sm border border-neutral-200/6 bg-white pr-9 text-sm tracking-[0.02em] placeholder:text-neutral-500 focus:ring-1 focus:ring-purple-900"
            />
            <Button className="absolute top-1 right-1 bottom-1 h-6 w-6 rounded-xs bg-neutral-100 px-0 py-0">
              <Search size={16} />
            </Button>
          </form>
          <span className="bg-neutral-1100/6 h-6 w-px" />

          <DropdownMenu open={isFilterOpen} onOpenChange={onFilterOpenChange}>
            <DropdownMenuTrigger asChild>
              <Button className="font-archivo hover:bg-neutral-1100/14 bg-neutral-1100/3 h-8 gap-1 rounded-sm px-5! py-2 font-semibold duration-300">
                <Funnel size={16} />{" "}
                <span className="after:bg-neutral-1100 relative leading-[1.1em] after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="border-neutral-1100/6 pop-shadow-sm scrollbar-hide h-auto w-auto rounded-lg border-4 bg-transparent p-0 outline-none"
            >
              {filterContent}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {showAddNew && addNewHref && (
          <Link
            href={addNewHref}
            className="font-archivo h-8 rounded-sm bg-purple-800 px-3 py-2 text-sm tracking-[0.02em] text-white duration-300 hover:bg-purple-900"
          >
            <span className="flex items-center gap-1">
              <Plus size={16} />
              <span className="relative leading-[1.1em] after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
                {addNewLabel}
              </span>
            </span>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-between gap-2">
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          <Button
            onClick={onChangeStatus}
            className="font-archivo text-neutral-1100 hover:border-neutral-1100/31 border-neutral-1100/14 h-8 rounded-sm border bg-transparent px-3 py-2 text-sm tracking-[0.02em] duration-300 hover:bg-neutral-200/6"
          >
            <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
              Change Status
            </span>
          </Button>
          <div className="border-neutral-1100/14 *:hover:bg-neutral-1100/6 *:border-neutral-1100/14 flex h-8 overflow-hidden rounded-sm border *:*:h-auto *:h-full *:*:w-4 *:w-8 *:rounded-none *:text-purple-950 **:duration-300 *:not-last:border-r *:hover:text-purple-700">
            <Button onClick={onTagClick}>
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
        {showDelete && (
          <>
            <Button
              onClick={onDeleteClick}
              className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
            >
              <Trash2 />{" "}
              <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
                Delete
              </span>
            </Button>
            <span className="bg-neutral-1100/6 h-6 w-px" />
          </>
        )}
        {customActions}
        <div className="font-archivo text-neutral-1100 flex items-center gap-1 tracking-[0.02em]">
          <div className="flex h-6 items-center justify-center rounded-full bg-purple-200 px-1.5 text-xs">
            {selectedCount}
          </div>{" "}
          <span className="text-sm leading-none">Selected</span>
        </div>
      </div>
      <Button
        className="h-8 rounded-none bg-transparent px-0! pl-0 text-red-700 hover:bg-transparent"
        onClick={onClearSelection}
      >
        <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-red-700 after:content-['']">
          Esc
        </span>
        <X />
      </Button>
    </div>
  );
};

export default TableActionBar;
