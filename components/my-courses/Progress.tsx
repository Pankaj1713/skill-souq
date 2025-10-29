"use client";

import { toast } from "sonner";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import moment from "moment";
import useTranslation from "@/hooks/useTranslation";

import { getMyCourses } from "@/api/user/ApiService";
import emptyImage from "@/app/assets/images/empty.svg";
import { CourseCardSkeleton } from "../loader/MyCourseCardSkeleton";
import RatingModal from "../modal/RatingModal";

const Progress = ({ value }: any) => {
  const { t } = useTranslation();

  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [ratingModal, setRatingModal] = useState({
    isOpen: false,
    courseId: "",
    courseTitle: "",
  });

  const courseHandler = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await getMyCourses(
        value === "Progress" ? "in_progress" : "completed"
      );
      setCourses(response.data.meta);
      setLoading(false);
    } catch (error: any) {
      console.error("My courses API error:", error);
      
      // If it's a network error or 500 error, retry up to 3 times
      if (retryCount < 3 && (
        error?.code === 'NETWORK_ERROR' || 
        error?.response?.status >= 500 ||
        error?.message?.includes('timeout') ||
        error?.message?.includes('network')
      )) {
        console.log(`Retrying my-courses API call (attempt ${retryCount + 1})`);
        setTimeout(() => {
          courseHandler(retryCount + 1);
        }, 1000 * (retryCount + 1)); // Exponential backoff
        return;
      }
      
      // Show error only if all retries failed or it's a different type of error
      if (retryCount >= 3) {
        toast.error(
          error?.response?.data?.message ||
            t("UPDATE.MY_COURSES_PROGRESS.SOMETHING_WENT_WRONG")
        );
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    courseHandler();
  }, [value]); // Add value as dependency to refetch when tab changes

  const handleRatingClick = (courseId: string, courseTitle: string) => {
    setRatingModal({
      isOpen: true,
      courseId,
      courseTitle,
    });
  };

  const handleRatingModalClose = () => {
    setRatingModal({
      isOpen: false,
      courseId: "",
      courseTitle: "",
    });
  };

  const handleRatingSubmitted = () => {
    // Optionally refresh the courses list or show success message
    courseHandler();
  };

  return (
    <div>
      {loading
        ? Array(3)
            .fill(null)
            .map((_, i) => <CourseCardSkeleton key={i} />)
        : courses.map((course: any) => {
            const allVideosWithSection = course.course.section.flatMap(
              (sec: any, index: any) =>
                sec.syllabus.map((video: any, i: any) => ({
                  ...video,
                  sectionTitle: sec.title,
                  sectionIndex: index,
                  videoIndex: i,
                  sectionLength: course.course.section.length,
                  videoLength: course.course.section[index].syllabus.length,
                }))
            );

            const lastTrueIndex = allVideosWithSection
              .map((x: any, i: any) => i)
              .reverse()
              .find((i: any) => allVideosWithSection[i].isCompleted);

            let video;
            if (lastTrueIndex < allVideosWithSection.length - 1) {
              video = allVideosWithSection[lastTrueIndex + 1];
            } else if (lastTrueIndex === allVideosWithSection.length - 1) {
              video = {
                title: "Assignment",
                duration: +course.course.assementDuration * 60,
              };
            } else {
              video = allVideosWithSection[0];
            }

            return (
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
                      {course?.percentage
                        ? course.percentage + "%"
                        : "Not Started"}
                    </p>
                  </div>
                </div>
                <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="text-center sm:text-start">
                      <h5 className="text-[18px] text-[#111111] font-medium">
                        {value === "Progress"
                          ? course?.percentage
                            ? video?.title
                            : course.course.section[0]?.syllabus[0]?.title
                          : "Course completed successfully"}
                      </h5>
                      <p className="text-sm text-[#696E6A] mt-1">
                        {value === "Progress"
                          ? course?.percentage
                            ? video?.duration < 60
                              ? `${Math.round(video?.duration)} seconds`
                              : `${Math.round(video?.duration / 60)} minutes`
                            : course.course.section[0]?.syllabus[0]?.duration <
                              60
                            ? `${Math.round(
                                course.course.section[0]?.syllabus[0]?.duration
                              )} seconds`
                            : `${Math.round(
                                course.course.section[0]?.syllabus[0]
                                  ?.duration / 60
                              )} minutes`
                          : moment(course.updatedAt).format("DD/MM/YYYY")}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      {value === "Progress" ? (
                        <button
                          className="primary-button w-full sm:w-auto"
                          onClick={() => {
                            router.push(`/my-course/${course.course._id}`);
                          }}
                        >
                          {course?.percentage ? "Continue" : "Get Started"}
                        </button>
                      ) : (
                        <>
                          <button
                            className="outline-secondary-button w-full sm:w-auto"
                            onClick={() => {
                              handleRatingClick(
                                course.course._id,
                                course.course.title
                              );
                            }}
                          >
                            Rate Course
                          </button>
                          <button
                            className="primary-button w-full sm:w-auto"
                            onClick={() => {
                              router.push(`/congratulations`);
                            }}
                          >
                            View & Download Certificate
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      {!loading && courses?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t("UPDATE.MY_COURSES_PROGRESS.NO_DATA_FOUND")}
          </h1>
        </div>
      )}

      {/* Rating Modal */}
      <RatingModal
        isOpen={ratingModal.isOpen}
        onClose={handleRatingModalClose}
        courseId={ratingModal.courseId}
        courseTitle={ratingModal.courseTitle}
        onRatingSubmitted={handleRatingSubmitted}
      />
    </div>
  );
};

export default Progress;
