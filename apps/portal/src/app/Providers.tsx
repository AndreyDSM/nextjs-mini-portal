"use client";

import { ToastProvider } from "@/src/components/ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToastProvider>
        {children}
      </ToastProvider>
    </>
  );
}
