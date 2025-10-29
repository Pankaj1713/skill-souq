import React from "react";

interface NotificationSkeletonProps {
  count?: number;
}

const NotificationSkeleton: React.FC<NotificationSkeletonProps> = ({ count = 5 }) => {
  return (
    <div className="space-y-6 mt-8">

      {/* Notification Items Skeleton */}
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="flex border rounded-[12px] p-[20px] items-center gap-3 bg-gray-50 border-gray-200 animate-pulse"
          >
            <div className="flex-1 space-y-2">
              {/* Title Skeleton */}
              <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              
              {/* Message Skeleton */}
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              
              {/* Time and Type Skeleton */}
              <div className="flex items-center gap-2">
                <div className="h-3 bg-gray-200 rounded w-16"></div>
                {/* <div className="h-6 bg-gray-200 rounded w-20"></div> */}
              </div>
            </div>
            
            {/* Action Buttons Skeleton */}
            <div className="flex gap-2">
              {/* <div className="w-8 h-8 bg-gray-200 rounded-full"></div> */}
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationSkeleton;
