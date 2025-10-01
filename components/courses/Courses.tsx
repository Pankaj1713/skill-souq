"use client";

import React from "react";
import CoursesBanner from "./CoursesBanner";
import CourseSectionDetail from "./CoursesSection";
import CourseSection from "../home/CourseSection";
import JoinForFreeToday from "./JoinForFreeToday";

const Courses = ({ data ,totalCount,pageNumber,category,callApi}: any) => {
  return (
    <div>
      <div>
        <CoursesBanner />
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <CourseSectionDetail data={data} totalCount={totalCount} pageNumber={pageNumber} category={category} callApi={callApi}/>
      </div>
      <CourseSection />
      <JoinForFreeToday />
    </div>
  );
};

export default Courses;
