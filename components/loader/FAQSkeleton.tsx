import React from "react";

interface FAQSkeletonProps {
  count?: number;
}

const FAQSkeleton: React.FC<FAQSkeletonProps> = ({ count = 5 }) => {
  return (
    <div className="space-y-6">
      {/* Search and Filter Section Skeleton */}
      <div className="space-y-4">
        {/* Search Input Skeleton */}
        <div className="relative">
          <div className="w-full h-[50px] bg-gray-200 rounded-[5px] animate-pulse"></div>
        </div>

        {/* Filter Buttons Skeleton */}
        <div className="flex flex-wrap gap-2">
          <div className="h-10 bg-gray-200 rounded-lg w-20 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-24 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded-lg w-28 animate-pulse"></div>
        </div>
      </div>

      {/* FAQ Items Skeleton */}
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg shadow-sm animate-pulse"
          >
            <div className="w-full flex items-center justify-between p-6">
              <div className="flex-1 pr-4">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="w-5 h-5 bg-gray-200 rounded flex-shrink-0"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSkeleton;


