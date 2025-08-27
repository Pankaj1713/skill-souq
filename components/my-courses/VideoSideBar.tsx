"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

import Video from "@/components/my-courses/Video";

const VideoSideBar = ({ data }: any) => {
  const [courseData, setCourseData] = useState(data);
  const [selectedVideo, setSelectedVideo] = useState<any>({});
  const [videoShowing, setVideoShowing] = useState(false);

  const allVideosWithSection = courseData.section.flatMap(
    (sec: any, index: any) =>
      sec.syllabus.map((video: any) => ({
        ...video,
        sectionTitle: sec.title,
        module: index + 1,
      }))
  );

  useEffect(() => {
    setSelectedVideo(allVideosWithSection[0]);
    setVideoShowing(true);
  }, [data]);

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
                  {allVideosWithSection?.map((video: any) => (
                    <div
                      className="links-trigger-custom"
                      data-state={
                        selectedVideo._id === video._id ? "active" : ""
                      }
                      onClick={() => {setSelectedVideo(video);setVideoShowing(false)}}
                      key={video._id}
                    >
                      <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                        Video: {video.title}
                      </p>
                      <p className="text-sm text-[#696E6A] font-[400] mt-1">
                        {video.duration} mins
                      </p>
                    </div>
                  ))}
                  <Link
                    href="/graded-assignment"
                    className="links-trigger-custom"
                  >
                    <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">
                      Graded Assignment: My PC's Internet & Gateway
                    </p>
                    <p className="text-sm text-[#696E6A] font-[400] mt-1">
                      30 mins
                    </p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side Content */}
            <div className="flex-1 px-4 md:px-6 xl:pl-8 xl:pr-0 mb-20">
              <Video data={selectedVideo} videoShowing={videoShowing} setVideoShowing={setVideoShowing}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoSideBar;
