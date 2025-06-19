import React from "react";

import HeroSection from "../../components/(home)/heroSection";
import WhyChooseSection from "../../components/(home)/WhyChooseSection";
import CourseSection from "../../components/(home)/CourseSection";
import TestimonialSection from "../../components/(home)/testimonialSection";
import PodcastSection from "../../components/(home)/podcastSection";
import HappyCreatorsSection from "../../components/(home)/happyCreatorsSection";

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
