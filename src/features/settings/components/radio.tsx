import React from "react";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const RadioItem = ({
  value,
  currentValue,
  label,
}: {
  value: string;
  currentValue: string;
  label: string;
}) => {
  return (
    <label
      htmlFor={value}
      className={cn(
        "flex items-center justify-between w-full cursor-pointer select-none",
        "text-gray-400 hover:text-blue-500 focus-within:text-blue-500",
        "font-bold text-sm"
      )}
    >
      <span className="font-normal text-gray-500 text-base">{label}</span>
      <div className="relative flex items-center h-8 w-8 rounded-[10px] p-1.5 ml-1.5 group-hover:bg-muted">
        <RadioGroupItem
          value={value}
          id={value}
          className={cn(
            "h-full w-full rounded-full border-2",
            currentValue === value
              ? "border-primary bg-primary/10"
              : "border-gray-300",
            "relative"
          )}
        >
          {/* Custom inner dot for checked state */}
          {currentValue === value && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="!h-8 !w-8 rounded-full bg-primary" />
            </span>
          )}
        </RadioGroupItem>
      </div>
    </label>
  );
};

export default RadioItem;
