"use client";

import React from "react";

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: React.ReactNode;
}

export function LoadingButton({ loading = false, children, ...props }: LoadingButtonProps) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`relative px-4 py-2 rounded-md text-sm ${
        loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 text-white"
      } ${props.className ?? ""}`}
    >
      {loading && (
        <span className="absolute left-2 top-1/2 -translate-y-1/2 animate-spin">
          ⏳
        </span>
      )}
      <span className={loading ? "opacity-50" : ""}>{children}</span>
    </button>
  );
}
