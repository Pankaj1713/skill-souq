"use client";

import { toast } from "sonner";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { getMyCourses } from "@/api/user/ApiService";
import emptyImage from "@/app/assets/images/empty.svg";
import { CourseCardSkeleton } from "../loader/MyCourseCardSkeleton";

const Progress = ({ value }: any) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  const courseHandler = async () => {
    console.log("value", value);
    try {
      setLoading(true);
      const response = await getMyCourses(
        value === "Progress" ? " in_progress" : "completed"
      );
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
                      {value === "Progress"
                        ? "Introduction to TCP/IP "
                        : "Course completed successfully"}
                    </h5>
                    <p className="text-sm text-[#696E6A] mt-1">
                      {value === "Progress"
                        ? "Video (7 minutes)"
                        : "12/Apr/2025"}
                    </p>
                  </div>
                  <button
                    className="primary-button"
                    onClick={() =>
                      router.push(`/my-course/${course.course._id}`)
                    }
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          ))}
      {!loading && courses?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="mx-auto text-3xl font-bold text-secondary">
            No Data Found
          </h1>
        </div>
      )}
    </div>
  );
};

export default Progress;
