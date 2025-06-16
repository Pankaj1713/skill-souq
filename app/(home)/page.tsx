import React from "react";
import HeroSection from "./heroSection";
import WhyChooseSection from "./WhyChooseSection";
import CourseSection from "./CourseSection";
import TestimonialSection from "./testimonialSection";
import PodcastSection from "./podcastSection";
import HappyCreatorsSection from "./happyCreatorsSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <WhyChooseSection />
      <CourseSection />
      <TestimonialSection />
      <PodcastSection />
      <HappyCreatorsSection />
    </div>
  );
}
