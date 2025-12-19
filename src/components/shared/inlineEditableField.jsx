import {
  useState,
  useRef,
  useLayoutEffect,
  useCallback,
  useEffect,
  useId,
} from "react";
import { PencilIcon } from "./svgs";
import { Button } from "../ui/button";
import { CheckTickIcon } from "./svg";
import { X } from "lucide-react";

// Global registry to track active editing field and cancel callbacks
const editRegistry = {
  activeId: null,
  cancelCallback: null,
};

const InlineEditableField = ({
  value,
  onSave,
  placeholder = "—",
  disabled = false,
  className = "",
  inputClassName = "",
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [draftValue, setDraftValue] = useState(value);
  const textareaRef = useRef(null);
  const measureRef = useRef(null);
  const containerRef = useRef(null);
  const fieldId = useId();

  // Determine which value to display
  const displayValue = isEditing ? draftValue : value;

  // Auto-resize textarea to fit content (height and width)
  const adjustSize = useCallback(
    (textOverride, editingOverride) => {
      const textarea = textareaRef.current;
      const measure = measureRef.current;
      const container = containerRef.current;
      if (textarea && measure && container) {
        // Use textOverride if provided (for immediate input), otherwise use displayValue
        const text =
          textOverride !== undefined
            ? textOverride || placeholder
            : displayValue || placeholder;

        // Use editingOverride if provided, otherwise use isEditing state
        const currentlyEditing =
          editingOverride !== undefined ? editingOverride : isEditing;

        // Get container width minus button space
        // When editing: 2 buttons (24px each) + gap (8px) + container gap (8px) = ~64px
        // When not editing: 1 button (24px) + gap (8px) = ~32px
        const buttonSpace = currentlyEditing ? 64 : 32;
        const maxAvailableWidth = Math.max(
          container.offsetWidth - buttonSpace,
          50,
        );

        // Measure the text width using the hidden span (single line, no wrap)
        measure.textContent = text;
        const measuredWidth = measure.offsetWidth + 16; // Add padding for cursor

        // Calculate final width - grow until max, then stay at max
        const finalWidth = Math.min(
          Math.max(measuredWidth, 50),
          maxAvailableWidth,
        );

        // Set width first
        textarea.style.width = `${finalWidth}px`;

        // Force reflow to ensure width is applied before measuring height
        void textarea.offsetHeight;

        // Now calculate height based on the new width
        textarea.style.height = "auto";
        const newHeight = Math.max(textarea.scrollHeight, 24);
        textarea.style.height = `${newHeight}px`;
      }
    },
    [displayValue, placeholder, isEditing],
  );

  // Adjust size when content changes or on mount
  useLayoutEffect(() => {
    adjustSize(undefined);
  }, [displayValue, adjustSize, isEditing]);

  // Also adjust on window resize to handle container width changes
  useEffect(() => {
    window.addEventListener("resize", adjustSize);
    return () => window.removeEventListener("resize", adjustSize);
  }, [adjustSize]);

  // Focus textarea when entering edit mode (cursor at end)
  useLayoutEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      const length = textareaRef.current.value.length;
      textareaRef.current.setSelectionRange(length, length);
    }
  }, [isEditing]);

  const handleCancelEditing = useCallback(() => {
    setDraftValue(value);
    setIsEditing(false);
    // Clear registry if this field was active
    if (editRegistry.activeId === fieldId) {
      editRegistry.activeId = null;
      editRegistry.cancelCallback = null;
    }
    // Recalculate size with non-editing button space after DOM updates
    setTimeout(() => {
      adjustSize(value, false);
    }, 0);
  }, [value, fieldId, adjustSize]);

  const handleStartEditing = () => {
    if (disabled) return;
    // Cancel any other active editing field
    if (editRegistry.activeId && editRegistry.activeId !== fieldId) {
      editRegistry.cancelCallback?.();
    }
    // Register this field as active
    editRegistry.activeId = fieldId;
    editRegistry.cancelCallback = handleCancelEditing;

    setDraftValue(value);
    setIsEditing(true);
  };

  const handleSaveEditing = () => {
    const savedValue = draftValue;
    if (savedValue !== value) {
      onSave(savedValue);
    }
    setIsEditing(false);
    // Clear registry
    if (editRegistry.activeId === fieldId) {
      editRegistry.activeId = null;
      editRegistry.cancelCallback = null;
    }
    // Recalculate size with non-editing button space after DOM updates
    setTimeout(() => {
      adjustSize(savedValue, false);
    }, 0);
  };

  const handleKeyDown = (event) => {
    if (!isEditing) return;
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSaveEditing();
    } else if (event.key === "Escape") {
      handleCancelEditing();
    }
  };

  const showEditButton = !disabled && isHovered && !isEditing;

  return (
    <div
      ref={containerRef}
      className={`flex w-full max-w-full items-start gap-2 overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hidden element to measure text width */}
      <span
        ref={measureRef}
        className="invisible absolute text-sm leading-6 whitespace-pre"
        aria-hidden="true"
      />
      <textarea
        ref={textareaRef}
        value={displayValue}
        placeholder={placeholder}
        readOnly={!isEditing}
        onChange={(e) => {
          const newValue = e.target.value;
          setDraftValue(newValue);
          // Immediately adjust size with the new value
          adjustSize(newValue);
        }}
        onKeyDown={handleKeyDown}
        rows={1}
        style={{
          wordWrap: "break-word",
          whiteSpace: "pre-wrap",
          overflowWrap: "break-word",
          maxWidth: "100%",
        }}
        className={`min-w-0 resize-none overflow-hidden rounded-none border-x-0 border-t-0 border-b bg-transparent px-0 py-0 text-sm leading-6 shadow-none duration-300 outline-none ${
          isEditing
            ? "focus:border-neutral-1100/14 border-gray-300 focus:ring-0"
            : "cursor-default border-transparent"
        } ${inputClassName}`}
        aria-label={isEditing ? "Edit value" : "Value (read-only)"}
      />

      {!isEditing ? (
        <Button
          className={`h-6 w-6 shrink-0 rounded-full bg-purple-700 px-0 !py-0 text-white transition-all duration-200 ${
            showEditButton
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-2 opacity-0"
          }`}
          aria-label="Edit"
          onClick={handleStartEditing}
          tabIndex={showEditButton ? 0 : -1}
        >
          <PencilIcon className="!h-auto !w-3.5" />
        </Button>
      ) : (
        <div className="flex shrink-0 items-center gap-2">
          <Button
            className="h-6 w-6 rounded-full bg-green-600 px-0 !py-0 text-white hover:bg-green-700"
            aria-label="Save"
            onClick={handleSaveEditing}
          >
            <CheckTickIcon className="!h-auto !w-3.5" />
          </Button>

          <Button
            className="h-6 w-6 rounded-full bg-red-700 px-0 !py-0 text-white hover:bg-red-800"
            aria-label="Cancel"
            onClick={handleCancelEditing}
          >
            <X className="!h-auto !w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default InlineEditableField;
