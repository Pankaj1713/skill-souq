"use client";

import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import Footer from "@/components/home/Footer";
import Header from "@/components/HeaderComponent/MainHeader";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <Suspense
        fallback={
          <div className="h-screen w-screen flex justify-center items-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        }
      >
        <main className="flex-grow">{children}</main>
      </Suspense>

      <Footer />
    </div>
  );
}
