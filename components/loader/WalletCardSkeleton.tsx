import React from "react";

interface WalletCardSkeletonProps {
  count?: number;
}

const WalletCardSkeleton: React.FC<WalletCardSkeletonProps> = ({ count = 1 }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5 animate-pulse">
      <div className="flex-1 w-full md:w-auto text-center sm:text-start">
        <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="flex items-center justify-center sm:justify-start space-x-2 rtl:space-x-reverse mt-1">
          <div className="w-6 h-6 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    </div>
  );
};

export default WalletCardSkeleton;


