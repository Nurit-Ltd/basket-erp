"use client";

import * as React from "react";
import { X, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  CalendarIcon,
  SaveCheckIcon,
  ValidIcon,
} from "@/components/shared/svg";

export default function ReceiveItemModal({ onClose }) {
  const [date, setDate] = React.useState("17 Nov 2025");
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);

  const [isDamaged, setIsDamaged] = React.useState(false);

  return (
    <div className="max-w-108 overflow-hidden rounded-xl border-none bg-white shadow-xl">
      <div className="space-y-8 px-6 py-6">
        <div className="mb-6 flex flex-row items-center justify-between">
          <h2 className="text-neutral-1100 text-xl font-semibold">
            Receive Item
          </h2>
          <Button className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-red-500 text-red-500 transition-colors hover:bg-red-50">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="mb-0">
          <div className="space-y-4">
            <div>
              <Label className="text-neutral-1100 ml-1 text-sm font-medium">
                Received From
              </Label>
              <Input
                readOnly
                value="Pathao"
                className="border-neutral-1100/3 text-neutral-1100 bg-neutral-1100/3 h-8 text-sm focus-visible:ring-0"
              />
            </div>

            <div className="">
              <Label
                htmlFor="receive-date"
                className="text-neutral-1100 ml-1 text-sm font-medium"
              >
                Receive Date <span className="-ml-1 text-red-500">*</span>
              </Label>

              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="receive-date"
                    variant="outline"
                    className={`border-neutral-1100/31 text-neutral-1100 relative flex h-8 w-61 items-center justify-between gap-2 rounded-sm bg-white text-left text-sm font-normal duration-300 hover:border-transparent hover:ring-2 hover:ring-purple-600 ${isCalendarOpen ? "shadow-input-stroke border-transparent ring-1 ring-purple-600" : ""}`}
                  >
                    <span
                      className={
                        date ? "text-neutral-1100" : "text-neutral-500"
                      }
                    >
                      {date ? format(date, "dd MMM yyyy") : "Select date"}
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
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    variant="purple"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
        <div className="bg-neutral-1100/6 my-4 h-px w-full"></div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="damaged"
            checked={isDamaged}
            onCheckedChange={(checked) => setIsDamaged(!!checked)}
            className="border-neutral-1100/31 relative h-4 w-4 cursor-pointer rounded border before:absolute before:top-1/2 before:left-1/2 before:h-8 before:w-8 before:-translate-x-1/2 before:-translate-y-1/2 before:scale-0 before:rounded-full before:bg-purple-600 before:opacity-0 before:transition-all before:content-[''] hover:before:scale-100 hover:before:opacity-10 data-[state=checked]:border-purple-600 data-[state=checked]:bg-purple-600 data-[state=checked]:text-white [&>span]:relative [&>span]:z-10"
          />
          <div className="flex items-center gap-1.5">
            <Label
              htmlFor="damaged"
              className="cursor-pointer text-sm font-medium text-neutral-700"
            >
              Item is Damaged
            </Label>
            <span className="group relative inline-flex items-center">
              {/* Icon */}
              <span className="text-neutral-1100 cursor-pointer">
                <ValidIcon />
              </span>

              <span className="pointer-events-none absolute bottom-full -left-6 z-50 mb-3 scale-95 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                <span className="bg-neutral-1100 before:bg-neutral-1100 relative block w-[420px] rounded-lg px-3 py-3 text-sm leading-relaxed text-white shadow-2xl before:absolute before:-bottom-2 before:left-6 before:h-4 before:w-4 before:rotate-45 before:content-['']">
                  <p className="mb-2 text-sm font-medium text-white">
                    Mark as Damaged
                  </p>

                  {/* Description */}
                  <p className="text-sm font-normal text-neutral-300">
                    Make sure to check if the product can’t be sold again. The
                    system won’t add it back to your inventory.
                  </p>
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="border-neutral-1100/6 flex justify-end gap-2 border-t bg-neutral-100 px-6 py-6">
        <Button
          onClick={onClose}
          variant="ghost"
          className="bg-neutral-1100/3 text-neutral-1100 px-6 py-2 text-sm font-semibold"
        >
          <span className="relative">
            Cancel
            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
          </span>
        </Button>
        <Button
          onClick={onClose}
          className="rounded-sm bg-purple-800 px-6 py-2 text-white hover:bg-purple-600"
        >
          <SaveCheckIcon />
          <span className="relative">
            Save
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>
    </div>
  );
}
