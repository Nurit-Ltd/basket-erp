"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "../ui/select";
import {
  CustomerPlusIcon,
  MailSmallIcon,
  PhoneSmallIcon,
  SearchIcon,
} from "./svg";
import { cn } from "../../lib/utils";

const CustomerSelectField = ({
  id = "customer",
  label = "Customer",
  required = false,
  wrapperClassName,
  labelClassName,
  rowClassName,
  customerList = [],
  selectedCustomer,
  value,
  isOpen,
  onOpenChange,
  onSelectCustomer,
  inputValue,
  onInputValueChange,
  placeholder = "Select the customer for this invoice",
  triggerVariant = "primary",
  triggerSize,
  triggerClassName,
  contentClassName,
  headerClassName,
  searchInputClassName,
  showCreateNewButton = true,
  createNewText = "Create New",
  createNewIcon,
  createNewButtonClassName,
  createNewButtonProps,
  onCreateNew,
  showPlusButton = true,
  plusButtonVariant = "primaryOutline",
  plusButtonUnderline = false,
  plusButtonClassName,
  plusButtonProps,
  onPlusButtonClick,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);

  const displayName =
    typeof selectedCustomer === "string"
      ? selectedCustomer
      : selectedCustomer?.name;

  const displayInitial =
    typeof selectedCustomer === "string"
      ? selectedCustomer?.[0]
      : selectedCustomer?.name?.[0];

  const plusClick = onPlusButtonClick ?? onCreateNew;
  const effectiveOpen = typeof isOpen === "boolean" ? isOpen : internalOpen;
  const handleOpenChange = (nextOpen) => {
    if (typeof isOpen !== "boolean") setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const closeDropdown = () => {
    handleOpenChange(false);
  };

  const handleCreateNewClick = (e) => {
    closeDropdown();
    onCreateNew?.(e);
  };

  const handlePlusClick = (e) => {
    closeDropdown();
    plusClick?.(e);
  };

  return (
    <div className={wrapperClassName}>
      <Label
        htmlFor={id}
        className={cn("text-neutral-1100 text-sm font-medium", labelClassName)}
      >
        {label} {required ? <span className="text-red-500">*</span> : null}
      </Label>

      <div className={cn("mt-1 flex items-center gap-1", rowClassName)}>
        <Select
          value={value ?? ""}
          open={effectiveOpen}
          onOpenChange={handleOpenChange}
          modal={false}
          onValueChange={(nextValue) => {
            const selected = customerList.find((c) => c.id === nextValue);
            onSelectCustomer?.(selected ?? "");
          }}
        >
          <SelectTrigger
            variant={triggerVariant}
            size={triggerSize}
            id={id}
            className={cn(
              "border-neutral-1100/31 flex h-8! w-120 items-center gap-2 bg-white",
              triggerClassName,
            )}
          >
            {selectedCustomer ? (
              <div className="flex items-center gap-2">
                {typeof selectedCustomer !== "string" &&
                selectedCustomer?.image ? (
                  <Image
                    width={28}
                    height={28}
                    src={selectedCustomer.image}
                    className="h-7 w-7 rounded-full object-cover"
                    alt="avatar"
                  />
                ) : (
                  <div className="text-neutral-1100 flex items-center justify-center text-xs font-semibold">
                    {displayInitial ?? "?"}
                  </div>
                )}

                <span className="text-neutral-1100 text-sm font-medium">
                  {displayName}
                </span>
              </div>
            ) : (
              <span className="text-sm text-neutral-500">{placeholder}</span>
            )}
          </SelectTrigger>

          <SelectContent
            align="start"
            className={cn(
              "border-neutral-1100/6 w-138 rounded-lg border-4 bg-white",
              contentClassName,
            )}
          >
            <SelectGroup>
              <div
                className={cn(
                  "bg-neutral-1100/6 border-neutral-1100/6 border-b",
                  headerClassName,
                )}
              >
                <div className="flex items-center gap-1 px-1 py-2">
                  <div className="border-neutral-1100/31 flex h-8 w-full items-center rounded-sm border px-2">
                    <SearchIcon size={16} className="text-neutral-1100/31" />

                    <Input
                      type="text"
                      placeholder="Search"
                      value={inputValue}
                      onChange={(e) => onInputValueChange?.(e.target.value)}
                      className={cn(
                        "placeholder:text-neutral-1100/31 flex h-8 w-full border-none shadow-none focus-visible:ring-0",
                        searchInputClassName,
                      )}
                    />
                  </div>

                  {showCreateNewButton ? (
                    <Button
                      variant="primary"
                      icon={createNewIcon ?? <Plus />}
                      iconPosition="left"
                      onClick={handleCreateNewClick}
                      className={createNewButtonClassName}
                      {...createNewButtonProps}
                    >
                      {createNewText}
                    </Button>
                  ) : null}
                </div>
              </div>

              {customerList.map((c) => (
                <SelectItem
                  key={c.id}
                  value={c.id}
                  className="cursor-pointer px-4 duration-500 hover:bg-purple-100"
                >
                  <div className="font-archivo flex gap-3 px-2 py-3">
                    <Image
                      width={32}
                      height={32}
                      src={c.image}
                      className="h-12 w-12 rounded-full border border-white object-cover"
                      alt="avatar"
                    />

                    <div className="flex flex-col">
                      <span className="text-neutral-1100 text-sm font-semibold">
                        {c.name}
                      </span>

                      <div className="mt-1 flex items-center gap-3">
                        <div className="flex items-center gap-1 text-sm text-neutral-700">
                          <PhoneSmallIcon className="size-4" />
                          {c.phone}
                        </div>

                        <div className="flex items-center gap-1 text-sm text-neutral-700">
                          <MailSmallIcon className="size-4" />
                          {c.email}
                        </div>
                      </div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {showPlusButton ? (
          <Button
            {...(plusButtonVariant ? { variant: plusButtonVariant } : {})}
            {...(typeof plusButtonUnderline === "boolean"
              ? { underline: plusButtonUnderline }
              : {})}
            className={cn("size-8", plusButtonClassName)}
            {...plusButtonProps}
            onClick={handlePlusClick}
          >
            <CustomerPlusIcon className="h-4 w-4 text-purple-700" />
          </Button>
        ) : null}
      </div>
    </div>
  );
};

export default CustomerSelectField;
