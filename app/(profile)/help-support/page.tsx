"use client";

import React from "react";
import BackButtton from "@/components/auth/BackButtton";
import DynamicFAQ from "@/components/faq/DynamicFAQ";

export default function HelpSupport() {
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
        Help & Support
      </h2>
      <BackButtton title="Help & Support" />
      
      <div className="mb-10">
        <div className="mb-3">
          <h2 className="capitalize text-2xl text-[#111111] font-medium font-pepi flex items-center">
            How may we help you?
          </h2>
        </div>
      </div>
      
      <DynamicFAQ />
    </div>
  );
}
