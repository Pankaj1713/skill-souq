import React from "react";

interface GiftCardSkeletonProps {
  count?: number;
}

const GiftCardSkeleton: React.FC<GiftCardSkeletonProps> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse"
        >
          {/* Gift Card Header */}
          <div className="relative h-48 bg-gray-200">
            <div className="absolute inset-0 bg-gray-300"></div>
            
            {/* Coins Badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-gray-300 h-6 w-16 rounded-full"></div>
            </div>
          </div>

          {/* Gift Card Content */}
          <div className="p-6">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
            
            {/* Value and Code Section */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-gray-200 h-6 w-16 rounded-full"></div>
                <div className="h-8 bg-gray-200 rounded w-12"></div>
              </div>
            </div>

            {/* Gift Card Code */}
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                  <div className="h-6 bg-gray-200 rounded w-24"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 bg-gray-200 rounded w-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GiftCardSkeleton;


