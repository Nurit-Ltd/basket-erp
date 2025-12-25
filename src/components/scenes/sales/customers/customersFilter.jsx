import { useState, useMemo } from "react";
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
import CheckboxWithLabel from "@/components/shared/checkboxWithLabel";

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

  const formatDateRange = () => {
    if (localFilters.dateRange?.from && localFilters.dateRange?.to) {
      return `${format(localFilters.dateRange.from, "dd MMM, yyyy")} - ${format(localFilters.dateRange.to, "dd MMM, yyyy")}`;
    }
    if (localFilters.dateRange?.from) {
      return format(localFilters.dateRange.from, "dd MMM, yyyy");
    }
    return "DD MMM, YYYY - DD MMM, YYYY";
  };

  return (
    <div className="w-108 bg-neutral-100">
      {/* Header */}

      <div className="sticky top-0 left-0 z-20 flex items-center justify-between bg-neutral-100 py-1 pr-1 pl-4">
        <span className="text-neutral-1100 text-sm font-bold tracking-[0.02em]">
          Filter
        </span>
        <Button
          onClick={onClose}
          className="hover:border-neutral-1100/31 hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 border border-transparent bg-transparent duration-300"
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
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-full items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isCalendarOpen ? "border-transparent shadow-[0_0_0_4px_#dfd8fd] ring-1 ring-purple-600" : ""}`}
                >
                  <span
                    className={
                      localFilters.dateRange?.from
                        ? "text-neutral-1100"
                        : "text-neutral-500"
                    }
                  >
                    {formatDateRange()}
                  </span>
                  <div className="absolute top-0.75 right-0.75 bottom-0.75 flex h-6.5 w-6.5 items-center justify-center rounded-xs bg-neutral-100">
                    <CalendarIcon className="text-neutral-1100 h-4 w-4" />
                  </div>
                </Button>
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
                  variant="purple"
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
              <SelectTrigger variant="purple" size="sm">
                <SelectValue placeholder="Select an user" />
              </SelectTrigger>
              <SelectContent variant="purple">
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

      <div className="lef-0 sticky bottom-0 z-10 space-y-4 bg-white px-3 py-4">
        <hr className="border-neutral-1100/6" />
        <div className="flex items-center justify-end gap-2">
          <Button
            onClick={handleCancel}
            className="bg-neutral-1100/3 text-neutral-1100 hover:ring-neutral-1100/6 rounded-sm px-6 text-sm font-semibold duration-300 hover:ring-1"
          >
            <span className="after:bg-neutral-1100 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:content-['']">
              Cancel
            </span>
          </Button>
          <Button
            onClick={handleApply}
            className="h-8 rounded-sm bg-purple-800 px-3 text-white duration-300 hover:bg-purple-900"
          >
            <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-3 after:bg-white after:content-['']">
              Apply Filter
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomersFilter;
