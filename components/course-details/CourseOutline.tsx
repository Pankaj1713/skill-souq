"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useTranslation from "@/hooks/useTranslation";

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
    const { t } = useTranslation();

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

  const totalSeconds = data?.section
    .flatMap((sec: any) => sec.syllabus) // get all videos
    .reduce((sum: any, video: any) => sum + video.duration, 0);

  const minutesRounded = Math.round(totalSeconds / 60);

  return (
    <div>
      <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">
        {t('UPDATE.COURSE_OUTLINE_PAGE.COURSE_OUTLINE')}
      </h2>
      <p className="text-sm text-paragraph mb-6">
        {data?.section?.length} {t('UPDATE.COURSE_OUTLINE_PAGE.SECTIONS')} | {totals?.lectures} {t('UPDATE.COURSE_OUTLINE_PAGE.LECTURES')} |{" "}
        {minutesRounded} {t('UPDATE.COURSE_OUTLINE_PAGE.MINUTES')}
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
          <div key={index} className={"border-b"}>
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
                    {section.syllabus.length} {t('UPDATE.COURSE_OUTLINE_PAGE.LECTURES')}
                  </p>
                </div>
              </div>
              <div className="text-primary text-sm font-bold flex items-center gap-1">
                {t('UPDATE.COURSE_OUTLINE_PAGE.COURSE_DETAILS')}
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
                          section.description,
                      }}
                    />

                    <div>
                      <p className="font-semibold text-secondary">
                        {t('UPDATE.COURSE_OUTLINE_PAGE.WHATS_INCLUDED')}
                      </p>
                      <p className="text-sm text-paragraph">
                        {section.syllabus.length} {t('UPDATE.COURSE_OUTLINE_PAGE.VIDEOS')} &nbsp;|&nbsp;{" "}
                        {section.syllabus.length} {t('UPDATE.COURSE_OUTLINE_PAGE.LECTURES')} &nbsp;|&nbsp;{" "}
                        {totalMinutes} {t('UPDATE.COURSE_OUTLINE_PAGE.MINUTES')}
                        {/* {section.includes.assignments} assignments */}
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-800 mb-1">
                        {section.syllabus.length} {t('UPDATE.COURSE_OUTLINE_PAGE.VIDEOS')} • {t('UPDATE.COURSE_OUTLINE_PAGE.TOTAL')} {totalMinutes}{" "}
                        {t('UPDATE.COURSE_OUTLINE_PAGE.MINUTES')}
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
                              <span>• {totalMinutes > 1 ? totalMinutes + " " + t('UPDATE.COURSE_OUTLINE_PAGE.MINUTES') : video.duration + " " + t('UPDATE.COURSE_OUTLINE_PAGE.SECONDS')}</span>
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
