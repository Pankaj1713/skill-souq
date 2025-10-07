export const CourseCardSkeleton = () => {
    return (
      <div className="border border-[#D6DCD8] rounded-[10px] p-4 mb-2 animate-pulse">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Image skeleton */}
          <div>
            <div className="w-full h-[200px] sm:w-[87px] sm:h-[87px] bg-gray-200 rounded-[10px]" />
          </div>
  
          {/* Content skeleton */}
          <div className="sm:flex-1 space-y-3">
            <div className="h-5 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="h-4 bg-gray-200 rounded w-1/3 mt-4" />
          </div>
        </div>
  
        {/* Bottom skeleton */}
        <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-center sm:text-start w-full sm:w-auto">
              <div className="h-5 bg-gray-200 rounded w-48 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-32" />
            </div>
            <div className="h-10 bg-gray-200 rounded w-32" />
          </div>
        </div>
      </div>
    );
  };
  