import React from "react";

import CoursesBanner from "../../../components/courses/CoursesBanner";
import CourseSection from "../../../components/courses/CoursesSection";
import CourseRangeSection from "../../../components/courses/CoursesRange";
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";

const Courses = () => {
  return (
    <div>
      <div>
        <CoursesBanner />
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <CourseSection />
      </div>
      <CourseRangeSection />
      <JoinForFreeToday />
    </div>
  );
};

export default Courses;
