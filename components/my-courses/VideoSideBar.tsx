"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";
import useTranslation from "@/hooks/useTranslation";

import Video from "@/components/my-courses/Video";
import { markLectureComplete } from "@/api/user/ApiService";
import Assignment from "./Assignment";
import { useIsMobile } from "@/hooks/use-mobile";
import { symbol } from "zod";

const VideoSideBar = ({ data, courseId }: any) => {
  const router = useRouter();
    const { t } = useTranslation();

  const [courseData, setCourseData] = useState(data);
  const [selectedVideo, setSelectedVideo] = useState<any>({});
  const [videoShowing, setVideoShowing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAssisgment, setIsAssisgment] = useState(false);
  const isMobile = useIsMobile();

  const allVideosWithSection = courseData.section.flatMap(
    (sec: any, index: any) =>
      sec.syllabus.map((video: any, i: any) => ({
        ...video,
        sectionTitle: sec.title,
        sectionIndex: index,
        videoIndex: i,
        sectionLength: courseData.section.length,
        videoLength: courseData.section[index].syllabus.length,
        sectionId: sec._id,
        syllabusId: video._id,
      }))
  );


  useEffect(() => {
    const lastTrueIndex = allVideosWithSection
      .map((x: any, i: any) => i)
      .reverse()
      .find((i: any) => allVideosWithSection[i].isCompleted);
    if (lastTrueIndex < allVideosWithSection.length - 1) {
      setSelectedVideo(allVideosWithSection[lastTrueIndex + 1]);
      setVideoShowing(!isMobile);
    } else if (lastTrueIndex === allVideosWithSection.length - 1) {
      setIsAssisgment(true);
    } else {
      setSelectedVideo(allVideosWithSection[0]);
      setVideoShowing(!isMobile);
    }
  }, [data, isMobile]);

  const changeVideoHandler = async (video: any) => {
    if (isAssisgment) {
      setIsAssisgment(false);
      setSelectedVideo(video);
      setVideoShowing(true);
      return;
    } else {
      const isComplete =
        (selectedVideo?.isCompleted === true) || (selectedVideo.duration - currentTime <= 5);
      const payload = {
        watchedDuration: currentTime,
        courseId: courseId,
        sectionIndex: selectedVideo?.sectionIndex,
        syllabusIndex: selectedVideo?.videoIndex,
        isComplete: isComplete,
      };
      try {
        const res = markLectureComplete(payload);
        setCourseData((prev: any) => {
          const updatedSections = prev.section.map(
            (sec: any, sIndex: number) => {
              if (sIndex === selectedVideo?.sectionIndex) {
                const updatedSyllabus = sec.syllabus.map(
                  (vid: any, vIndex: number) => {
                    if (vIndex === selectedVideo?.videoIndex) {
                      const alreadyCompleted = vid.isCompleted;
                      const isComplete =
                        alreadyCompleted || vid.duration - currentTime <= 2;

                      return {
                        ...vid,
                        coveredDuration: currentTime,
                        isCompleted: isComplete,
                      };
                    }
                    return vid;
                  }
                );
                return { ...sec, syllabus: updatedSyllabus };
              }
              return sec;
            }
          );

          return { ...prev, section: updatedSections };
        });
        setSelectedVideo(video);
        setVideoShowing(false);
      } catch (err) {
        console.log(err);
        setSelectedVideo(video);
        setVideoShowing(true);
      }
    }
  };

  // Update UI status when leaving the player on mobile
  const handleVideoBack = () => {
    const isComplete = (selectedVideo?.isCompleted === true) || (selectedVideo.duration - currentTime <= 5);
    setCourseData((prev: any) => {
      const updatedSections = prev.section.map((sec: any, sIndex: number) => {
        if (sIndex === selectedVideo?.sectionIndex) {
          const updatedSyllabus = sec.syllabus.map((vid: any, vIndex: number) => {
            if (vIndex === selectedVideo?.videoIndex) {
              const alreadyCompleted = vid.isCompleted;
              const nextIsComplete = alreadyCompleted || vid.duration - currentTime <= 2;
              return {
                ...vid,
                coveredDuration: currentTime,
                isCompleted: nextIsComplete,
              };
            }
            return vid;
          });
          return { ...sec, syllabus: updatedSyllabus };
        }
        return sec;
      });
      return { ...prev, section: updatedSections };
    });
    setVideoShowing(false);
  };

  const changeHandlerAssisgment = async () => {
    const isComplete = (selectedVideo?.isCompleted === true) || (selectedVideo.duration - currentTime <= 5);
    const payload = {
      watchedDuration: currentTime,
      courseId: courseId,
      sectionIndex: selectedVideo?.sectionIndex,
      syllabusIndex: selectedVideo?.videoIndex,
      isComplete: isComplete,
    };
    
    try {
      const res = markLectureComplete(payload);
      setCourseData((prev: any) => {
        const updatedSections = prev.section.map((sec: any, sIndex: number) => {
          if (sIndex === selectedVideo?.sectionIndex) {
            const updatedSyllabus = sec.syllabus.map(
              (vid: any, vIndex: number) => {
                if (vIndex === selectedVideo?.videoIndex) {
                  const alreadyCompleted = vid.isCompleted;
                  const isComplete =
                    alreadyCompleted || vid.duration - currentTime <= 2;

                  return {
                    ...vid,
                    coveredDuration: currentTime,
                    isCompleted: isComplete,
                  };
                }
                return vid;
              }
            );
            return { ...sec, syllabus: updatedSyllabus };
          }
          return sec;
        });
        return { ...prev, section: updatedSections };
      });
      setSelectedVideo({});
      setIsAssisgment(true);
      setVideoShowing(!isMobile);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="mt-[72px] border-t border-[#D6DCD8]">
        <div className="container mx-auto">
          {!isMobile ? (
            <div
              defaultValue="Overview"
              className="grid grid-cols-1 lg:grid-cols-[18%_82%]"
            >
              {/* Left Side links */}
              <div className="custom-vertical-tabs flex flex-col rounded-none border-e border-e-[#D6DCD8] mb-4 lg:mb-0">
                <div className="overflow-x-auto mt-8">
                  <div className="flex flex-row lg:flex-col">
                    {allVideosWithSection?.map((video: any) => {
                      let displayDuration;

                      if (video.duration < 60) {
                        displayDuration = `${Math.round(video.duration)} sec`;
                      } else {
                        displayDuration = `${Math.round(
                          video.duration / 60
                        )} min`;
                      }
                      const statusLabel = video.isCompleted
                        ? "Completed"
                        : (video.coveredDuration ?? 0) > 0
                        ? "In Progress"
                        : "Not Started";
                      const statusClass = video.isCompleted
                        ? "bg-[#E6F4EA] text-[#0F431F]"
                        : (video.coveredDuration ?? 0) > 0
                        ? "bg-[#FFF8E1] text-[#B08900]"
                        : "bg-[#F2F4F3] text-[#696E6A]";
                      return (
                        <div
                          className={`links-trigger-custom ${
                            video.isCompleted ? "opacity-50" : ""
                          }`}
                          data-state={
                            selectedVideo._id === video._id ? "active" : ""
                          }
                          onClick={() => {
                            changeVideoHandler(video);
                          }}
                          key={video._id}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                                {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.VIDEO')}: {video.title}
                              </p>
                              <p className="text-sm text-[#696E6A] font-[400] mt-1">
                                {displayDuration}
                              </p>
                            </div>
                            <span className={`inline-block text-[10px] px-2 py-1 rounded-full whitespace-nowrap ${statusClass}`}>
                              {statusLabel}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    {(() => {
                      const assignmentPercentage = Number(courseData?.percentage) ?? 0;
                      const assignmentStatusLabel = assignmentPercentage === 100
                        ? "Completed"
                        : assignmentPercentage >= 90
                        ? "Pending"
                        : "Not Started";
                      const assignmentStatusClass = assignmentPercentage === 100
                        ? "bg-[#E6F4EA] text-[#0F431F]"
                        : assignmentPercentage >= 90
                        ? "bg-[#FFF8E1] text-[#B08900]"
                        : "bg-[#F2F4F3] text-[#696E6A]";
                      return (
                        <div
                          className={`links-trigger-custom cursor-pointer ${assignmentPercentage === 100 ? "opacity-50" : ""}`}
                          onClick={() => {
                            changeHandlerAssisgment();
                          }}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                                {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.GRADED_ASSIGNMENT')}: {data?.title}
                              </p>
                              <p className="text-sm text-[#696E6A] font-[400] mt-1">
                                {data?.assementDuration} {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.MINS')}
                              </p>
                            </div>
                            <span className={`inline-block text-[10px] px-2 py-1 rounded-full whitespace-nowrap ${assignmentStatusClass}`}>
                              {assignmentStatusLabel}
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Right Side Content */}
              {selectedVideo.sectionTitle && (
                <div className="flex-1 px-4 md:px-6 xl:ps-8 xl:pe-0 mb-20">
                  <Video
                    data={selectedVideo}
                    videoShowing={videoShowing}
                    setVideoShowing={setVideoShowing}
                    courseId={courseId}
                    currentTime={currentTime}
                    setCurrentTime={setCurrentTime}
                    setCourseData={setCourseData}
                  />
                </div>
              )}
              {isAssisgment && (
                <div className="flex-1 px-4 md:px-6 xl:ps-8 xl:pe-0 mb-20">
                  <Assignment
                    data={data}
                    allVideosWithSection={allVideosWithSection}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="px-1 md:px-6 xl:ps-8 xl:pe-0 mb-20">
              {videoShowing && selectedVideo.sectionTitle ? (
                <Video
                  data={selectedVideo}
                  videoShowing={videoShowing}
                  setVideoShowing={setVideoShowing}
                  courseId={courseId}
                  currentTime={currentTime}
                  setCurrentTime={setCurrentTime}
                  onBack={handleVideoBack}
                  setCourseData={setCourseData}
                />
              ) : isAssisgment ? (
                <div className="custom-vertical-tabs flex flex-col rounded-none mb-4 lg:mb-0">
                  {/* Mobile header with back and title */}
                  <div className="sticky top-0 z-10 bg-white border-b border-[#D6DCD8] -mx-4 px-4 py-3 flex items-center gap-3">
                    <button
                      onClick={() => setIsAssisgment(false)}
                      className="text-[#0F431F] flex items-center gap-2"
                    >
                      <FaArrowLeft size={18} />
                      <span className="font-medium">Back</span>
                    </button>
                    <div className="ml-auto text-sm text-[#696E6A]">Assignment</div>
                  </div>
                  <div className="mt-2">
                    <Assignment
                      data={data}
                      allVideosWithSection={allVideosWithSection}
                    />
                  </div>
                </div>
              ) : (
                <div className="custom-vertical-tabs flex flex-col rounded-none mb-4 lg:mb-0">
                  {/* Mobile header with back and title */}
                  <div className="sticky top-0 z-10 bg-white border-b border-[#D6DCD8] -mx-4 px-4 py-3 flex items-center gap-3">
                    <button
                      onClick={() => router.back()}
                      className="text-[#0F431F] flex items-center gap-2"
                    >
                      <FaArrowLeft size={18} />
                      <span className="font-medium">Back</span>
                    </button>
                    <div className="ml-auto text-sm text-[#696E6A]">Courses</div>
                  </div>
                  <div className="mt-2">
                    <div className="flex flex-col divide-y divide-[#D6DCD8]">
                      {allVideosWithSection?.map((video: any) => {
                        let displayDuration;

                        if (video.duration < 60) {
                          displayDuration = `${Math.round(video.duration)} sec`;
                        } else {
                          displayDuration = `${Math.round(
                            video.duration / 60
                          )} min`;
                        }
                        const statusLabel = video.isCompleted
                          ? "Completed"
                          : (video.coveredDuration ?? 0) > 0
                          ? "In Progress"
                          : "Not Started";
                        const statusClass = video.isCompleted
                          ? "bg-[#E6F4EA] text-[#0F431F]"
                          : (video.coveredDuration ?? 0) > 0
                          ? "bg-[#FFF8E1] text-[#B08900]"
                          : "bg-[#F2F4F3] text-[#696E6A]";
                        return (
                          <div
                            className={`links-trigger-custom py-4 ${
                              video.isCompleted ? "opacity-50" : ""
                            }`}
                            data-state={
                              selectedVideo._id === video._id ? "active" : ""
                            }
                            onClick={() => {
                              setSelectedVideo(video);
                              setVideoShowing(true);
                            }}
                            key={video._id}
                          >
                            <div className="flex flex-col items-start justify-between gap-3">
                              <div>
                                <p className="max-w-[300px] whitespace-normal break-normal">
                                  {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.VIDEO')}: {video.title}
                                </p>
                                <p className="text-sm text-[#696E6A] font-[400] mt-1">
                                  {displayDuration}
                                </p>
                              </div>
                              <span className={`max-w-[190px] inline-block text-[10px] px-2 py-1 rounded-full ${statusClass}`}>
                                {statusLabel}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                      {(() => {
                        const assignmentPercentage = Number(courseData?.percentage) ?? 0;
                        const assignmentStatusLabel = assignmentPercentage === 100
                          ? "Completed"
                          : assignmentPercentage >= 90
                          ? "Pending"
                          : "Not Started";
                        const assignmentStatusClass = assignmentPercentage === 100
                          ? "bg-[#E6F4EA] text-[#0F431F]"
                          : assignmentPercentage >= 90
                          ? "bg-[#FFF8E1] text-[#B08900]"
                          : "bg-[#F2F4F3] text-[#696E6A]";
                        return (
                          <div
                            className={`links-trigger-custom py-4 ${assignmentPercentage === 100 ? "opacity-50" : ""}`}
                            onClick={() => {
                              changeHandlerAssisgment();
                            }}
                          >
                            <div className="flex flex-col items-start justify-between gap-3">
                              <div>
                                <p className="max-w-[300px] whitespace-normal break-normal">
                                  {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.GRADED_ASSIGNMENT')}: {data?.title}
                                </p>
                                <p className="text-sm text-[#696E6A] font-[400] mt-1">
                                  {data?.assementDuration} {t('UPDATE.MY_COURSES_VEDIO_SIDEBAR.MINS')}
                                </p>
                              </div>
                              <span className={`max-w-[190px] inline-block text-[10px] px-2 py-1 rounded-full ${assignmentStatusClass}`}>
                                {assignmentStatusLabel}
                              </span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VideoSideBar;
