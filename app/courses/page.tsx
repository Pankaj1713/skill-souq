import React from "react";
import CoursesBanner from "./coursesBanner";
import CourseSection from "./coursesSection";
import CourseRangeSection from "./coursesRange";

const Courses = () => {
  return (
    <div>
      <CoursesBanner />
      <CourseSection />
      <CourseRangeSection />
    </div>
  );
};

export default Courses;
