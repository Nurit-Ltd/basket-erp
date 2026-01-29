"use client";

import {
  CrossIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
  SidebarChevronDown,
} from "@/components/shared/svg";
import { cn } from "@/lib/utils";
import TagsInput from "@/components/shared/tagsInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  RadioGroup,
  RadioGroupItemWithLabel,
} from "@/components/ui/radio-group";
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
import { Textarea } from "@/components/ui/textarea";
import * as Flags from "country-flag-icons/react/3x2";
import { City, Country, State } from "country-state-city";
import { Plus, Check } from "lucide-react";
import { useMemo, useState, useEffect, useRef } from "react";

import PageHeader from "@/components/shared/pageHeader";
import { BD_DIVISIONS } from "@/lib/bd-divisions";
import {
  AsYouType,
  getExampleNumber,
  getCountryCallingCode,
} from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";

const SearchableSelect = ({
  value,
  onChange,
  options,
  placeholder,
  searchPlaceholder = "Search...",
  renderOption,
  renderTrigger,
  disabled,
  width = "w-full",
  className,
  matchTriggerWidth = true,
}) => {
  const [open, setOpen] = useState(false);
  const listRef = useRef(null);

  const selectedOption = options.find(
    (opt) => opt.value.toLowerCase() === (value || "").toLowerCase(),
  );

  useEffect(() => {
    if (open && value && listRef.current) {
      // Use requestAnimationFrame for better timing with DOM updates
      requestAnimationFrame(() => {
        const selectedItem = listRef.current.querySelector(
          `[data-value="${value.toLowerCase().replace(/"/g, '\\"')}"]`,
        );
        if (selectedItem && listRef.current) {
          // Calculate the position of the selected item relative to the scrollable container
          const itemTop = selectedItem.offsetTop;

          // Scroll to position the selected item at the top with some padding
          listRef.current.scrollTop = itemTop - 8;
        }
      });
    }
  }, [open, value]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "border-neutral-1100/31 text-neutral-1100 [&_div]:text-neutral-1100 data-[state='open']:shadow-input-stroke relative h-8! items-center justify-between rounded-sm border bg-white px-3 py-2 text-sm whitespace-nowrap transition-all duration-200 ease-out hover:border-transparent hover:ring-2 hover:ring-purple-600 focus:ring-1 focus:ring-purple-900 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state='open']:border-transparent data-[state='open']:ring-1 data-[state='open']:ring-purple-600 [&_div]:last:rounded-xs [&_div]:last:bg-neutral-100 [&_span>div]:bg-transparent!",
            width,
            !value && "text-neutral-500",
            className,
          )}
        >
          {renderTrigger ? (
            renderTrigger(selectedOption)
          ) : (
            <span className="truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          )}
          <div className="bg-neutral-1100/6 absolute top-1/2 right-0.75 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs">
            <SidebarChevronDown className="text-neutral-1100 size-4" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white p-0",
          !matchTriggerWidth && "w-auto",
        )}
        align="start"
        style={
          matchTriggerWidth
            ? { width: "var(--radix-popover-trigger-width)" }
            : { minWidth: "var(--radix-popover-trigger-width)" }
        }
      >
        <Command defaultValue={value}>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList ref={listRef}>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className="cursor-pointer hover:bg-purple-100"
                  keywords={option.keywords}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      (value || "").toLowerCase() === option.value.toLowerCase()
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {renderOption ? renderOption(option) : option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const getCleanPhoneCode = (country) => {
  let code;
  try {
    code = getCountryCallingCode(country.isoCode);
  } catch {
    code = country.phonecode.replace(/^\+/, "");
  }
  return code.split("-")[0].trim();
};

const getPhonePlaceholder = (countryCode) => {
  try {
    const ex = getExampleNumber(countryCode, examples);
    if (ex) {
      const intl = ex.formatInternational();
      const prefix = "+" + ex.countryCallingCode;
      if (intl.startsWith(prefix)) {
        return intl.substring(prefix.length).trim();
      }
      return intl;
    }
    return "123 456 789";
  } catch {
    return "123 456 789";
  }
};

export default function NewCustomerForm() {
  const [phoneFields, setPhoneFields] = useState([
    { id: "1", country: "BD", number: "" },
  ]);

  const allCountries = useMemo(() => Country.getAllCountries(), []);

  const phoneCountryOptions = useMemo(
    () =>
      allCountries.map((c) => {
        const cleanPhoneCode = getCleanPhoneCode(c);
        return {
          value: c.isoCode,
          label: `${c.name} (+${cleanPhoneCode})`,
          keywords: [c.name, c.isoCode, cleanPhoneCode],
          isoCode: c.isoCode,
          phonecode: cleanPhoneCode,
          name: c.name,
        };
      }),
    [allCountries],
  );

  // Address State
  const [addressCountry, setAddressCountry] = useState("BD");
  const addressCountryOptions = useMemo(
    () =>
      allCountries.map((c) => ({
        value: c.isoCode,
        label: c.name,
        keywords: [c.name, c.isoCode],
        isoCode: c.isoCode,
        name: c.name,
      })),
    [allCountries],
  );

  const [addressState, setAddressState] = useState("");
  const [addressCity, setAddressCity] = useState("");

  const addressStates = useMemo(() => {
    if (!addressCountry) return [];
    const states = State.getStatesOfCountry(addressCountry);

    if (addressCountry === "BD") {
      const divisionNames = Object.keys(BD_DIVISIONS);
      const divisions = states.filter((s) => {
        const nameToCheck = s.name.replace(" Division", "");
        return divisionNames.includes(nameToCheck);
      });

      return divisions;
    }
    return states;
  }, [addressCountry]);

  const addressStateOptions = useMemo(
    () =>
      addressStates.map((s) => ({
        value: s.isoCode,
        label:
          addressCountry === "BD" ? s.name.replace(" Division", "") : s.name,
        keywords: [s.name, s.isoCode],
        ...s,
      })),
    [addressStates, addressCountry],
  );

  const addressCities = useMemo(() => {
    if (!addressCountry || !addressState) return [];

    if (addressCountry === "BD") {
      const selectedDivision = addressStates.find(
        (s) => s.isoCode === addressState,
      );
      if (selectedDivision) {
        const divisionName = selectedDivision.name.replace(" Division", "");
        const districtNames = BD_DIVISIONS[divisionName] || [];
        const allBdStates = State.getStatesOfCountry("BD");
        return allBdStates.filter((s) => {
          const districtName = s.name.replace(" District", "");
          return districtNames.includes(districtName);
        });
      }
      return [];
    }

    return City.getCitiesOfState(addressCountry, addressState);
  }, [addressCountry, addressState, addressStates]);

  const addressCityOptions = useMemo(
    () =>
      addressCities.map((c) => {
        const label =
          addressCountry === "BD" ? c.name.replace(" District", "") : c.name;
        return {
          value: label,
          label: label,
          keywords: [c.name],
          ...c,
        };
      }),
    [addressCities, addressCountry],
  );

  const [emailFields, setEmailFields] = useState([{ id: "1", value: "" }]);

  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [customerType, setCustomerType] = useState("individual");
  const [customerID, setCustomerID] = useState("CUS-202500005");

  const addPhoneField = () => {
    setPhoneFields([
      ...phoneFields,
      { id: Date.now().toString(), country: "BD", number: "" },
    ]);
  };

  const removePhoneField = (id) => {
    setPhoneFields(phoneFields.filter((field) => field.id !== id));
  };

  const addEmailField = () => {
    setEmailFields([...emailFields, { id: Date.now().toString(), value: "" }]);
  };

  const removeEmailField = (id) => {
    setEmailFields(emailFields.filter((field) => field.id !== id));
  };

  return (
    <div className="font-archivo pt-6">
      <div className="mb-11 px-6">
        <PageHeader title="Create New Customer" />
      </div>
      <div className="space-y-6 bg-linear-to-b from-neutral-100 to-white px-6 pb-6">
        {/* Customer Name and ID Row */}
        <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Customer Name */}
          <div className="space-y-1">
            <Label className="text-neutral-1100 text-sm font-medium">
              Customer Name
            </Label>
            <Input
              variant="primary"
              type="text"
              placeholder="e.g., John Doe or ABC Traders"
              className="border-neutral-1100/31 text-neutral-1100 h-8 max-w-196.5 rounded-sm bg-white px-3 placeholder:text-neutral-500"
            />
          </div>

          {/* Customer ID */}
          <div className="space-y-1">
            <Label className="text-neutral-1100 text-sm font-medium">
              Customer ID <span className="text-red-500">*</span>
            </Label>

            <div className="relative w-50">
              <Input
                variant="primary"
                type="text"
                value={customerID}
                onChange={(e) => setCustomerID(e.target.value)}
                className="text-neutral-1100 border-neutral-1100/31 h-8 w-50 rounded-sm bg-white pr-10 pl-3 text-sm"
              />

              <Button
                type="button"
                className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-sm bg-neutral-100"
              >
                <CustomizeViewIcon className="text-neutral-1100 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Customer Type */}
        <div className="space-y-3">
          <Label className="text-neutral-1100 mb-0 text-sm font-medium">
            Customer Type
          </Label>
          <p className="text-xs text-neutral-700">
            Choose whether this customer is a person or a company.
          </p>
          <RadioGroup
            value={customerType}
            onValueChange={setCustomerType}
            className="flex gap-6"
          >
            <RadioGroupItemWithLabel value="individual" label="Individual" />
            <RadioGroupItemWithLabel value="business" label="Business" />
          </RadioGroup>
        </div>
      </div>
      <div className="bg-neutral-100 px-6 pt-6 pb-20">
        <div className="space-y-12">
          <div className="flex flex-col items-start gap-5 xl:flex-row xl:gap-6">
            <div className="w-full max-w-96 space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Phone / Mobile <span className="text-red-500">*</span>
              </Label>

              {phoneFields.map((field) => (
                <div key={field.id} className="flex items-center gap-1">
                  <div className="flex w-full items-center">
                    <SearchableSelect
                      value={field.country}
                      onChange={(value) =>
                        setPhoneFields(
                          phoneFields.map((f) =>
                            f.id === field.id ? { ...f, country: value } : f,
                          ),
                        )
                      }
                      options={phoneCountryOptions}
                      width="w-28"
                      matchTriggerWidth={false}
                      className="rounded-r-none px-1 shadow-none hover:z-10 data-[state='open']:z-10"
                      renderTrigger={(option) => (
                        <div className="flex items-center gap-2 bg-transparent text-sm">
                          {option &&
                            Flags[option.isoCode] &&
                            (() => {
                              const Flag = Flags[option.isoCode];
                              return (
                                <Flag
                                  title={option.isoCode}
                                  className="h-4 w-6 min-w-6 rounded-sm"
                                />
                              );
                            })()}
                          <span className="text-neutral-1100 truncate">
                            {option ? `+${option.phonecode}` : field.country}
                          </span>
                        </div>
                      )}
                      renderOption={(option) => {
                        const Flag = Flags[option.isoCode];
                        return (
                          <div className="flex items-center gap-2">
                            {Flag ? (
                              <Flag
                                title={option.isoCode}
                                className="h-4 w-6 min-w-6 rounded-sm"
                              />
                            ) : (
                              <span className="h-4 w-6 min-w-6 rounded-sm" />
                            )}
                            <span className="whitespace-nowrap">
                              {option.name} (+{option.phonecode})
                            </span>
                          </div>
                        );
                      }}
                    />

                    <Input
                      variant="primary"
                      type="tel"
                      placeholder={getPhonePlaceholder(field.country)}
                      className="relative flex-1 rounded-l-none px-3 [-moz-appearance:textfield] placeholder:text-neutral-500 hover:z-10 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      value={field.number}
                      onChange={(e) => {
                        const rawVal = e.target.value;
                        let newVal = rawVal;

                        if (field.country === "BD") {
                          if (rawVal.startsWith("0")) {
                            newVal = rawVal.substring(1);
                          }
                          const asYouType = new AsYouType("BD");
                          const formatted = asYouType.input("0" + newVal);
                          if (formatted.startsWith("0")) {
                            newVal = formatted.substring(1).trim();
                          } else {
                            newVal = formatted;
                          }
                        } else {
                          const asYouType = new AsYouType(field.country);
                          newVal = asYouType.input(rawVal);
                        }

                        setPhoneFields(
                          phoneFields.map((f) =>
                            f.id === field.id ? { ...f, number: newVal } : f,
                          ),
                        );
                      }}
                    />
                  </div>

                  {phoneFields.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full text-red-500 duration-200 ease-out hover:bg-red-100"
                      onClick={() => removePhoneField(field.id)}
                    >
                      <CrossIcon className="h-5 w-5" />
                    </Button>
                  )}
                </div>
              ))}

              <Button
                variant="primaryLink"
                icon={<Plus className="size-4" />}
                iconPosition="left"
                onClick={addPhoneField}
                className="mt-1"
              >
                More Number
              </Button>
            </div>
            <div className="w-full max-w-96 space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Email
              </Label>

              {emailFields.map((field) => (
                <div key={field.id} className="flex items-center gap-1">
                  <Input
                    variant="primary"
                    type="email"
                    placeholder="e.g., john@example.com"
                    className="px-3"
                    value={field.value}
                    onChange={(e) =>
                      setEmailFields(
                        emailFields.map((f) =>
                          f.id === field.id
                            ? { ...f, value: e.target.value }
                            : f,
                        ),
                      )
                    }
                  />

                  {emailFields.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full text-red-500 duration-200 ease-out hover:bg-red-100"
                      onClick={() => removeEmailField(field.id)}
                    >
                      <CrossIcon className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}

              <Button
                variant="primaryLink"
                icon={<Plus className="size-4" />}
                iconPosition="left"
                onClick={addEmailField}
                className="mt-1"
              >
                More Email
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-neutral-1100 text-base font-bold">Address</h2>
              <p className="text-xs text-neutral-700">
                Complete mailing or billing address of the customer.
              </p>
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Country
              </Label>
              <SearchableSelect
                value={addressCountry}
                onChange={(value) => {
                  setAddressCountry(value);
                  setAddressState("");
                  setAddressCity("");
                }}
                options={addressCountryOptions}
                width="w-full max-w-96"
                placeholder="Select country"
                renderOption={(option) => {
                  return (
                    <div className="flex items-center gap-2">
                      <span>{option.name}</span>
                    </div>
                  );
                }}
              />
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                {addressCountry === "BD" ? "Division" : "State / Division"}
              </Label>
              <SearchableSelect
                value={addressState}
                onChange={(value) => {
                  setAddressState(value);
                  setAddressCity("");
                }}
                options={addressStateOptions}
                width="w-95"
                disabled={!addressCountry || addressStates.length === 0}
                placeholder={
                  addressCountry === "BD" ? "Select division" : "Select state"
                }
              />
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                {addressCountry === "BD" ? "District" : "City / District"}
              </Label>
              <SearchableSelect
                value={addressCity}
                onChange={setAddressCity}
                options={addressCityOptions}
                width="w-95"
                disabled={!addressState || addressCities.length === 0}
                placeholder={
                  addressCountry === "BD" ? "Select district" : "Select city"
                }
              />
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                {addressCountry === "BD" ? "Post Code" : "Zip Code"}
              </Label>
              <Input
                variant="primary"
                type="number"
                className="w-28 px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                placeholder="e.g., 1209"
                required
              />
            </div>

            {addressCountry === "BD" ? (
              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Street / Area
                </Label>
                <Textarea
                  variant="primary"
                  rows={3}
                  className="border-neutral-1100/31 text-neutral-1100 max-w-196.5 rounded-sm bg-white placeholder:text-neutral-500"
                  placeholder="e.g., House 12, Road 5, Dhanmondi"
                />
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <Label className="text-neutral-1100 text-sm font-medium">
                    Address line 1
                  </Label>
                  <Textarea
                    variant="primary"
                    rows={3}
                    className="border-neutral-1100/31 text-neutral-1100 max-w-196.5 rounded-sm bg-white placeholder:text-neutral-500"
                    placeholder="Street address, P.O. box, company name, c/o"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-neutral-1100 text-sm font-medium">
                    Address line 2
                  </Label>
                  <Textarea
                    variant="primary"
                    rows={3}
                    className="border-neutral-1100/31 text-neutral-1100 max-w-196.5 rounded-sm bg-white placeholder:text-neutral-500"
                    placeholder="Apartment, suite, unit, building, floor, etc."
                  />
                </div>
              </>
            )}
          </div>

          <TagsInput
            tags={tags}
            onTagsChange={setTags}
            tagInput={tagInput}
            onTagInputChange={setTagInput}
            className="w-full max-w-196.5"
          />
        </div>
      </div>
      <div className="border-neutral-1100/6 pop-shadow-sm sticky bottom-0 h-20 min-w-full border-t bg-white pt-1.5 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-700">Need more fields?</span>
              <Button variant="primaryLink">Customize Form</Button>
            </div>
            <div className="bg-neutral-1100/6 h-4 w-px"></div>

            <Button
              variant="primaryLink"
              icon={
                <CustomizeViewIcon className="size-4 duration-200 ease-out" />
              }
              iconPosition="left"
            >
              Settings
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondaryCustom"
              className="px-6 text-sm font-semibold"
            >
              Cancel
            </Button>

            <Button
              variant="primary"
              icon={<SaveCheckIcon />}
              iconPosition="left"
              className="px-3 text-sm font-semibold"
            >
              Save Customer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
