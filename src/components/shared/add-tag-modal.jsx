import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CrossIcon } from "@/components/shared/svg";
import TagsInput from "@/components/shared/tagsInput";

const AddTagModal = ({ onClose }) => {
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  return (
    <div className="border-neutral-1100/6 max-w-120 rounded-lg border-4 bg-white md:w-208">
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
        <TagsInput
          tags={tags}
          onTagsChange={setTags}
          tagInput={tagInput}
          onTagInputChange={setTagInput}
          className="max-w-196.5"
        />
      </div>

      <div className="border-neutral-1100/6 bg-neutral-1100/6 flex items-center justify-end gap-4 border-t px-8 py-4">
        <Button variant="secondaryCustom" onClick={onClose} className="px-6">
          Cancel
        </Button>

        <Button variant="primary" onClick={onClose} className="px-4">
          Add Tags
        </Button>
      </div>
    </div>
  );
};

export default AddTagModal;
