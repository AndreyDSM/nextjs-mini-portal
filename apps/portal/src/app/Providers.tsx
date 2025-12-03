"use client";

import { ToastProvider } from "@/src/components/ui/toast/ToastProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToastProvider>
        {children}
      </ToastProvider>
    </>
  );
}
