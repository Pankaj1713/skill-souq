"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const courseSections = [
  {
    title: "Generative AI: Introduction And Applications",
    week: "1st Week",
    lectures: 4,
    duration: "51 minutes",
    color: "bg-[#FAF8F0]",
    icon: "🟩",
    description:
      "In this module,, you will discover techniques for skillfully crafting prompts tht effectively steer generative AI models. You will also learn about various prompt engineering approaches that can enhance the capabilities of generative AI models to produce precise and relevant responses.",
    videos: [
      { title: "Introduction to course 1", time: "5 mins", preview: true },
      { title: "Lorem ipsum doler sit", time: "5 mins" },
      { title: "Lorem ipsum doler sit", time: "5 mins" },
      { title: "Lorem ipsum doler sit", time: "3 mins" },
      { title: "Lorem ipsum doler sit", time: "2 mins" },
    ],
    includes: {
      videos: 5,
      lectures: 4,
      assignments: 2,
    },
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    week: "2nd Week",
    lectures: 4,
    duration: "51 minutes",
    color: "bg-[#EEF6F8]",
    icon: "🔷",
  },
  {
    title: "Generative AI: Foundation Models And Platforms",
    week: "3rd Week",
    lectures: 4,
    duration: "51 minutes",
    color: "bg-[#F5F5F5]",
    icon: "⚪",
  },
  {
    title: "Considerations And Ethical Issues",
    week: "4th Week",
    lectures: 4,
    duration: "51 minutes",
    color: "bg-[#FAF6F1]",
    icon: "🟫",
  },
];

export default function CourseOutline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleSection = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="py-12">
      <h2 className="text-2xl font-semibold text-secondary mb-3">
        Course Outline
      </h2>
      <p className="text-sm text-paragraph mb-6">
        8 Sections | 73 Lectures | 16 hours of total time
      </p>

      {courseSections.map((section, index) => {
        const isExpanded = expandedIndex === index;
        return (
          <div key={index} className="border-b">
            <div
              className="py-4 flex justify-between items-start cursor-pointer"
              onClick={() => toggleSection(index)}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-12 h-12 rounded ${section.color} flex items-center justify-center text-xl`}
                >
                  {section.icon}
                </div>
                <div>
                  <h3 className="font-medium text-sm text-secondary mb-1">
                    {section.title}
                  </h3>
                  <p className="text-xs text-paragraph">
                    {section.week} &nbsp;|&nbsp; {section.lectures} Lectures
                    &nbsp;|&nbsp; {section.duration}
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
              {isExpanded && section.description && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pl-16 pr-4 pb-6 text-sm text-paragraph space-y-4">
                    <p>{section.description}</p>

                    <div>
                      <p className="font-semibold text-secondary">
                        What’s included:-
                      </p>
                      <p className="text-sm text-paragraph">
                        {section.includes.videos} videos &nbsp;|&nbsp;{" "}
                        {section.includes.lectures} Lectures &nbsp;|&nbsp;{" "}
                        {section.includes.assignments} assignments
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-800 mb-1">
                        {section.includes.videos} videos • Total 20 mins
                      </p>
                      <ul className="space-y-1">
                        {section.videos.map((video, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-600 flex gap-2"
                          >
                            <span>{video.title}</span>
                            <span>• {video.time}</span>
                            {video.preview && (
                              <span className="text-primary font-medium">
                                • Preview module
                              </span>
                            )}
                          </li>
                        ))}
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
