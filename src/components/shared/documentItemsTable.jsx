"use client";

import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Check, X } from "lucide-react";
import { ScanIcon, SidebarChevronDown } from "@/components/shared/svg";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { SixDotsIcon } from "@/components/shared/svgs";
import { taxRates } from "@/data/taxRates.data";

const DEFAULT_GRID_TEMPLATE_COLUMNS =
  "24px minmax(200px, 1fr) minmax(80px, 114px) minmax(80px, 114px) minmax(80px, 114px) minmax(80px, 114px) minmax(80px, 114px) 32px";

const DEFAULT_TAX_RATE =
  taxRates.find((r) => r.name === "Year 2026")?.rate || 0;

const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const cleanDecimalInput = (raw) => {
  const cleaned = String(raw ?? "").replace(/[^0-9.]/g, "");
  return cleaned.split(".").length > 2 ? cleaned.replace(/\.+$/, "") : cleaned;
};

const calculateRowTotal = (item) => {
  const quantity = toNumber(item?.quantity);
  const unitPrice = toNumber(item?.unitPrice);
  const discountValue = toNumber(item?.amount);
  const taxRate =
    item?.taxRate !== undefined ? toNumber(item.taxRate) : DEFAULT_TAX_RATE;

  let total = quantity * unitPrice;

  const taxType = item?.taxType || "%";
  if (taxType === "%") total += (total * taxRate) / 100;
  if (taxType === "$") total += taxRate;

  const discountType = item?.discount || "%";
  if (discountType === "%") total -= (total * discountValue) / 100;
  if (discountType === "$") total -= discountValue;

  return Math.max(0, total);
};

const SortableItemRow = ({ itemId, gridTemplateColumns, children }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: itemId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    gridTemplateColumns,
  };

  return children({ setNodeRef, style, attributes, listeners });
};

