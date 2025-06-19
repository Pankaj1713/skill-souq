import React from "react";
import CoursesBanner from "../../components/courses/coursesBanner";
import CourseSection from "../../components/courses/coursesSection";
import CourseRangeSection from "../../components/courses/coursesRange";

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
