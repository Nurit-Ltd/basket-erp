"use client";

import { useState, useMemo } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, ChevronUp, X } from "lucide-react";
import { Input } from "../ui/input";
import { SearchIcon } from "./svg";
import { SixDotsIcon } from "./svgs";
import { Switch } from "../ui/switch";
import { kpiData as initialKpiData } from "@/data/kpi-data";
import CustomScrollbar from "./customScrollbar";

const SortableKpiItem = ({
  kpi,
  index,
  totalItems,
  onToggle,
  onMoveUp,
  onMoveDown,
  isSelected,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: kpi.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isFirst = index === 0;
  const isLast = index === totalItems - 1;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center justify-between rounded-lg bg-transparent py-2 pr-3 duration-200 ease-out hover:bg-white ${isSelected ? "" : "pl-3"}`}
    >
      <div className="flex items-center gap-3">
        {isSelected && (
          <Button
            className="h-8 w-8 cursor-grab! text-neutral-500"
            {...attributes}
            {...listeners}
          >
            <SixDotsIcon />
          </Button>
        )}
        <div className="space-y-1 duration-200 ease-out group-hover:pl-1">
          <p className="text-neutral-1100 text-sm leading-none tracking-[0.02em]">
            {kpi.title}
          </p>
          <p className="text-xs leading-none tracking-[0.02em] text-neutral-700">
            {kpi.description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {isSelected && (
          <div className="flex opacity-0 duration-200 ease-out group-hover:opacity-100">
            <Button
              onClick={() => onMoveUp(kpi.id)}
              disabled={isFirst}
              className="hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 rounded-full bg-transparent px-0! py-0! hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronUp className="size-5" />
            </Button>
            <Button
              onClick={() => onMoveDown(kpi.id)}
              disabled={isLast}
              className="hover:bg-neutral-1100/6 text-neutral-1100 h-8 w-8 rounded-full bg-transparent px-0! py-0! hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronDown className="size-5" />
            </Button>
          </div>
        )}
        <Switch
          variant="primary"
          checked={kpi.isActive}
          onCheckedChange={() => onToggle(kpi.id)}
        />
      </div>
    </div>
  );
};

const CustomizeKpiModal = ({ onClose, onSave }) => {
  const [kpiItems, setKpiItems] = useState(initialKpiData);
  const [searchQuery, setSearchQuery] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const selectedKpis = useMemo(
    () => kpiItems.filter((kpi) => kpi.isActive),
    [kpiItems],
  );

  const availableKpis = useMemo(
    () => kpiItems.filter((kpi) => !kpi.isActive),
    [kpiItems],
  );

  const filteredSelectedKpis = useMemo(
    () =>
      selectedKpis.filter(
        (kpi) =>
          kpi.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          kpi.description.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [selectedKpis, searchQuery],
  );

  const filteredAvailableKpis = useMemo(
    () =>
      availableKpis.filter(
        (kpi) =>
          kpi.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          kpi.description.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [availableKpis, searchQuery],
  );

  const handleToggle = (id) => {
    setKpiItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item,
      ),
    );
  };

  const handleMoveUp = (id) => {
    const activeItems = kpiItems.filter((k) => k.isActive);
    const inactiveItems = kpiItems.filter((k) => !k.isActive);
    const index = activeItems.findIndex((k) => k.id === id);
    if (index > 0) {
      const newActive = arrayMove(activeItems, index, index - 1);
      setKpiItems([...newActive, ...inactiveItems]);
    }
  };

  const handleMoveDown = (id) => {
    const activeItems = kpiItems.filter((k) => k.isActive);
    const inactiveItems = kpiItems.filter((k) => !k.isActive);
    const index = activeItems.findIndex((k) => k.id === id);
    if (index < activeItems.length - 1) {
      const newActive = arrayMove(activeItems, index, index + 1);
      setKpiItems([...newActive, ...inactiveItems]);
    }
  };

  const handleDragEnd = (event, isSelectedList) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const sourceList = isSelectedList ? selectedKpis : availableKpis;
    const oldIndex = sourceList.findIndex((k) => k.id === active.id);
    const newIndex = sourceList.findIndex((k) => k.id === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      const reordered = arrayMove(sourceList, oldIndex, newIndex);
      const otherList = isSelectedList ? availableKpis : selectedKpis;
      setKpiItems(
        isSelectedList
          ? [...reordered, ...otherList]
          : [...otherList, ...reordered],
      );
    }
  };

  return (
    <div className="border-neutral-1100/16 relative flex h-screen w-full flex-col rounded-l-xl border-4 border-r-0 bg-neutral-100 p-0 shadow-none">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between p-6">
        <h2 className="text-neutral-1100 text-xl leading-none font-semibold">
          Customize KPI
        </h2>
        <Button
          onClick={onClose}
          className="h-8 w-8 rounded-sm bg-transparent text-red-700 transition-all duration-200 ease-out hover:bg-red-100"
        >
          <X />
        </Button>
      </div>

      {/* Search */}
      <form
        className="relative bg-white px-1"
        onSubmit={(e) => e.preventDefault()}
      >
        <Input
          variant="primary"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search KPIs..."
          className="w-full rounded-none border-transparent bg-white pr-9 pl-3"
        />
        <Button
          type="button"
          className="text-neutral-1100 absolute top-0.5 right-1 bottom-0.5 left-auto aspect-square h-auto cursor-pointer rounded-xs bg-neutral-100 px-0! py-0!"
        >
          <SearchIcon />
        </Button>
      </form>

      {/* KPI Lists Container */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Selected */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="bg-neutral-1100/3 text-neutral-1100 shrink-0 px-7 py-3 text-sm leading-none font-medium tracking-[0.02em]">
            <span>Selected ({filteredSelectedKpis.length})</span>
          </div>
          <div className="mx-2 my-2 min-h-0 flex-1">
            <CustomScrollbar className="space-y-0.5 px-2">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={(e) => handleDragEnd(e, true)}
              >
                <SortableContext
                  items={filteredSelectedKpis.map((k) => k.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {filteredSelectedKpis.map((kpi, index) => (
                    <SortableKpiItem
                      key={kpi.id}
                      kpi={kpi}
                      index={index}
                      totalItems={filteredSelectedKpis.length}
                      onToggle={handleToggle}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      isSelected={true}
                    />
                  ))}
                </SortableContext>
              </DndContext>
              {filteredSelectedKpis.length === 0 && (
                <p className="py-4 text-center text-sm text-neutral-500">
                  No selected KPIs found
                </p>
              )}
            </CustomScrollbar>
          </div>
        </div>

        {/* Available KPI */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="bg-neutral-1100/3 text-neutral-1100 shrink-0 px-7 py-3 text-sm leading-none font-medium tracking-[0.02em]">
            <span>Available KPI ({filteredAvailableKpis.length})</span>
          </div>
          <div className="mx-2 my-2 min-h-0 flex-1">
            <CustomScrollbar className="space-y-0.5 px-2">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={(e) => handleDragEnd(e, false)}
              >
                <SortableContext
                  items={filteredAvailableKpis.map((k) => k.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {filteredAvailableKpis.map((kpi, index) => (
                    <SortableKpiItem
                      key={kpi.id}
                      kpi={kpi}
                      index={index}
                      totalItems={filteredAvailableKpis.length}
                      onToggle={handleToggle}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      isSelected={false}
                    />
                  ))}
                </SortableContext>
              </DndContext>
              {filteredAvailableKpis.length === 0 && (
                <p className="py-4 text-center text-sm text-neutral-500">
                  No available KPIs found
                </p>
              )}
            </CustomScrollbar>
          </div>
        </div>
      </div>

      {/* Close Button */}
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-19 left-0 z-50 h-10 w-10 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default CustomizeKpiModal;
