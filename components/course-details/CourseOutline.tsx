"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const sectionIcons = ["🟩", "🔷", "⚪", "🟫", "🔶", "🟥", "🟪", "🟦"];
const sectionColors = [
  "#FAF8F0", // soft yellow
  "#EEF6F8", // light blue
  "#F5F5F5", // gray
  "#FAF6F1", // beige
  "#FFF4E5", // orange
  "#FDECEC", // pink
  "#F4ECF7", // purple
  "#EDF7ED", // green
];

export default function CourseOutline({ data }: any) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleSection = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const totals = useMemo(() => {
    let lectures = 0;
    let videos = 0;
    let totalMinutes = 0;

    data?.section?.forEach((s: any) => {
      lectures += s.syllabus.length || 0;
      videos += s.includes?.videos || 0;

      // crude parse of duration like "51 minutes"
      if (s.duration) {
        const match = s.duration.match(/(\d+)/);
        if (match) totalMinutes += parseInt(match[1], 10);
      }
    });

    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    return {
      sections: data?.section?.length || 0,
      lectures,
      videos,
      totalTime:
        totalHours > 0
          ? `${totalHours} hours${
              remainingMinutes > 0 ? ` ${remainingMinutes} mins` : ""
            }`
          : `${totalMinutes} minutes`,
    };
  }, [data]);

  const totalSeconds = data.section
    .flatMap((sec: any) => sec.syllabus) // get all videos
    .reduce((sum: any, video: any) => sum + video.duration, 0);

  const minutesRounded = Math.round(totalSeconds / 60);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-secondary mb-3">
        Course Outline
      </h2>
      <p className="text-sm text-paragraph mb-6">
        {data?.section?.length} Sections | {totals?.lectures} Lectures |{" "}
        {minutesRounded} Minutes
      </p>

      {data?.section?.map((section: any, index: any) => {
        const isExpanded = expandedIndex === index;

        const icon = sectionIcons[index % sectionIcons.length];
        const bgColor = sectionColors[index % sectionColors.length];

        const totalSeconds = section.syllabus.reduce(
          (sum: number, lecture: any) => sum + lecture.duration,
          0
        );
        // convert to minutes (rounded)
        const totalMinutes = Math.round(totalSeconds / 60);

        return (
          <div key={index} className="border-b">
            <div
              className="py-4 flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection(index)}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-12 h-12 rounded flex items-center justify-center text-xl"
                  style={{ backgroundColor: bgColor }}
                >
                  {icon}
                </div>
                <div>
                  <h3 className="font-medium text-sm text-secondary mb-1">
                    {section.title}
                  </h3>
                  <p className="text-xs text-paragraph">
                    {section.syllabus.length} Lectures
                  </p>
                </div>
              </div>
              <div className="text-primary text-sm font-bold flex items-center gap-1">
                Course Details
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </div>

            {/* Expanded Section */}
            <AnimatePresence initial={false}>
              {isExpanded && true && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pl-16 pr-4 pb-6 text-sm text-paragraph space-y-4">
                    <div
                      className="prose text-[#696E6A] text-sm"
                      dangerouslySetInnerHTML={{
                        __html:
                          "<h3><strong>1. General Courses Page Description</strong></h3><blockquote>Explore a wide range of expertly designed courses that combine practical skills with in-depth knowledge. Whether you’re a beginner or looking to advance your career, our courses are tailored to help you learn at your own pace, guided by industry professionals.</blockquote><h3><strong>2. Individual Course Description (Example: Web Development)</strong></h3><blockquote>Master the art of building modern, responsive websites from scratch. This course covers HTML, CSS, JavaScript, and React, giving you hands-on experience with real-world projects. By the end, you’ll have the skills to create professional websites and web apps confidently.</blockquote><h3><strong>3. SEO-Friendly Meta Description</strong></h3><blockquote>Learn new skills with expert-led online courses. Flexible, affordable, and designed to help you grow in your career or passion.</blockquote><p><br></p>",
                      }}
                    />

                    <div>
                      <p className="font-semibold text-secondary">
                        What’s included:-
                      </p>
                      <p className="text-sm text-paragraph">
                        {section.syllabus.length} videos &nbsp;|&nbsp;{" "}
                        {section.syllabus.length} Lectures &nbsp;|&nbsp;{" "}
                        {totalMinutes} Minutes
                        {/* {section.includes.assignments} assignments */}
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-800 mb-1">
                        {section.syllabus.length} videos • Total {totalMinutes}{" "}
                        Minutes
                      </p>
                      <ul className="space-y-1">
                        {section.syllabus.map((video: any, i: any) => {
                          const totalMinutes = Math.round(video.duration / 60);

                          return (
                            <li
                              key={i}
                              className="text-sm text-gray-600 flex gap-2"
                            >
                              <span>{video?.title}</span>
                              <span>• {totalMinutes > 1 ? totalMinutes + " Minutes" : video.duration + " Seconds"}</span>
                              {/* {video.preview && (
                                <span className="text-primary font-medium">
                                  • Preview module
                                </span>
                              )} */}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
