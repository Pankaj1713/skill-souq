"use client";

import { toast } from "sonner";
import React, { useEffect, useState } from "react";

import { getMyCourses } from "@/api/user/ApiService";
import { CourseCardSkeleton } from "../loader/MyCourseCardSkeleton";
import { useRouter } from "next/navigation";

const Progress = () => {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  const courseHandler = async () => {
    setLoading(true);
    try {
      const response = await getMyCourses("in_progress");
      setCourses(response.data.meta);
      setLoading(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    courseHandler();
  }, []);

  return (
    <div>
      {loading
        ? Array(3)
            .fill(null)
            .map((_, i) => <CourseCardSkeleton key={i} />)
        : courses.map((course: any) => (
            <div
              className="border border-[#D6DCD8] rounded-[10px] p-4 mb-2"
              key={course._id}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div>
                  <img
                    className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]"
                    src={course.course.courseImages[0]}
                    alt="OV Hero Img"
                  />
                </div>
                <div className="sm:flex-1">
                  <div>
                    <h5 className="text-[18px] text-[#111111] font-semibold">
                      {course.course.title}
                    </h5>
                    <p className="text-sm text-[#696E6A] mt-2">
                      {course?.course?.instructor?.name}
                    </p>
                  </div>
                  <p className="text-sm text-[#696E6A] mt-3">
                    Course •{" "}
                    {course.lastWatchedSectionIndex == 0 &&
                      course.lastWatchedSyllabusIndex == 0 &&
                      "Not Started"}
                  </p>
                </div>
              </div>
              <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="text-center sm:text-left">
                    <h5 className="text-[18px] text-[#111111] font-medium">
                      Introduction to TCP/IP
                    </h5>
                    <p className="text-sm text-[#696E6A] mt-1">
                      Video (7 minutes)
                    </p>
                  </div>
                  <button className="primary-button" onClick={()=>router.push(`/my-course/${course.course._id}`)}>Get Started</button>
                </div>
              </div>
            </div>
          ))}
    </div>
  );
};

export default Progress;
