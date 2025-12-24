"use client";

import { useEffect, useState } from "react";
import { cn } from "@/src/core/utils/utils";
import { formatCurrencyBR } from "@/src/core/utils/utils";

interface CurrencyInputProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  placeholder,
  disabled,
  error,
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    setDisplayValue(formatCurrencyBR(value || 0));
  }, [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // remove tudo que não é número
    const raw = e.target.value.replace(/\D/g, "");

    // transforma em centavos
    const numericValue = Number(raw) / 100;

    onChange(numericValue);
  }

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        type="text"
        value={displayValue}
        placeholder={placeholder}
        disabled={disabled}
        onChange={handleChange}
        className={cn(
          "h-10 px-3 rounded-md border text-sm w-full",
          "border-gray-300 bg-white",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
          error && "border-red-500 focus:ring-red-400"
        )}
      />

      {error && (
        <span className="text-xs text-red-600 mt-1">{error}</span>
      )}
    </div>
  );
}
