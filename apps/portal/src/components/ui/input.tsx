"use client";

import { InputMasked } from "./input-masked";
import { cn } from "@/src/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  mask?: string;
  className?: string; // aplicado no wrapper
}

export function Input({ label, error, mask, className, ...rest }: InputProps) {
  const inputClass = cn(
    "h-10 px-3 rounded-md border text-sm w-full",
    "border-gray-300 bg-white",
    "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    error && "border-red-500 focus:ring-red-400"
  );

  // 🔹 Se tiver máscara → encaminha para InputMasked
  if (mask) {
    return (
      <InputMasked
        label={label}
        mask={mask}
        value={rest.value as string}
        className={className}
        error={error}
        onChange={(e) => rest.onChange?.(e)}
        onBlur={rest.onBlur} // repassa corretamente!
      />
    );
  }

  return (
    <div className={cn("flex flex-col w-full", className)}>
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">{label}</label>
      )}

      <input {...rest} className={inputClass} />

      {error && <span className="text-xs text-red-600 mt-1">{error}</span>}
    </div>
  );
}
