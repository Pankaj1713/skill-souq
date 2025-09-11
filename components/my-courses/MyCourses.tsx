import React from "react";
import Image from "next/image";

import CourseCard from "../card/CourseCard";
import CardLoader from "../loader/CardLoader";
import emptyImage from "@/app/assets/images/empty.svg";
import CourseCardPage from "../card/CourseCardPage";

const MyCourses = ({ data, loading, type }: any) => {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? [1, 2, 3, 4].map((course) => <CardLoader key={course} />)
          : data?.map((course: any) => (
              <CourseCardPage
                course={course}
                key={course._id}
                link={
                  type == "draft"
                    ? "/create-course?type=draft"
                    : `/instructor/course/${course._id}`
                }
                type={type}
              />
            ))}
      </div>
      {!loading && data?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            No Data Found
          </h1>
        </div>
      )}
    </>
  );
};

export default MyCourses;
