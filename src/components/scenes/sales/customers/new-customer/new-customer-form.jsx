"use client";

import React, { useState } from "react";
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
import { X, Plus, Info } from "lucide-react";
import Image from "next/image";
import {
  CrossIcon,
  CustomizeViewIcon,
  SaveCheckIcon,
  SettingsIcon,
  ValidIcon,
} from "@/components/shared/svg";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "@/components/ui/breadcrumb";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";

export default function NewCustomerForm() {
  const [phoneFields, setPhoneFields] = useState([
    { id: "1", country: "BD", number: "" },
    { id: "2", country: "BD", number: "" },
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
  const [open, setOpen] = useState(false);
  const [customerID, setCustomerID] = useState("CUS-202500005");

  const addPhoneField = () => {
    setPhoneFields([
      ...phoneFields,
      { id: Date.now().toString(), country: "BD", number: "" },
    ]);
  };
  const handleSave = () => {
    setOpen(false);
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

  const handleTagInput = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const trimmedTag = tagInput.trim();

      if (trimmedTag && !tags.includes(trimmedTag)) {
        setTags([...tags, trimmedTag]);
        setTagInput("");
      }
    }
  };

  return (
    <div className="font-archivo bg-white pt-6">
      <div className="mb-8 px-4">
        <Breadcrumb className="mb-1 flex gap-2">
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/"
            >
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <span className="text-xs font-semibold text-neutral-500">/</span>
          <BreadcrumbItem>
            <BreadcrumbLink
              className="text-xs font-semibold text-neutral-500"
              href="/sales/customers"
            >
              Customers
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        <h1 className="text-neutral-1100 text-2xl font-semibold">
          Create New Customer
        </h1>
      </div>
      <div className="space-y-6 bg-white px-4 py-4">
        {/* Customer Name and ID Row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Customer Name */}
          <div className="space-y-2">
            <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
              Customer Name
            </Label>
            <Input
              type="text"
              placeholder="e.g., John Doe or ABC Traders"
              className="border-neutral-1100/31 text-neutral-1100 h-8 w-196.5 rounded-sm placeholder:text-neutral-500 focus-visible:ring-0"
            />
          </div>

          {/* Customer ID */}
          <div className="space-y-2">
            <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
              Customer ID <span className="text-red-500">*</span>
            </Label>

            <div className="relative w-50">
              <Input
                type="text"
                value={customerID}
                onChange={(e) => setCustomerID(e.target.value)}
                className="text-neutral-1100 border-neutral-1100/31 h-8 w-50 rounded-sm bg-white pr-10 text-sm focus-visible:ring-0"
              />

              <Button
                type="button"
                className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-sm bg-neutral-100"
              >
                <SettingsIcon className="text-neutral-1100 h-4 w-4" />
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
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="individual" id="individual" />
              <Label
                htmlFor="individual"
                className="text-neutral-1100 cursor-pointer text-sm font-medium"
              >
                Individual
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="business" id="business" />
              <Label
                htmlFor="business"
                className="text-neutral-1100 cursor-pointer text-sm font-medium"
              >
                Business
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
      <div className="bg-neutral-100 px-4 py-4">
        <div className="space-y-10">
          {/* ================= Phone Section ================= */}
          <div className="flex items-start gap-5">
            <div className="space-y-1">
              <Label className="text-neutral-1100 text-sm font-medium">
                Phone / Mobile <span className="text-red-500">*</span>
              </Label>

              {phoneFields.map((field) => (
                <div key={field.id} className="flex items-center">
                  {/* Input Container */}
                  <div className="border-neutral-1100/31 flex h-8 w-[420px] items-center rounded-md border bg-white px-2">
                    {/* Country Select */}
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
                      <SelectTrigger className="h-8 w-23 border-none px-1 shadow-none focus:ring-0">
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

                      <SelectContent className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white">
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

                    {/* Divider */}
                    <div className="bg-neutral-1100/31 mx-2 h-8 w-px" />

                    {/* Phone Input */}
                    <Input
                      type="tel"
                      placeholder="+880 1XXXX XXXXX"
                      className="text-neutral-1100 h-8 flex-1 border-none text-sm shadow-none placeholder:text-neutral-500 focus-visible:ring-0"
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

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:bg-transparent"
                    onClick={() => removePhoneField(field.id)}
                  >
                    <CrossIcon className="h-5 w-5" />
                  </Button>
                </div>
              ))}

              {/* Add More */}
              <Button
                className="h-auto p-0 text-purple-700"
                onClick={addPhoneField}
              >
                <Plus className="h-4 w-4" />
                <span className="relative">
                  More Number
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </Button>
            </div>
            <div className="space-y-1">
              <Label className="text-neutral-1100 mb-0 text-sm font-medium">
                Email
              </Label>

              {emailFields.map((field) => (
                <div key={field.id} className="flex items-center">
                  <Input
                    type="email"
                    placeholder="e.g., john@example.com"
                    className="border-neutral-1100/31 text-neutral-1100 h-8 w-86 rounded-sm bg-white placeholder:text-neutral-500 focus-visible:ring-0"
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
                    className="h-9 w-9 text-red-500"
                    onClick={() => removeEmailField(field.id)}
                  >
                    <CrossIcon className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <Button
                className="h-auto p-0 text-indigo-600"
                onClick={addEmailField}
              >
                <Plus className="h-4 w-4" />
                <span className="relative">
                  More Email
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </Button>
            </div>
          </div>

          {/* ================= Address Section ================= */}
          <div className="space-y-4">
            <div>
              <h2 className="text-neutral-1100 text-base font-bold">Address</h2>
              <p className="text-xs text-neutral-700">
                Complete mailing or billing address of the customer.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                  Country
                </Label>
                <Select defaultValue="bangladesh">
                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 w-95 rounded-sm bg-white">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white">
                    <SelectItem
                      className="hover:bg-purple-100"
                      value="bangladesh"
                    >
                      Bangladesh
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                  District
                </Label>
                <Select>
                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 w-95 rounded-sm bg-white placeholder:text-neutral-500">
                    <SelectValue placeholder="e.g., Dhaka, Chattogram" />
                  </SelectTrigger>
                  <SelectContent className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white">
                    <SelectItem className="hover:bg-purple-100" value="dhaka">
                      Dhaka
                    </SelectItem>
                    <SelectItem
                      className="hover:bg-purple-100"
                      value="chattogram"
                    >
                      Chattogram
                    </SelectItem>
                    <SelectItem
                      className="hover:bg-purple-100"
                      value="rajshahi"
                    >
                      Rajshahi
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                  City / Town
                </Label>
                <Select>
                  <SelectTrigger className="border-neutral-1100/31 text-neutral-1100 w-95 rounded-sm bg-white placeholder:text-neutral-500">
                    <SelectValue placeholder="e.g., Dhaka" />
                  </SelectTrigger>
                  <SelectContent className="border-neutral-1100/3 pop-shadow-sm text-neutral-1100 border-4 bg-white">
                    <SelectItem className="hover:bg-purple-100" value="dhaka">
                      Dhaka
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                  Post Code
                </Label>
                <Input
                  className="border-neutral-1100/31 text-neutral-1100 h-8 w-28 rounded-sm bg-white placeholder:text-neutral-500 focus-visible:ring-0"
                  placeholder="e.g., 1209"
                />
              </div>

              <div>
                <Label className="text-neutral-1100 mb-0 ml-1 text-sm font-medium">
                  Street / Area
                </Label>
                <Textarea
                  rows={4}
                  className="border-neutral-1100/31 text-neutral-1100 h-16 w-196.5 rounded-sm bg-white placeholder:text-neutral-500 focus-visible:ring-0"
                  placeholder="House 12, Road 5, Dhanmondi"
                />
              </div>
            </div>
          </div>

          {/* ================= Tags Section ================= */}
          <div className="space-y-4">
            <div className="flex w-196.5 items-center justify-between">
              <div className="flex items-center gap-1">
                <Label className="text-neutral-1100 -mb-1 ml-1 text-sm font-medium">
                  Tags
                </Label>
                <span className="group relative inline-flex items-center">
                  {/* Icon */}
                  <span className="text-neutral-1100 cursor-pointer">
                    <ValidIcon />
                  </span>

                  <span className="pointer-events-none absolute bottom-full -left-6 z-50 mb-3 scale-95 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                    <span className="bg-neutral-1100 before:bg-neutral-1100 relative block w-[420px] rounded-lg px-5 py-4 text-sm leading-relaxed text-white shadow-2xl before:absolute before:-bottom-2 before:left-6 before:h-4 before:w-4 before:rotate-45 before:content-['']">
                      <p className="mb-2 text-sm font-medium text-white">
                        Add tags such as VIP, Wholesale, or remembered. Press{" "}
                        <span className="font-bold italic">Enter</span> or{" "}
                        <span className="font-bold italic">comma ( , )</span> to
                        add it as a tag.
                      </p>

                      {/* Description */}
                      <p className="text-sm font-normal text-neutral-300">
                        Tags help you keep customers organized by their type or
                        category. Later, you can use these tags to filter,
                        search, or group customers easily.
                      </p>
                    </span>
                  </span>
                </span>
              </div>
              <div>
                <p className="text-xs text-neutral-700">
                  Press Enter or comma ( , ) to add tag
                </p>
              </div>
            </div>

            <Input
              className="border-neutral-1100/31 text-neutral-1100 -mt-2 h-8 w-196.5 rounded-sm bg-white focus-visible:ring-0"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInput}
            />

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <div
                    key={index}
                    className="bg-secondary flex items-center gap-1 rounded-md px-3 py-1 text-sm"
                  >
                    {tag}
                    <button
                      onClick={() =>
                        setTags(tags.filter((_, i) => i !== index))
                      }
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 h-20 min-w-full border-t border-gray-200 bg-white pt-1.5 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left section: Customize Form link and Settings */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-700">Need more fields?</span>
              <Link
                href="#"
                className="font-semibold text-purple-600 hover:text-purple-700"
              >
                <span className="relative">
                  Customize Form
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </Link>
            </div>
            <div className="bg-neutral-1100/6 h-4 w-px"></div>

            <Button className="-ml-3 flex items-center gap-2 text-sm text-purple-700">
              <CustomizeViewIcon className="h-4 w-4 text-purple-700" />
              <span>
                <span className="relative">
                  Settings
                  <span className="absolute -bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                </span>
              </span>
            </Button>
          </div>

          {/* Right section: Cancel and Save Invoice buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="bg-neutral-1100/3 text-neutral-1100 w-24 py-3 text-sm font-semibold"
            >
              <span className="relative">
                Cancel
                <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
              </span>
            </Button>

            <div className="flex items-center gap-0.5">
              <Button className="rounded-sm rounded-r-none bg-purple-800 px-6 py-2 text-white hover:bg-purple-500">
                <SaveCheckIcon />
                <span className="relative">
                  Save Customer
                  <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
