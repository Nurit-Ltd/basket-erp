"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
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

const TableActionBar = ({
  // Search props
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search",
  // Filter props
  isFilterOpen,
  onFilterOpenChange,
  filterContent,
  activeFilters = [],
  onRemoveActiveFilter,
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
  const [isSticky, setIsSticky] = useState(false);
  const [fillerStyle, setFillerStyle] = useState({
    height: 0,
    top: 110,
    left: 0,
    width: "100%",
  });
  const sentinelRef = useRef(null);
  const filterContentRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        setIsScrollable(scrollWidth > clientWidth);
      }
    };

    checkScrollable();
    window.addEventListener("resize", checkScrollable);

    return () => window.removeEventListener("resize", checkScrollable);
  }, [activeFilters]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = x - startX;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handlePointerDownOutside = (event) => {
    if (event.defaultPrevented) return;

    const openPopups = Array.from(
      document.querySelectorAll('[data-state="open"]'),
    );

    const isAnotherPopupOpen = openPopups.some((popup) => {
      if (
        filterContentRef.current &&
        (filterContentRef.current === popup ||
          filterContentRef.current.contains(popup))
      ) {
        return false;
      }
      if (popup.getAttribute("role") === "tooltip") return false;
      if (popup.tagName === "BUTTON") return false;
      return true;
    });

    if (isAnotherPopupOpen) {
      event.preventDefault();
    }
  };

  useEffect(() => {
    const getScrollParent = (node) => {
      if (!node) return null;
      if (node === document.body || node === document.documentElement) {
        return window;
      }
      const overflowY = window.getComputedStyle(node).overflowY;
      if (overflowY === "scroll" || overflowY === "auto") {
        return node;
      }
      return getScrollParent(node.parentNode);
    };

    const scrollParent = getScrollParent(sentinelRef.current) || window;

    const handleScroll = () => {
      if (sentinelRef.current) {
        const sentinelRect = sentinelRef.current.getBoundingClientRect();
        let containerTop = 0;

        if (scrollParent !== window && scrollParent instanceof Element) {
          containerTop = scrollParent.getBoundingClientRect().top;
        }

        // Calculate top relative to the scrolling container
        const relativeTop = sentinelRect.top - containerTop;
        const threshold = 110;

        // Calculate dynamic height based on scroll past threshold
        const calculatedHeight = Math.max(
          0,
          Math.min(110, threshold - relativeTop),
        );

        requestAnimationFrame(() => {
          setFillerStyle({
            height: calculatedHeight,
            top: containerTop + 110,
            left: sentinelRect.left,
            width: sentinelRect.width,
          });
          setIsSticky(relativeTop < threshold);
        });
      }
    };

    scrollParent.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => scrollParent.removeEventListener("scroll", handleScroll);
  }, [hasSelection]);

  const stickyClass = isSticky ? "sticky top-[110px] z-40 " : "";

  const fillerDiv = (
    <div className="sticky top-0 z-20 h-0 w-full overflow-visible">
      <div
        className="fixed bg-neutral-100 transition-none"
        style={{
          height: `${fillerStyle.height}px`,
          top: `${fillerStyle.top}px`,
          left: `${fillerStyle.left}px`,
          width: `${fillerStyle.width}px`,
          transform: "translateY(-100%)",
        }}
      />
    </div>
  );

  if (!hasSelection) {
    return (
      <>
        <div ref={sentinelRef} className="h-px w-full bg-transparent" />

        {fillerDiv}
        <div className="grid"></div>
        <div
          className={cn(
            "z-10 flex w-full items-center justify-between gap-2 bg-neutral-100 py-2",
            stickyClass,
          )}
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <form
              className="relative shrink-0"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                variant="primary"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pr-9 pl-3"
              />
              <Button className="absolute top-1 right-1 bottom-1 h-6 w-6 rounded-xs bg-neutral-100 px-0 py-0">
                <Search size={16} />
              </Button>
            </form>
            <span className="bg-neutral-1100/6 h-6 w-px shrink-0" />

            {/* Active filters */}
            {activeFilters.length > 0 && (
              <>
                <div
                  ref={scrollContainerRef}
                  className={cn(
                    "scrollbar-hide flex max-w-full gap-1 overflow-x-auto *:shrink-0",
                    isScrollable &&
                      (isDragging ? "cursor-grabbing" : "cursor-grab"),
                  )}
                  onMouseDown={isScrollable ? handleMouseDown : undefined}
                  onMouseLeave={isScrollable ? handleMouseLeave : undefined}
                  onMouseUp={isScrollable ? handleMouseUp : undefined}
                  onMouseMove={isScrollable ? handleMouseMove : undefined}
                >
                  {activeFilters.map((filter) => (
                    <div
                      key={filter.id}
                      className="border-neutral-1100/6 text-neutral-1100 flex items-center gap-2 rounded-sm border py-0.75 pr-0.75 pl-3 text-sm leading-none font-semibold select-none"
                    >
                      <div className="flex items-center gap-1">
                        <span className="font-normal">{filter.label}</span>
                        {filter.isCount ? (
                          <>
                            <span className="bg-neutral-1100/3 font-archivo rounded-sm px-1 py-0.5">
                              {filter.count}
                            </span>
                            <span className="text-neutral-500">Selected</span>
                          </>
                        ) : (
                          filter.value
                        )}
                      </div>
                      <Button
                        size="small"
                        className="h-6 w-6 rounded-xs bg-transparent text-red-700 hover:bg-red-100"
                        onClick={() =>
                          onRemoveActiveFilter && onRemoveActiveFilter(filter)
                        }
                      >
                        <X size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
                <span className="bg-neutral-1100/6 h-6 w-px shrink-0" />
              </>
            )}

            <DropdownMenu open={isFilterOpen} onOpenChange={onFilterOpenChange}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="primaryOutline"
                  icon={<Funnel size={16} />}
                  iconPosition="left"
                  className="shrink-0"
                >
                  {" "}
                  {activeFilters.length > 0 ? "Edit Filter" : "Filter"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                ref={filterContentRef}
                onPointerDownOutside={handlePointerDownOutside}
                align="start"
                className="border-neutral-1100/6 pop-shadow-sm scrollbar-hide h-auto w-auto rounded-lg border-4 bg-transparent p-0 outline-none"
              >
                {filterContent}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {showAddNew && addNewHref && (
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              iconPosition="left"
              onClick={() => (window.location.href = addNewHref)}
              className="px-3 tracking-[0.02em]"
            >
              {addNewLabel}
            </Button>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <div ref={sentinelRef} className="h-px w-full bg-transparent" />

      {fillerDiv}

      <div
        className={cn(
          "z-10 flex w-full items-center justify-between gap-2 bg-neutral-100 py-2",
          stickyClass,
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Button
              variant="secondaryOutline"
              onClick={onChangeStatus}
              className="px-3"
            >
              Change Status
            </Button>
            <div className="border-neutral-1100/14 *:hover:bg-neutral-1100/6 *:border-neutral-1100/14 flex h-8 overflow-hidden rounded-sm border *:*:h-auto *:h-full *:*:w-4 *:w-8 *:rounded-none *:text-purple-950 **:duration-300 *:not-last:border-r *:hover:text-purple-700">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={onTagClick}>
                    <TagIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-neutral-1100 text-white">
                  <p>Add tag</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button>
                    <Download />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-neutral-1100 text-white">
                  <p>Download</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button>
                    <MessageCircle />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-neutral-1100 text-white">
                  <p>Message</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button>
                    <Mail />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="bg-neutral-1100 text-white">
                  <p>Email</p>
                </TooltipContent>
              </Tooltip>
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
    </>
  );
};

export default TableActionBar;
