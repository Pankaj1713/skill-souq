"use client";

import CourseCard from "../card/CourseCard";
import CardLoader from "../loader/CardLoader";
import useTranslation from "@/hooks/useTranslation";

const CourseRangeSection = ({ title, data, loading }: any) => {
    const { t } = useTranslation();

  return (
    <div className="py-6 md:py-12 bg-backgroundColor dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        {/* Heading */}
        <h2 className="capitalize text-3xl md:text-4xl font-semibold text-gray-900 text-center md:text-start mb-6">
          {title}
        </h2>

        {/* Cards */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
          {loading
            ? [1, 2, 3, 4, 5, 6, 7].map((course) => <CardLoader key={course} />)
            : data.map((course: any) => (
                <CourseCard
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
              {t('UPDATE.COURSE_RANGE.NO_COURSES_FOUND')}
            </h1>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default CourseRangeSection;
