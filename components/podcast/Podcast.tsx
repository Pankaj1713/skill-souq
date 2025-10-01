"use client";
import React from "react";
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";
import ExploreAllPodcastsSection from "./ExploreAllPodcastsSection";
import PodcastBanner from "./CoursesBanner";

const Podcast = ({ data, totalCount, pageNumber, category, callApi }: any) => {
  return (
    <div>
      <div>
        <PodcastBanner />
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <ExploreAllPodcastsSection
          data={data}
          totalCount={totalCount}
          pageNumber={pageNumber}
          category={category}
          callApi={callApi}
        />
      </div>

      {/* Call to Action */}
      <JoinForFreeToday />
    </div>
  );
};

export default Podcast;
