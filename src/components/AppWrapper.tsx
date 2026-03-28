// components/AppWrapper.tsx
"use client";

import { useInitAuth } from "@/hooks/useInitAuth";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const isLoading = useInitAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a10]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return <>{children}</>;
}