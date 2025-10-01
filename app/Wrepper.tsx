"use client";

import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense
        fallback={
          <div className="h-screen w-screen flex justify-center items-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        }
      >
        <main className="flex-grow">{children}</main>
      </Suspense>
    </div>
  );
}
