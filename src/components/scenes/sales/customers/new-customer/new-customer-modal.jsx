"use client";

import {
  CrossIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
} from "@/components/shared/svg";
import TagsInput from "@/components/shared/tagsInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import {
  RadioGroup,
  RadioGroupItemWithLabel,
} from "@/components/ui/radio-group";

const NewCustomerModal = ({ onClose }) => {
  const [phoneFields, setPhoneFields] = useState([
    { id: "1", country: "BD", number: "" },
  ]);

  const COUNTRIES = {
    BD: {
      label: "BD",
      flag: "/customer/new-customer/Flag.svg",
    },
    IND: {
      label: "IND",
      flag: "/customer/new-customer/Ind.svg",
    },
  };

  const [emailFields, setEmailFields] = useState([{ id: "1", value: "" }]);

  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [customerType, setCustomerType] = useState("individual");
  const [customerID, setCustomerID] = useState("CUS-202500005");
  const [openSelect, setOpenSelect] = useState(null);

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
    <div className="border-neutral-1100/16 relative flex h-screen flex-col rounded-l-xl border-4 border-r-0 bg-white">
      <h1 className="text-neutral-1100 border-neutral-1100/6 border-b px-4 py-7.5 text-xl leading-none font-semibold">
        Create New Customer
      </h1>
      <div className="font-archivo flex-1 overflow-y-auto">
        <div className="space-y-6">
          <div className="bg-neutral-100 px-4 py-6">
            <div className="mb-6 grid grid-cols-1 gap-6">
              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Customer Name
                </Label>
                <Input
                  variant="primary"
                  type="text"
                  placeholder="e.g., John Doe or ABC Traders"
                  className="px-3"
                />
              </div>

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
                    className="pr-10 pl-3"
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
                className="flex items-center gap-4"
              >
                <RadioGroupItemWithLabel
                  variant="primary"
                  value="individual"
                  label="Individual"
                  id="individual"
                />
                <RadioGroupItemWithLabel
                  variant="primary"
                  value="business"
                  label="Business"
                  id="business"
                />
              </RadioGroup>
            </div>
          </div>
        </div>
        <div className="px-4 py-4">
          <div className="space-y-12">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:flex-row xl:gap-3">
              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Phone / Mobile <span className="text-red-500">*</span>
                </Label>

                {phoneFields.map((field) => (
                  <div key={field.id} className="flex items-center gap-1">
                    <div className="flex w-full items-center">
                      <Select
                        value={field.country}
                        open={openSelect === `phone-${field.id}`}
                        onOpenChange={(open) =>
                          setOpenSelect(open ? `phone-${field.id}` : null)
                        }
                        onValueChange={(value) =>
                          setPhoneFields(
                            phoneFields.map((f) =>
                              f.id === field.id ? { ...f, country: value } : f,
                            ),
                          )
                        }
                      >
                        <SelectTrigger
                          variant="primary"
                          className="w-24 rounded-r-none px-1 shadow-none hover:z-10 data-[state='open']:z-10"
                        >
                          <SelectValue asChild>
                            <div className="flex items-center text-sm">
                              <Image
                                src={COUNTRIES[field.country].flag}
                                width={24}
                                height={24}
                                alt={COUNTRIES[field.country].label}
                              />
                              <span className="text-neutral-1100">
                                {COUNTRIES[field.country].label}
                              </span>
                            </div>
                          </SelectValue>
                        </SelectTrigger>

                        <SelectContent
                          variant="primary"
                          className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white"
                        >
                          <SelectItem
                            value="BD"
                            className="hover:bg-purple-100"
                          >
                            <div className="flex items-center gap-2">
                              <Image
                                src={COUNTRIES.BD.flag}
                                width={24}
                                height={24}
                                alt="BD"
                              />
                              <span>BD</span>
                            </div>
                          </SelectItem>

                          <SelectItem
                            value="IND"
                            className="hover:bg-purple-100"
                          >
                            <div className="flex items-center gap-2">
                              <Image
                                src={COUNTRIES.IND.flag}
                                width={24}
                                height={24}
                                alt="IND"
                              />
                              <span>IND</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>

                      <Input
                        variant="primary"
                        type="number"
                        placeholder="+880 1XXXX XXXXX"
                        className="relative flex-1 rounded-l-none px-3 [-moz-appearance:textfield] placeholder:text-neutral-500 hover:z-10 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        value={field.number}
                        onChange={(e) =>
                          setPhoneFields(
                            phoneFields.map((f) =>
                              f.id === field.id
                                ? { ...f, number: e.target.value }
                                : f,
                            ),
                          )
                        }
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
              <div className="w-full space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Email
                </Label>

                {emailFields.map((field) => (
                  <div key={field.id} className="flex items-center gap-1">
                    <Input
                      variant="primary"
                      type="email"
                      placeholder="e.g., john@example.com"
                      className="text-neutral-1100 px-3 placeholder:text-neutral-500"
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
                <h2 className="text-neutral-1100 text-base font-bold">
                  Address
                </h2>
                <p className="text-xs text-neutral-700">
                  Complete mailing or billing address of the customer.
                </p>
              </div>
              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Country
                </Label>
                <Select
                  defaultValue="bangladesh"
                  open={openSelect === "country"}
                  onOpenChange={(open) =>
                    setOpenSelect(open ? "country" : null)
                  }
                >
                  <SelectTrigger variant="primary" className="w-full max-w-95">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent variant="primary">
                    <SelectItem value="bangladesh">Bangladesh</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  District
                </Label>
                <Select
                  open={openSelect === "district"}
                  onOpenChange={(open) =>
                    setOpenSelect(open ? "district" : null)
                  }
                >
                  <SelectTrigger variant="primary" className="w-full max-w-95">
                    <SelectValue placeholder="e.g., Dhaka, Chattogram" />
                  </SelectTrigger>
                  <SelectContent
                    variant="primary"
                    className="pop-shadow-sm border-4"
                  >
                    <SelectItem value="dhaka">Dhaka</SelectItem>
                    <SelectItem value="chattogram">Chattogram</SelectItem>
                    <SelectItem value="rajshahi">Rajshahi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  City / Town
                </Label>
                <Select
                  open={openSelect === "city"}
                  onOpenChange={(open) => setOpenSelect(open ? "city" : null)}
                >
                  <SelectTrigger variant="primary" className="w-full max-w-95">
                    <SelectValue placeholder="e.g., Dhaka" />
                  </SelectTrigger>
                  <SelectContent variant="primary">
                    <SelectItem value="dhaka">Dhaka</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Post Code
                </Label>
                <Input
                  variant="primary"
                  type="number"
                  placeholder="e.g., 1209"
                  className="w-full max-w-28 px-3 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-neutral-1100 text-sm font-medium">
                  Street / Area
                </Label>
                <Textarea
                  variant="primary"
                  rows={4}
                  className="h-16 w-full"
                  placeholder="House 12, Road 5, Dhanmondi"
                />
              </div>
            </div>

            <TagsInput
              tags={tags}
              onTagsChange={setTags}
              tagInput={tagInput}
              onTagInputChange={setTagInput}
              className="max-w-196.5"
            />
          </div>
        </div>
      </div>
      <div className="border-neutral-1100/6 rounded-bl-xl border-t bg-neutral-100">
        <div className="flex items-center justify-end p-6">
          <div className="flex items-center gap-3">
            <Button variant="secondaryCustom" className="px-6">
              Cancel
            </Button>

            <div className="flex items-center gap-0.5">
              <Button
                variant="primary"
                icon={<SaveCheckIcon />}
                iconPosition="left"
              >
                Save & Select
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Button
        onClick={onClose}
        className="border-neutral-1100/16 text-purple-1000 absolute top-19 left-0 z-50 h-9 w-9 -translate-x-full rounded-l-full border-4 border-r-0 bg-white px-0 py-0!"
      >
        <ChevronRight className="h-5! w-auto!" />
      </Button>
    </div>
  );
};

export default NewCustomerModal;
