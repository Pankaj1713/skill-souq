import React from "react";

const CartLoader = () => {
  return (
    <div className="flex gap-4 border rounded-lg items-start animate-pulse">
      {/* Image Skeleton */}
      <div className="w-52 h-40 bg-gray-200 rounded-md"></div>

      <div className="mt-4 flex-1 space-y-3">
        {/* Title */}
        <div className="h-5 w-60 bg-gray-200 rounded"></div>
        {/* Author */}
        <div className="h-4 w-32 bg-gray-200 rounded"></div>
        {/* Price */}
        <div className="h-5 w-20 bg-gray-200 rounded"></div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <div className="h-4 w-20 bg-gray-200 rounded"></div>
          <div className="h-4 w-28 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default CartLoader;
