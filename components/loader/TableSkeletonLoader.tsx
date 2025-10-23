import React from "react";

interface TableSkeletonLoaderProps {
  rows?: number;
  columns?: number;
}

const TableSkeletonLoader: React.FC<TableSkeletonLoaderProps> = ({ 
  rows = 5, 
  columns = 7 
}) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr
          key={rowIndex}
          className={
            rowIndex % 2 === 0
              ? "hover:bg-gray-100"
              : "bg-[#ECF0ED] hover:bg-gray-100"
          }
        >
          {Array.from({ length: columns }).map((_, colIndex) => (
            <td key={colIndex} className="p-4">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

export default TableSkeletonLoader;


