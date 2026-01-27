"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { ValidIcon } from "@/components/shared/svg";

export default function TagsInput({
  tags = [],
  onTagsChange,
  tagInput = "",
  onTagInputChange,
  label = "Tags",
  placeholder = "",
  showTooltip = true,
  tooltipTitle = "Add tags such as VIP, Wholesale, or remembered. Press Enter ( ⏎ ) or comma ( , ) to add it as a tag.",
  tooltipDescription = "Tags help you keep customers organized by their type or category. Later, you can use these tags to filter, search, or group customers easily.",
  showHelper = true,
  helperText = "Press Enter ( ⏎ ) or comma ( , ) to add tag",
  className = "",
}) {
  const [error, setError] = useState("");

  const handleTagInput = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const trimmedTag = tagInput.trim();

      if (trimmedTag) {
        if (tags.includes(trimmedTag)) {
          setError("Tag already exists");
          return;
        }
        onTagsChange([...tags, trimmedTag]);
        onTagInputChange("");
        setError("");
      }
    }
  };

  const removeTag = (index) => {
    onTagsChange(tags.filter((_, i) => i !== index));
  };

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Label className="text-neutral-1100 text-sm font-medium">
            {label}
          </Label>
          {showTooltip && (
            <span className="group relative inline-flex items-center">
              <span className="text-neutral-1100 cursor-pointer">
                <ValidIcon />
              </span>

              <span className="pointer-events-none absolute bottom-full -left-6 z-50 mb-3 scale-95 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                <span className="bg-neutral-1100 before:bg-neutral-1100 relative block w-[420px] rounded-lg px-5 py-4 text-sm leading-relaxed text-white shadow-2xl before:absolute before:-bottom-2 before:left-6 before:h-4 before:w-4 before:rotate-45 before:content-['']">
                  <p className="mb-2 text-sm font-medium text-white">
                    {tooltipTitle}
                  </p>

                  <p className="text-sm text-neutral-300">
                    {tooltipDescription}
                  </p>
                </span>
              </span>
            </span>
          )}
        </div>
        {showHelper && !error && (
          <div>
            <p className="text-xs text-neutral-700">{helperText}</p>
          </div>
        )}
        {error && (
          <div>
            <p className="text-xs text-red-500">{error}</p>
          </div>
        )}
      </div>

      <Input
        variant="primary"
        className={`px-3 ${error ? "border-red-500 shadow-red-200 focus:ring-red-500 focus-visible:ring-red-500" : ""}`}
        placeholder={placeholder}
        value={tagInput}
        onChange={(e) => {
          onTagInputChange(e.target.value);
          if (error) setError("");
        }}
        onKeyDown={handleTagInput}
      />

      {tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-0.5">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="bg-secondary border-neutral-1100/31 flex h-8 items-center gap-2 rounded-sm border bg-white pr-0.5 pl-3 text-sm"
            >
              <span>{tag}</span>
              <Button
                onClick={() => removeTag(index)}
                className="group text-neutral-1100 size-7 rounded-full bg-transparent px-0 duration-200 ease-out hover:bg-red-100 hover:text-red-700"
              >
                <X className="size-4 duration-200 ease-out group-hover:rotate-90" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
