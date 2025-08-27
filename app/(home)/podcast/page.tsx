"use client";
import React from "react";
import CoursesBanner from "../../../components/courses/CoursesBanner";
import ExploreAllPodcastsSection from "../../../components/courses/ExploreAllPodcastsSection";
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";

const Page = () => {
  return (
    <div>
      <div>
      <CoursesBanner />
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0"> 
          <ExploreAllPodcastsSection />
      </div>

      {/* Call to Action */}
      <JoinForFreeToday />
    </div>
  );
};

export default Page;
