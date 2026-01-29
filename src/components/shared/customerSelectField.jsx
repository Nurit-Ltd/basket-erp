"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { Button, buttonVariants } from "../ui/button";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Command, CommandList, CommandGroup, CommandItem } from "../ui/command";
import { Command as CommandPrimitive } from "cmdk";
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
  const [internalInputValue, setInternalInputValue] = useState("");

  const isControlled = inputValue !== undefined;
  const effectiveInputValue = isControlled ? inputValue : internalInputValue;

  const handleInputValueChange = (val) => {
    if (!isControlled) setInternalInputValue(val);
    onInputValueChange?.(val);
  };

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

  const filteredCustomerList = customerList.filter((c) => {
    const search = (inputValue ?? "").toLowerCase();
    return (
      c.name?.toLowerCase()?.includes(search) ||
      c.email?.toLowerCase()?.includes(search) ||
      c.phone?.toLowerCase()?.includes(search)
    );
  });

  return (
    <div className={wrapperClassName}>
      <Label
        htmlFor={id}
        className={cn("text-neutral-1100 text-sm font-medium", labelClassName)}
      >
        {label} {required ? <span className="text-red-500">*</span> : null}
      </Label>

      <div className={cn("mt-1 flex items-center gap-1", rowClassName)}>
        <Popover
          open={effectiveOpen}
          onOpenChange={handleOpenChange}
          modal={true}
        >
          <PopoverTrigger
            id={id}
            role="combobox"
            variant="primary"
            aria-expanded={effectiveOpen}
            className={cn(
              buttonVariants({ variant: triggerVariant, size: triggerSize }),
              "border-neutral-1100/31 flex h-8! w-120 items-center justify-between gap-2 bg-white px-3 py-2 font-normal hover:bg-white",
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
                    className="size-6 rounded-full object-cover"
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
          </PopoverTrigger>

          <PopoverContent
            align="start"
            className={cn(
              "border-neutral-1100/6 w-138 overflow-hidden rounded-lg border-4 bg-white p-0",
              contentClassName,
            )}
          >
            <Command shouldFilter={false}>
              <div
                className={cn(
                  "bg-neutral-1100/6 border-neutral-1100/6 border-b",
                  headerClassName,
                )}
              >
                <div className="flex items-center gap-1 px-1 py-2">
                  <div className="border-neutral-1100/31 relative flex h-8 w-full items-center rounded-sm border px-2">
                    <SearchIcon
                      size={16}
                      className="text-neutral-1100/31 absolute top-1/2 left-2.5 -translate-y-1/2"
                    />

                    <CommandPrimitive.Input
                      placeholder="Search"
                      value={effectiveInputValue}
                      onValueChange={handleInputValueChange}
                      className={cn(
                        "placeholder:text-neutral-1100/31 flex h-8 w-full border-none bg-transparent pl-6 shadow-none outline-none focus-visible:ring-0",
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

              <CommandList className="max-h-60 overflow-y-auto">
                <CommandGroup>
                  {filteredCustomerList.map((c) => (
                    <CommandItem
                      key={c.id}
                      value={c.id}
                      onSelect={() => {
                        onSelectCustomer?.(c);
                        closeDropdown();
                      }}
                      className={cn(
                        "cursor-pointer p-3 duration-500 aria-selected:bg-purple-50",
                        c.id === value ? "bg-purple-100" : "",
                      )}
                    >
                      <div className="font-archivo flex items-center gap-3">
                        <Image
                          width={32}
                          height={32}
                          src={c.image}
                          unoptimized={true}
                          className="size-8 rounded-full border border-white object-cover"
                          alt="avatar"
                        />

                        <div className="flex flex-col">
                          <span
                            className={cn(
                              "text-sm leading-none font-semibold tracking-[0.02em]",
                              c.id === value
                                ? "text-purple-700"
                                : "text-neutral-1100",
                            )}
                          >
                            {c.name}
                          </span>

                          <div className="mt-1 flex items-center gap-3">
                            <div className="flex items-center gap-1 text-xs font-medium tracking-[0.02em] text-neutral-700">
                              <PhoneSmallIcon className="size-3" />
                              {c.phone}
                            </div>

                            <div className="flex items-center gap-1 text-xs font-medium tracking-[0.02em] text-neutral-700">
                              <MailSmallIcon className="size-3" />
                              {c.email}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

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
