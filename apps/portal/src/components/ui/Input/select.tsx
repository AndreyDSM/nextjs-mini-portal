"use client";

import { cn } from "@/src/core/utils/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  className?: string;
}

export function Select({
  label,
  error,
  options,
  className,
  ...rest
}: SelectProps) {
  const selectClass = cn(
    "h-10 px-3 rounded-md border text-sm w-full",
    "border-gray-300 bg-white",
    "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    error && "border-red-500 focus:ring-red-400"
  );

  return (
    <div className={cn("flex flex-col w-full", className)}>
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <select {...rest} className={selectClass}>
        <option value="">Selecione...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <span className="text-xs text-red-600 mt-1">{error}</span>}
    </div>
  );
}
