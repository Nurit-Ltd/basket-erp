import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CrossIcon, ValidIcon } from "@/components/shared/svg";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

const AddTagModal = ({ onClose }) => {
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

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
    <div className="border-neutral-1100/6 mx-auto max-w-120 rounded-lg border-4 bg-white md:w-208">
      {/* Header */}
      <div className="flex items-center justify-between p-8 pb-6">
        <h1 className="text-neutral-1100 text-2xl font-semibold">
          Add Tags to Customers in Bulk
        </h1>

        <Button
          onClick={onClose}
          className="h-6 w-6 rounded-sm border border-red-400 text-red-500 transition-colors hover:bg-red-50"
        >
          <CrossIcon className="size-5" />
        </Button>
      </div>

      {/* Status Rows */}
      <div className="space-y-0.5 px-8 pb-8">
        <div className="mt-12.5 space-y-2">
          <div className="flex max-w-196.5 items-center justify-between">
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
                      category. Later, you can use these tags to filter, search,
                      or group customers easily.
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
            className="border-neutral-1100/31 text-neutral-1100 -mt-2 h-8 max-w-196.5 rounded-sm bg-white focus-visible:ring-0"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagInput}
          />

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <div
                  key={index}
                  className="bg-secondary border-neutral-1100/31 flex items-center gap-1 rounded-full border bg-white px-3 text-sm"
                >
                  {tag}
                  <Button
                    onClick={() => setTags(tags.filter((_, i) => i !== index))}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-neutral-1100/6 bg-neutral-1100/6 flex items-center justify-end gap-4 border-t px-8 py-4">
        <Button
          variant="ghost"
          onClick={onClose}
          className="text-neutral-1100 hover:bg-neutral-1100/6 bg-neutral-1100/3 w-24 px-3 py-2 text-sm font-semibold"
        >
          <span className="relative">
            Cancel
            <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
          </span>
        </Button>

        <Button
          onClick={onClose}
          className="h-8 rounded-sm bg-purple-800 px-6 text-white hover:bg-purple-400"
        >
          <span className="relative">
            Add Tags
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
          </span>
        </Button>
      </div>
    </div>
  );
};

export default AddTagModal;