const DocumentItemsTable = ({
  title = "Item Table",
  items = [],
  setItems,
  itemOptions = [],
  onScanItem,
  gridTemplateColumns = DEFAULT_GRID_TEMPLATE_COLUMNS,
  activeDropdown,
  onDropdownOpen,
  onDropdownClose,
}) => {
  const [openRowId, setOpenRowId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const updateItem = (index, patch) => {
    setItems?.((prev) => {
      const next = [...(prev || [])];
      const current = next[index] || {};
      const updated = { ...current, ...patch };
      updated.total = calculateRowTotal(updated);
      next[index] = updated;
      return next;
    });
  };

  const removeRow = (id) => {
    setItems?.((prev) => (prev || []).filter((x) => x.id !== id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setItems?.((prev) => {
      const arr = [...(prev || [])];
      const oldIndex = arr.findIndex((x) => x.id === active.id);
      const newIndex = arr.findIndex((x) => x.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return arr;
      return arrayMove(arr, oldIndex, newIndex);
    });
  };

  const showRemoveButton = items.length > 1;
  const effectiveGridTemplateColumns = showRemoveButton
    ? gridTemplateColumns
    : gridTemplateColumns.replace(/\s\S+$/, ""); // Removes the last size definition (e.g. "32px")

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-neutral-1100 text-lg font-semibold">{title}</h3>
        <div className="flex items-center gap-3">
          <Button
            variant="primaryLink"
            icon={<ScanIcon className="h-4 w-4" />}
            iconPosition="left"
            onClick={() => onScanItem?.()}
          >
            Scan Item
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg">
        <div className="overflow-x-auto">
          <div className="w-full">
            <div
              className="bg-neutral-1100/3 grid rounded-tl-lg rounded-tr-lg"
              style={{ gridTemplateColumns: effectiveGridTemplateColumns }}
            >
              <div className="py-3"></div>
              <div className="text-neutral-1100 px-4 py-3.5 text-sm font-medium">
                Items/Services
              </div>
              <div className="text-neutral-1100 px-4 py-3.5 text-right text-sm font-medium">
                Quantity
              </div>
              <div className="text-neutral-1100 px-4 py-3.5 text-right text-sm font-medium">
                Unit Price
              </div>
              <div className="text-neutral-1100 px-4 py-3.5 text-right text-sm font-medium">
                Tax %
              </div>
              <div className="text-neutral-1100 px-4 py-3.5 text-right text-sm font-medium">
                Discount
              </div>
              <div className="text-neutral-1100 px-4 py-3.5 text-right text-sm font-medium">
                Total
              </div>
              {showRemoveButton && <div className="px-4 py-3"></div>}
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={items.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="mt-1 divide-y divide-neutral-200">
                  {items.map((item, index) => {
                    const total = calculateRowTotal(item);
                    const selectedValue = item?.name || "";
                    const itemDropdownId = `item-${item.id}`;
                    const taxDropdownId = `tax-${item.id}`;
                    const discountDropdownId = `discount-${item.id}`;
                    const isOpen = activeDropdown === itemDropdownId;

                    return (
                      <SortableItemRow
                        key={item.id}
                        itemId={item.id}
                        gridTemplateColumns={effectiveGridTemplateColumns}
                      >
                        {({ setNodeRef, style, attributes, listeners }) => (
                          <div ref={setNodeRef} className="grid" style={style}>
                            <div className="py-0.5">
                              <Button
                                className="h-8 w-6 cursor-grab! px-0! py-0! text-neutral-500"
                                {...attributes}
                                {...listeners}
                              >
                                <SixDotsIcon />
                              </Button>
                            </div>

                            <div className="py-0.5">
                              <div className="space-y-2">
                                <Popover
                                  open={isOpen}
                                  onOpenChange={(open) => {
                                    if (open) {
                                      onDropdownOpen?.(itemDropdownId);
                                      setOpenRowId(item.id);
                                    } else {
                                      onDropdownClose?.(itemDropdownId);
                                      setOpenRowId(null);
                                    }
                                  }}
                                >
                                  <PopoverTrigger asChild variant="primary">
                                    <Button
                                      variant="outline"
                                      role="combobox"
                                      aria-expanded={isOpen}
                                      className={`text-neutral-1100 relative z-0 mb-0 h-8 w-full justify-between rounded-tr-none rounded-br-none rounded-bl-none border-neutral-300 bg-white text-sm placeholder:text-neutral-500 hover:z-10 focus:z-10 focus-visible:z-10 ${isOpen ? "z-10" : ""}`}
                                    >
                                      <span
                                        className={
                                          selectedValue
                                            ? "text-neutral-1100"
                                            : "text-neutral-500"
                                        }
                                      >
                                        {selectedValue
                                          ? itemOptions.find(
                                              (opt) =>
                                                opt.value === selectedValue,
                                            )?.label
                                          : "Type or click to select an item or service"}
                                      </span>
                                      <div className="bg-neutral-1100/6 absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs">
                                        <SidebarChevronDown className="text-neutral-1100 size-4" />
                                      </div>
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="text-neutral-1100 pop-shadow-sm border-neutral-1100/6 min-w-full border-4 bg-white p-0">
                                    <Command>
                                      <CommandInput
                                        placeholder="Search item..."
                                        className="h-9"
                                      />
                                      <CommandList>
                                        <CommandEmpty>
                                          No item found.
                                        </CommandEmpty>
                                        <CommandGroup>
                                          {itemOptions.map((opt) => (
                                            <CommandItem
                                              key={opt.value}
                                              value={opt.value}
                                              onSelect={() => {
                                                updateItem(index, {
                                                  name: opt.value,
                                                });
                                                onDropdownClose?.(
                                                  itemDropdownId,
                                                );
                                                setOpenRowId(null);
                                              }}
                                              className="cursor-pointer bg-transparent duration-200 ease-out hover:bg-purple-100"
                                            >
                                              {opt.label}
                                              <Check
                                                className={cn(
                                                  "ml-auto",
                                                  selectedValue === opt.value
                                                    ? "opacity-100"
                                                    : "opacity-0",
                                                )}
                                              />
                                            </CommandItem>
                                          ))}
                                        </CommandGroup>
                                      </CommandList>
                                    </Command>
                                  </PopoverContent>
                                </Popover>

                                <Textarea
                                  variant="primary"
                                  placeholder="Optional text for clarity"
                                  name={`items[${index}].optionalText`}
                                  value={item.optionalText || ""}
                                  onChange={(e) =>
                                    updateItem(index, {
                                      optionalText: e.target.value,
                                    })
                                  }
                                  className="text-neutral-1100 relative h-16 rounded-sm rounded-tl-none rounded-tr-none rounded-br-none border-neutral-300 border-t-transparent bg-white text-sm placeholder:text-neutral-500 hover:z-10 focus:z-10 focus-visible:z-10"
                                />
                              </div>
                            </div>

                            <div className="py-0.5">
                              <Textarea
                                variant="primary"
                                placeholder="0.00"
                                name={`items[${index}].quantity`}
                                value={item.quantity ?? ""}
                                onChange={(e) =>
                                  updateItem(index, {
                                    quantity: cleanDecimalInput(e.target.value),
                                  })
                                }
                                className="text-neutral-1100 relative h-24 w-full resize-none rounded-none border-l-0 border-neutral-300 bg-white pt-2 text-right placeholder:text-neutral-500 hover:z-10 focus:z-10 focus-visible:z-10"
                              />
                            </div>

                            <div className="py-0.5">
                              <Textarea
                                variant="primary"
                                placeholder="0.00"
                                name={`items[${index}].unitPrice`}
                                value={item.unitPrice ?? ""}
                                onChange={(e) =>
                                  updateItem(index, {
                                    unitPrice: cleanDecimalInput(
                                      e.target.value,
                                    ),
                                  })
                                }
                                className="text-neutral-1100 relative h-24 w-full resize-none rounded-none border-l-0 border-neutral-300 bg-white pt-2 text-right placeholder:text-neutral-500 hover:z-10 focus:z-10 focus-visible:z-10"
                              />
                            </div>

                            <div className="py-0.5">
                              <div className="relative flex h-24 w-full flex-col items-end overflow-visible border border-l-0 border-neutral-300 bg-white">
                                <Input
                                  type="number"
                                  readOnly
                                  value={
                                    item.taxRate !== undefined
                                      ? item.taxRate
                                      : DEFAULT_TAX_RATE
                                  }
                                  className="text-neutral-1100 w-full [appearance:textfield] border-none bg-transparent py-1 pr-2 text-right text-sm font-medium shadow-none outline-none focus-visible:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                />

                                <Select
                                  value={String(
                                    item.taxRate !== undefined
                                      ? item.taxRate
                                      : DEFAULT_TAX_RATE,
                                  )}
                                  onValueChange={(value) =>
                                    updateItem(index, {
                                      taxRate: value,
                                      taxType: "%",
                                    })
                                  }
                                  open={activeDropdown === taxDropdownId}
                                  onOpenChange={(open) => {
                                    if (open) onDropdownOpen?.(taxDropdownId);
                                    else onDropdownClose?.(taxDropdownId);
                                  }}
                                  required
                                >
                                  <SelectTrigger className="bg mx-auto mt-3 flex h-6.5! w-full max-w-4/5 items-center justify-between gap-1 rounded-sm border-none bg-neutral-200 px-2 text-xs text-neutral-900 shadow-none duration-200 ease-out hover:bg-neutral-300 focus:ring-0 [&_div]:last:h-4 [&_div]:last:w-4 [&_div]:last:bg-transparent">
                                    <SelectValue
                                      placeholder="Select Tax"
                                      className="truncate"
                                    >
                                      {(() => {
                                        const currentRate =
                                          item.taxRate !== undefined
                                            ? item.taxRate
                                            : DEFAULT_TAX_RATE;
                                        return (
                                          taxRates.find(
                                            (r) =>
                                              String(r.rate) ===
                                              String(currentRate),
                                          )?.name || currentRate + "%"
                                        );
                                      })()}
                                    </SelectValue>
                                  </SelectTrigger>
                                  <SelectContent
                                    variant="primary"
                                    align="end"
                                    className="border-neutral-1100/3 pop-shadow-sm min-w-32 border-4 bg-white shadow-lg"
                                  >
                                    {taxRates.map((rate) => (
                                      <SelectItem
                                        key={rate.id}
                                        value={String(rate.rate)}
                                      >
                                        {rate.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="py-0.5">
                              <div className="relative flex h-24 w-full flex-col items-end overflow-visible border border-l-0 border-neutral-300 bg-white">
                                <Input
                                  type="number"
                                  min="0"
                                  max={
                                    item.discount === "%" ? "100" : undefined
                                  }
                                  value={item.amount || ""}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === "" || value === "-") {
                                      updateItem(index, { amount: "" });
                                      return;
                                    }
                                    const numValue = parseFloat(value);

                                    // Only enforce 0-100 limit for percentage type
                                    if (item.discount === "%") {
                                      if (
                                        !isNaN(numValue) &&
                                        numValue >= 0 &&
                                        numValue <= 100
                                      ) {
                                        updateItem(index, { amount: value });
                                      } else if (
                                        !isNaN(numValue) &&
                                        numValue > 100
                                      ) {
                                        updateItem(index, { amount: "100" });
                                      } else if (
                                        !isNaN(numValue) &&
                                        numValue < 0
                                      ) {
                                        updateItem(index, { amount: "0" });
                                      }
                                    } else {
                                      // For fixed type, only enforce minimum of 0
                                      if (!isNaN(numValue) && numValue >= 0) {
                                        updateItem(index, { amount: value });
                                      } else if (
                                        !isNaN(numValue) &&
                                        numValue < 0
                                      ) {
                                        updateItem(index, { amount: "0" });
                                      }
                                    }
                                  }}
                                  placeholder="0.00"
                                  className="text-neutral-1100 w-full [appearance:textfield] border-none bg-transparent py-1 pr-2 text-right text-sm font-medium shadow-none outline-none focus-visible:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                />

                                <Select
                                  value={item.discount || "%"}
                                  onValueChange={(value) =>
                                    updateItem(index, { discount: value })
                                  }
                                  open={activeDropdown === discountDropdownId}
                                  onOpenChange={(open) => {
                                    if (open)
                                      onDropdownOpen?.(discountDropdownId);
                                    else onDropdownClose?.(discountDropdownId);
                                  }}
                                  required
                                >
                                  <SelectTrigger className="bg mt-3 mr-2 flex h-6.5! w-fit max-w-4/5 items-center justify-between gap-1 rounded-sm border-none bg-neutral-200 px-2 text-xs text-neutral-900 shadow-none duration-200 ease-out hover:bg-neutral-300 focus:ring-0 [&_div]:last:h-4 [&_div]:last:w-4 [&_div]:last:bg-transparent">
                                    <SelectValue>
                                      {item.discount === "$" ? "Fixed" : "%"}
                                    </SelectValue>
                                  </SelectTrigger>
                                  <SelectContent
                                    variant="primary"
                                    align="end"
                                    className="border-neutral-1100/3 pop-shadow-sm w-20 border-4 bg-white shadow-lg"
                                  >
                                    <SelectItem value="%">%</SelectItem>
                                    <SelectItem value="$">Fixed</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="py-0.5">
                              <Textarea
                                value={total.toFixed(2)}
                                readOnly
                                className="text-neutral-1100 h-24 w-full resize-none rounded-none rounded-tr-sm rounded-br-sm border-l-0 border-neutral-300 bg-white pt-2 text-right placeholder:text-neutral-500 focus-visible:ring-0"
                              />
                            </div>

                            {showRemoveButton && (
                              <div className="py-0.5">
                                <Button
                                  onClick={() => removeRow(item.id)}
                                  className="mt-1.5 size-8 rounded-full bg-transparent text-red-500 duration-200 ease-out hover:bg-red-100 hover:text-red-700"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            )}
                          </div>
                        )}
                      </SortableItemRow>
                    );
                  })}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentItemsTable;
