import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const BadgeSelect = ({
  children,
  options = [],
  defaultValue = "",
  multiple = false,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(() =>
    multiple ? (Array.isArray(defaultValue) ? defaultValue : []) : defaultValue,
  );

  const handleSelect = (option) => {
    if (multiple) {
      const newSelected = selected.includes(option.label)
        ? selected.filter((item) => item !== option.label)
        : [...selected, option.label];
      setSelected(newSelected);
      onChange?.(newSelected);
      option.onClick?.(newSelected);
    } else {
      setSelected(option.label);
      onChange?.(option.label);
      option.onClick?.();
    }
  };

  const isSelected = (label) =>
    multiple ? selected.includes(label) : selected === label;

  return (
    <div className="group flex w-fit items-center gap-1">
      <div className="">{children}</div>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen} modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            className={`h-6 w-6 rounded-sm bg-purple-700 text-white transition-all duration-300 ${
              isOpen
                ? "visible translate-x-0 opacity-100"
                : "invisible translate-x-2 opacity-0 group-hover:visible group-hover:translate-x-0 group-hover:opacity-100"
            }`}
          >
            <ChevronDown className="h-auto w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          className="pop-shadow-sm border-neutral-1100/6 w-57.5 space-y-0.5 rounded-lg border-4 bg-white p-1 text-sm font-semibold [&>*:not(hr)]:cursor-pointer"
        >
          {options.map((option, index) => {
            const optionSelected = isSelected(option.label);
            return (
              <DropdownMenuItem
                key={index}
                className={`flex items-center justify-between duration-300 ${
                  optionSelected
                    ? "bg-purple-100 text-purple-800"
                    : "hover:bg-purple-100"
                }`}
                onClick={(e) => {
                  if (multiple) e.preventDefault();
                  handleSelect(option);
                }}
              >
                {option.label}
                {optionSelected && (
                  <Check className="h-4 w-4 text-purple-700" />
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default BadgeSelect;
