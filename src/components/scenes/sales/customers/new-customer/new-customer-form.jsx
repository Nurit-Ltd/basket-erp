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
  RadioGroup,
  RadioGroupItemWithLabel,
} from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import PageHeader from "@/components/shared/pageHeader";

export default function NewCustomerForm() {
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
      <div className="mb-6 px-6">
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
      <div className="bg-neutral-100 px-6 py-6">
        <div className="space-y-12">
          <div className="flex flex-col items-start gap-5 xl:flex-row xl:gap-6">
            <div className="w-full max-w-96 space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Phone / Mobile <span className="text-red-500">*</span>
              </Label>

              {phoneFields.map((field) => (
                <div key={field.id} className="flex items-center gap-1">
                  <div className="flex w-full items-center">
                    <Select
                      value={field.country}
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
                        <SelectItem value="BD" className="hover:bg-purple-100">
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

                        <SelectItem value="IND" className="hover:bg-purple-100">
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
                      type="tel"
                      placeholder="+880 1XXXX XXXXX"
                      className="relative flex-1 rounded-l-none px-3 placeholder:text-neutral-500 hover:z-10"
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

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full text-red-500 duration-200 ease-out hover:bg-red-100"
                    onClick={() => removePhoneField(field.id)}
                  >
                    <CrossIcon className="h-5 w-5" />
                  </Button>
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

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full text-red-500 duration-200 ease-out hover:bg-red-100"
                    onClick={() => removeEmailField(field.id)}
                  >
                    <CrossIcon className="h-4 w-4" />
                  </Button>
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
              <Select defaultValue="bangladesh">
                <SelectTrigger
                  variant="primary"
                  size="sm"
                  className="border-neutral-1100/31 text-neutral-1100 w-full max-w-96 rounded-sm bg-white"
                >
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent
                  variant="primary"
                  className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white"
                >
                  <SelectItem
                    className="hover:bg-purple-100"
                    value="bangladesh"
                  >
                    Bangladesh
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                District
              </Label>
              <Select>
                <SelectTrigger
                  variant="primary"
                  size="sm"
                  className="border-neutral-1100/31 text-neutral-1100 w-95 rounded-sm bg-white placeholder:text-neutral-500"
                >
                  <SelectValue placeholder="e.g., Dhaka, Chattogram" />
                </SelectTrigger>
                <SelectContent
                  variant="primary"
                  className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white"
                >
                  <SelectItem className="hover:bg-purple-100" value="dhaka">
                    Dhaka
                  </SelectItem>
                  <SelectItem
                    className="hover:bg-purple-100"
                    value="chattogram"
                  >
                    Chattogram
                  </SelectItem>
                  <SelectItem className="hover:bg-purple-100" value="rajshahi">
                    Rajshahi
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                City / Town
              </Label>
              <Select>
                <SelectTrigger
                  variant="primary"
                  size="sm"
                  className="border-neutral-1100/31 text-neutral-1100 w-95 rounded-sm bg-white placeholder:text-neutral-500"
                >
                  <SelectValue placeholder="e.g., Dhaka" />
                </SelectTrigger>
                <SelectContent
                  variant="primary"
                  className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white"
                >
                  <SelectItem className="hover:bg-purple-100" value="dhaka">
                    Dhaka
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Post Code
              </Label>
              <Input
                variant="primary"
                className="border-neutral-1100/31 text-neutral-1100 h-8 w-28 rounded-sm bg-white px-3 placeholder:text-neutral-500"
                placeholder="e.g., 1209"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Street / Area
              </Label>
              <Textarea
                variant="primary"
                rows={3}
                className="border-neutral-1100/31 text-neutral-1100 max-w-196.5 rounded-sm bg-white placeholder:text-neutral-500"
                placeholder="House 12, Road 5, Dhanmondi"
              />
            </div>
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
