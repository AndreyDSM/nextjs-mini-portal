"use client";

import { InputMasked } from "./input-masked";
import { cn } from "@/src/core/utils/utils";
import type { FactoryArg } from "imask";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  mask?: FactoryArg;
  className?: string;
}

export function Input({ label, error, mask, className, ...rest }: InputProps) {
  const inputClass = cn(
    "h-10 px-3 rounded-md border text-sm w-full",
    "border-gray-300 bg-white",
    "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    error && "border-red-500 focus:ring-red-400"
  );

  if (mask) {
    return (
      <InputMasked
        label={label}
        mask={mask}
        value={rest.value as string}
        className={className}
        error={error}
        onChange={(e) => rest.onChange?.(e)}
        onBlur={rest.onBlur}
      />
    );
  }

  return (
    <div className={cn("flex flex-col w-full", className)}>
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input {...rest} className={inputClass} />

      {error && <span className="text-xs text-red-600 mt-1">{error}</span>}
    </div>
  );
}
