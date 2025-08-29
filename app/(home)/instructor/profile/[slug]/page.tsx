"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Educator from "../../../../../components/course-details/Educator";
import Review from "../../../../../components/course-details/Review";
import { getCoursesInstructor } from "@/api/user/ApiService";
import CourseRangeSection from "@/components/courses/CoursesRange";

const CourseTabs = () => {
  const params = useParams();
  const data = { instructor: { _id: params.slug } };
  const [totalsReviews, setTotalsReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState([]);

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getCoursesInstructor({
        instructorId: params.slug,
      });
      console.log(response.data.data);
      setCourseData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    coursesHandler();
  }, []);

  return (
    <div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-16">
        <>
          <div>
            <div className="pt-14">
              <Educator
                data={data}
                setTotalsReviews={setTotalsReviews}
                detail={true}
              />
            </div>

            <div className="pt-14">
              <Review data={data} totalsReviews={totalsReviews} />
            </div>
          </div>
        </>
      </div>
      <div className="pt-14">
        <CourseRangeSection
          title="Other Courses You May Be Interested In"
          data={courseData}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default CourseTabs;
