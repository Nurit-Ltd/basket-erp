import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import { useMemo, useState } from "react";

const CustomersFilter = ({
  onClose,
  filters,
  onFiltersChange,
  customers = [],
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Extract unique values from customers data
  const uniqueTags = useMemo(() => {
    const tags = new Set();
    customers.forEach((c) => c.tags?.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [customers]);

  const uniqueCreators = useMemo(() => {
    // Simulated creators - in real app this would come from data
    return ["John Doe", "Jane Smith", "Mike Johnson"];
  }, []);

  const updateLocalFilter = (key, value) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (key, value) => {
    setLocalFilters((prev) => {
      const current = prev[key] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: updated };
    });
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const handleCancel = () => {
    setLocalFilters(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters = {
      types: [],
      statuses: [],
      dateRange: { from: undefined, to: undefined },
      createdBy: "",
      tags: [],
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const formatDateRange = () => {
    if (localFilters.dateRange?.from && localFilters.dateRange?.to) {
      return `${format(localFilters.dateRange.from, "dd MMM, yyyy")} - ${format(localFilters.dateRange.to, "dd MMM, yyyy")}`;
    }
    if (localFilters.dateRange?.from) {
      return format(localFilters.dateRange.from, "dd MMM, yyyy");
    }
    return `DD MMM, YYYY \u00A0 \u00A0 - \u00A0 \u00A0 DD MMM, YYYY`;
  };

  return (
    <div className="flex w-108 flex-col bg-neutral-100">
      {/* Header */}

      <div className="sticky top-0 left-0 z-20 flex shrink-0 items-center justify-between bg-neutral-100 py-1 pr-1 pl-4">
        <span className="text-neutral-1100 text-sm font-bold tracking-[0.02em]">
          Filter
        </span>
        <Button
          onClick={onClose}
          className="hover:border-neutral-1100/31 hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 border border-transparent bg-transparent duration-200 ease-out"
        >
          <X size={20} />
        </Button>
      </div>

      {/* Filter Contents */}

      <div className="space-y-4 rounded-t-lg bg-white px-3 py-4">
        {/* Customers Type */}

        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Customer Type
          </span>
          <div className="mt-1 flex items-center gap-1">
            <CheckboxWithLabel
              label="Individual"
              checked={localFilters.types?.includes("Individual")}
              onCheckedChange={() => toggleArrayFilter("types", "Individual")}
            />
            <CheckboxWithLabel
              label="Business"
              checked={localFilters.types?.includes("Business")}
              onCheckedChange={() => toggleArrayFilter("types", "Business")}
            />
          </div>
        </div>

        {/* Divider */}
        <hr className="border-neutral-1100/6" />

        {/* Customers Status */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Status</span>

          <div className="mt-1 flex items-center gap-3">
            <CheckboxWithLabel
              label="Active"
              statusColor="bg-green-600"
              checked={localFilters.statuses?.includes("Active")}
              onCheckedChange={() => toggleArrayFilter("statuses", "Active")}
            />
            <CheckboxWithLabel
              label="Inactive"
              statusColor="bg-neutral-500"
              checked={localFilters.statuses?.includes("Inactive")}
              onCheckedChange={() => toggleArrayFilter("statuses", "Inactive")}
            />
            <CheckboxWithLabel
              label="Blocked"
              statusColor="bg-red-600"
              checked={localFilters.statuses?.includes("Blocked")}
              onCheckedChange={() => toggleArrayFilter("statuses", "Blocked")}
            />
            <CheckboxWithLabel
              label="Overdue"
              statusColor="bg-yellow-400"
              checked={localFilters.statuses?.includes("Overdue")}
              onCheckedChange={() => toggleArrayFilter("statuses", "Overdue")}
            />
          </div>
        </div>

        {/* Divider */}
        <hr className="border-neutral-1100/6" />

        {/* Created Date */}

        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Created Date
          </span>
          <div className="mt-1">
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger variant="primary">
                <span
                  className={
                    localFilters.dateRange?.from
                      ? "text-neutral-1100"
                      : "text-neutral-500"
                  }
                >
                  {formatDateRange()}
                </span>

                {localFilters.dateRange?.from && (
                  <span
                    className="absolute top-1/2 right-8 flex size-6! h-fit w-fit -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-red-500 hover:bg-red-100 hover:text-red-700"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      updateLocalFilter("dateRange", null);
                    }}
                  >
                    <X className="size-5" />
                  </span>
                )}
                <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
                  <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                </div>
              </PopoverTrigger>
              <PopoverContent
                className="pop-shadow-sm border-neutral-1100/6 w-auto rounded-lg border-4 bg-white p-0"
                align="start"
                side="auto"
              >
                <Calendar
                  mode="range"
                  selected={localFilters.dateRange}
                  onSelect={(range) => updateLocalFilter("dateRange", range)}
                  numberOfMonths={2}
                  variant="primary"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-neutral-1100/6" />

        {/* Created By */}

        <div>
          <span className="text-sm font-medium tracking-[0.02em]">
            Created By
          </span>

          <div className="mt-1">
            <Select
              value={localFilters.createdBy || ""}
              onValueChange={(value) => updateLocalFilter("createdBy", value)}
            >
              <SelectTrigger variant="primary" size="sm">
                <SelectValue placeholder="Select an user" />
              </SelectTrigger>
              <SelectContent variant="primary">
                {uniqueCreators.map((creator) => (
                  <SelectItem key={creator} value={creator}>
                    {creator}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-neutral-1100/6" />

        {/* Tags */}
        <div>
          <span className="text-sm font-medium tracking-[0.02em]">Tags</span>

          <div className="mt-1 flex flex-wrap items-center gap-1">
            {uniqueTags.map((tag) => (
              <CheckboxWithLabel
                key={tag}
                label={tag}
                variant="tag"
                checked={localFilters.tags?.includes(tag)}
                onCheckedChange={() => toggleArrayFilter("tags", tag)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}

      <div className="sticky bottom-0 left-0 shrink-0 space-y-4 bg-white px-3 py-4">
        <hr className="border-neutral-1100/6" />

        <div className="flex justify-between gap-1">
          {localFilters.types?.length > 0 ||
          localFilters.statuses?.length > 0 ||
          localFilters.dateRange?.from ||
          localFilters.createdBy ||
          localFilters.tags?.length > 0 ? (
            <Button
              variant="secondaryLink"
              className="font-semibold"
              onClick={handleReset}
            >
              Reset Filter
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="secondaryCustom"
              onClick={handleCancel}
              className="px-6"
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={handleApply} className="px-3">
              Apply Filter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersFilter;
