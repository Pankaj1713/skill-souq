"use client";

import React, { useEffect, useState } from "react";

import Video from "@/components/my-courses/Video";
import { markLectureComplete } from "@/api/user/ApiService";
import Assignment from "./Assignment";

const VideoSideBar = ({ data, courseId }: any) => {
  const [courseData, setCourseData] = useState(data);
  const [selectedVideo, setSelectedVideo] = useState<any>({});
  const [videoShowing, setVideoShowing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAssisgment, setIsAssisgment] = useState(false);

  const allVideosWithSection = courseData.section.flatMap(
    (sec: any, index: any) =>
      sec.syllabus.map((video: any, i: any) => ({
        ...video,
        sectionTitle: sec.title,
        sectionIndex: index,
        videoIndex: i,
        sectionLength: courseData.section.length,
        videoLength: courseData.section[index].syllabus.length,
      }))
  );

  useEffect(() => {
    const lastTrueIndex = allVideosWithSection
      .map((x: any, i: any) => i)
      .reverse()
      .find((i: any) => allVideosWithSection[i].isCompleted);
    if (lastTrueIndex < allVideosWithSection.length - 1) {
      setSelectedVideo(allVideosWithSection[lastTrueIndex + 1]);
      setVideoShowing(true);
    } else if (lastTrueIndex === allVideosWithSection.length - 1) {
      setIsAssisgment(true);
    } else {
      setSelectedVideo(allVideosWithSection[0]);
      setVideoShowing(true);
    }
    console.log(data);
  }, [data]);

  const changeVideoHandler = async (video: any) => {
    if (isAssisgment) {
      setIsAssisgment(false);
      setSelectedVideo(video);
      setVideoShowing(true);
      return;
    } else {
      const isComplete =
        selectedVideo.duration - currentTime <= 5 ? true : false;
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

  const changeHandlerAssisgment = async () => {
    const isComplete = selectedVideo.duration - currentTime <= 5 ? true : false;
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
      setVideoShowing(false);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="mt-[72px] border-t border-[#D6DCD8]">
        <div className="container mx-auto">
          <div
            defaultValue="Overview"
            className="grid grid-cols-1 lg:grid-cols-[18%_82%]"
          >
            {/* Left Side links */}
            <div className="custom-vertical-tabs flex flex-col rounded-none border-r border-r-[#D6DCD8] mb-4 lg:mb-0">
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
                        <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                          Video: {video.title}
                        </p>
                        <p className="text-sm text-[#696E6A] font-[400] mt-1">
                          {displayDuration}
                        </p>
                      </div>
                    );
                  })}
                  <div
                    className="links-trigger-custom cursor-pointer"
                    onClick={() => {
                      changeHandlerAssisgment();
                    }}
                  >
                    <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                      Graded Assignment: {data?.title}
                    </p>
                    <p className="text-sm text-[#696E6A] font-[400] mt-1">
                      {data?.assementDuration} mins
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Content */}
            {selectedVideo.sectionTitle && (
              <div className="flex-1 px-4 md:px-6 xl:pl-8 xl:pr-0 mb-20">
                <Video
                  data={selectedVideo}
                  videoShowing={videoShowing}
                  setVideoShowing={setVideoShowing}
                  courseId={courseId}
                  currentTime={currentTime}
                  setCurrentTime={setCurrentTime}
                />
              </div>
            )}
            {isAssisgment && (
              <div className="flex-1 px-4 md:px-6 xl:pl-8 xl:pr-0 mb-20">
                <Assignment
                  data={data}
                  allVideosWithSection={allVideosWithSection}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoSideBar;
