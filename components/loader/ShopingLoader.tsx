"use client";

import React from "react";
import useTranslation from "@/hooks/useTranslation";

export default function ShoppingCartSkeleton() {
    const { t } = useTranslation();

  return (
    <div className="">
      <div className="mx-auto">
        <h1 className="mb-6 text-2xl font-semibold text-gray-800">
          {t('UPDATE.SHOPPING_CART.SHOPPING_CART')}
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex rounded-lg border bg-white p-4 shadow-sm"
              >
                <div className="h-28 w-40 rounded-md bg-gray-200" />
                <div className="ml-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="h-5 w-2/3 rounded bg-gray-200" />
                    <div className="mt-2 h-4 w-1/4 rounded bg-gray-200" />
                    <div className="mt-2 h-5 w-24 rounded bg-gray-200" />
                  </div>
                  <div className="mt-3 flex items-center space-x-4">
                    <div className="h-4 w-16 rounded bg-gray-200" />
                    <div className="h-4 w-24 rounded bg-gray-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right section - summary */}
          <div className="h-[500px] rounded-lg border bg-white p-5 shadow-sm md:w-1/4 w-full">
            <div className="mb-4 h-5 w-24 rounded bg-gray-200" />
            <div className="mb-6 h-6 w-32 rounded bg-gray-200" />

            <div className="mb-4 flex items-center space-x-3">
              <div className="h-4 w-4 rounded bg-gray-200" />
              <div className="h-4 w-44 rounded bg-gray-200" />
            </div>

            <div className="mb-6 h-10 w-full rounded bg-gray-200" />

            <div className="mb-3 h-5 w-24 rounded bg-gray-200" />
            <div className="flex space-x-2">
              <div className="h-10 flex-1 rounded bg-gray-200" />
              <div className="h-10 w-20 rounded bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
