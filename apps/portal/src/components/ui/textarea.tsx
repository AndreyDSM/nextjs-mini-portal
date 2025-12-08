"use client";

import { cn } from "@/src/lib/utils";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  className?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <div className={cn("flex flex-col w-full", className)}>
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">{label}</label>
      )}

      <textarea
        className={cn(
          "min-h-[90px] px-3 py-2 rounded-md border text-sm w-full",
          "border-gray-300 bg-white",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
          error && "border-red-500 focus:ring-red-400",
        )}
        {...props}
      />

      {error && <span className="text-xs text-red-600 mt-1">{error}</span>}
    </div>
  );
}
