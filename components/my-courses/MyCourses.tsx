"use client";

import React from "react";
import Image from "next/image";

import emptyImage from "@/app/assets/images/empty.svg";
import CourseCardPage from "../card/CourseCardPage";
import useTranslation from "@/hooks/useTranslation";

import CardLoaderpage from "../loader/CardLoaderPage";

const MyCourses = ({ data, loading }: any) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading
          ? [1, 2, 3, 4].map((course) => <CardLoaderpage key={course} />)
          : data?.map((course: any) => (
              <CourseCardPage
                course={course}
                key={course._id}
                link={`/instructor/course/${course._id}`}
              />
            ))}
      </div>
      {!loading && data?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t('UPDATE.MY_COURSES_MY_COURSES.NO_DATA_FOUND')}
          </h1>
        </div>
      )}
    </>
  );
};

export default MyCourses;
