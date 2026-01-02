"use client";

import { IMaskInput } from "react-imask";
import { cn } from "@/src/core/utils/utils";
import React from "react";

interface MaskedInputProps {
  label?: string;
  error?: string;
  mask: any; // ✅ AQUI está a correção real
  value?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
}

export function InputMasked({
  label,
  error,
  mask,
  value,
  onChange,
  className,
  onBlur,
}: MaskedInputProps) {
  const inputClass = cn(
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

      <IMaskInput
        mask={mask}
        value={value}
        className={inputClass}
        unmask={false}
        onAccept={(val: unknown) => {
          const fakeEvent = {
            target: { value: String(val ?? "") },
          } as React.ChangeEvent<HTMLInputElement>;

          onChange?.(fakeEvent);
        }}
        onBlur={onBlur}
      />

      {error && <span className="text-xs text-red-600 mt-1">{error}</span>}
    </div>
  );
}
