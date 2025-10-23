import React from "react";

interface RewardCardSkeletonProps {
  count?: number;
}

const RewardCardSkeleton: React.FC<RewardCardSkeletonProps> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="relative min-h-60 overflow-hidden rounded-[20px] custom-shadow-2 border-2 border-transparent animate-pulse bg-gray-50"
        >

          {/* Card Content Skeleton */}
          <div className="p-4 text-center space-y-3">
            {/* Status Badge Skeleton */}
            <div className="flex items-center justify-center mb-3">
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>

            {/* Coins Earned Section Skeleton */}
            <div className="bg-gray-200 rounded-lg p-3 mb-3">
              <div className="flex items-center justify-center">
                <div className="w-6 h-6 bg-gray-300 rounded-full mr-2"></div>
                <div className="h-5 bg-gray-300 rounded w-20"></div>
              </div>
            </div>

            {/* Reward Title and Details Skeleton */}
            <div className="text-center space-y-2">
              <div className="h-4 bg-gray-200 rounded w-24 mx-auto"></div>
              <div className="h-3 bg-gray-200 rounded w-32 mx-auto"></div>
              <div className="h-3 bg-gray-200 rounded w-20 mx-auto"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RewardCardSkeleton;


