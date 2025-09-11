"use client";

import CourseCard from "../card/CourseCard";
import CardLoader from "../loader/CardLoader";

const MyCourseInstructor = ({ data, loading }: any) => {
  return (
    <div className="">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? [1, 2, 3, 4, 5, 6, 7].map((course) => <CardLoader key={course} />)
            : data.map((course: any) => (
                <CourseCard
                  type="instructor"
                  course={course}
                  key={course._id}
                  link={`/course/${course._id}`}
                />
              ))}
        </div>
        {!loading && data?.length === 0 && (
          <div className="flex justify-center items-center h-[20vh]">
            <div className="flex flex-col items-center justify-center">
              <h1 className="capitalize text-3xl font-bold text-center">
                No Courses Found
              </h1>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourseInstructor;
