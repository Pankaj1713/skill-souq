import React from "react";

import CoursesBanner from "../../../components/courses/CoursesBanner";
import CourseSection from "../../../components/courses/CoursesSection";
import CourseRangeSection from "../../../components/courses/CoursesRange";
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";

const Courses = () => {
  return (
    <div>
      <CoursesBanner />
      <CourseSection />
      <CourseRangeSection />
      <JoinForFreeToday />
    </div>
  );
};

export default Courses;
