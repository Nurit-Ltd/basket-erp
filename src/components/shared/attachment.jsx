import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, FileIcon } from "lucide-react";
import {
  UploadCircleIcon,
  UploadCircleIconHover,
} from "@/components/shared/svg";
import Image from "next/image";

const Attachment = ({
  accept = ".pdf,.jpg,.jpeg,.png,.doc,.docx",
  maxSizeMB = 5,
  onFilesChange,
}) => {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const getFileType = (name) => {
    const ext = name.split(".").pop()?.toLowerCase();
    if (!ext) return "other";
    if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return "image";
    if (["pdf"].includes(ext)) return "pdf";
    return "other";
  };

  const formatFileSize = (size) => {
    if (size < 1024) return `${size} B`;
    else if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    else return `${(size / 1024 / 1024).toFixed(1)} MB`;
  };

  const handleFiles = (selectedFiles) => {
    if (!selectedFiles) return;

    const newFiles = Array.from(selectedFiles)
      .filter((file) => file.size / 1024 / 1024 <= maxSizeMB)
      .map((file) => ({
        file,
        id: crypto.randomUUID(),
        url: URL.createObjectURL(file),
      }));

    if (newFiles.length < selectedFiles.length) {
      alert(`Some files exceed the ${maxSizeMB}MB limit and were skipped.`);
    }

    const updatedFiles = [...files, ...newFiles];
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (id) => {
    const updatedFiles = files.filter((f) => f.id !== id);
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
  };

  return (
    <div>
      <div
        className="group border-neutral-1100/31 mx-auto h-24 cursor-pointer rounded-lg border-2 border-dashed bg-white py-2 text-center transition-colors hover:border-neutral-500 hover:bg-purple-100"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <Input
          type="file"
          multiple
          ref={fileInputRef}
          className="hidden"
          accept={accept}
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex flex-col items-center">
          <div className="border-px relative cursor-pointer rounded-full border-purple-200 p-2">
            <UploadCircleIcon className="h-6 w-6 text-purple-600 opacity-100 transition-all duration-300 ease-in-out group-hover:opacity-0 group-active:opacity-0" />
            <UploadCircleIconHover className="absolute inset-0 m-auto h-6 w-6 text-purple-700 opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100 group-active:opacity-100" />
          </div>

          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold text-purple-700">
              Click to Upload
            </span>
            <span className="text-neutral-1100">or Drag & Drop</span>
          </div>
        </div>
      </div>

      <div className="mt-1">
        <p className="text-xs font-medium text-neutral-700">
          You can upload files up to {maxSizeMB}MB in size
        </p>
      </div>

      {files.length > 0 && (
        <div className="mt-2 grid grid-cols-3 gap-1">
          {files.map((file) => {
            const fileType = getFileType(file.file.name);
            return (
              <div
                key={file.id}
                className="border-neutral-1100/6 relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-sm border bg-transparent text-sm font-medium duration-200 ease-out hover:border-purple-600"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden">
                  {fileType === "image" ? (
                    <Image
                      src={file.url}
                      alt={file.file.name}
                      width={64}
                      height={64}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : fileType === "pdf" ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-purple-100">
                      <FileIcon className="h-5 w-5 text-purple-600" />
                      <span className="mt-1 text-[10px] font-bold text-purple-600">
                        PDF
                      </span>
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-neutral-200">
                      <FileIcon className="h-6 w-6 text-neutral-500" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col overflow-hidden pr-6">
                  <p
                    className="text-neutral-1100 max-w-[20ch] truncate text-sm font-semibold tracking-[0.02em]"
                    title={file.file.name}
                  >
                    {file.file.name}
                  </p>
                  <span className="text-[11px] font-medium tracking-[0.02em] text-neutral-500">
                    {formatFileSize(file.file.size)}
                  </span>
                </div>

                <Button
                  onClick={() => removeFile(file.id)}
                  className="group text-neutral-1100 absolute top-1 right-1 size-7 rounded-sm bg-transparent px-0 duration-200 ease-out hover:bg-red-100 hover:text-red-700"
                >
                  <X className="size-4 duration-200 ease-out" />
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Attachment;
