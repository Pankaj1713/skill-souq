import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="max-w-[730px] mx-auto px-4 md:px-6 xl:px-0 flex items-center h-screen">
      <div className="text-center space-y-6">
        <h4 className="text-3xl text-[#111111] font-medium font-pepi">
          🎉 Congratulations on Your Achievement!
        </h4>
        <p className="text-[#696E6A] text-base">
          Congratulations on successfully completing your course! Your
          dedication and hard work have truly paid off.
        </p>

        <div className="flex justify-center flex-col md:flex-row  gap-3">
          <Link className="primary-button min-w-[240px]" href="/certificate">
            View Certificate
          </Link>
          {/* <button className="outline-secondary-button min-w-[240px]">
          Add Review & Rating
        </button> */}
        </div>
      </div>
    </div>
  );
};

export default page;
