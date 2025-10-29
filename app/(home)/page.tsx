import React from "react";
import { cookies } from "next/headers";

import HeroSection from "../../components/home/heroSection";
import WhyChooseSection from "../../components/home/WhyChooseSection";
import CourseSection from "../../components/home/CourseSection";
import TestimonialSection from "../../components/home/testimonialSection";
import PodcastSection from "../../components/home/podcastSection";
import HappyCreatorsSection from "../../components/home/happyCreatorsSection";
import Live from "@/components/home/Live";

export default function Home() {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  return (
    <div>
      <HeroSection tokenValue={token} />
      <WhyChooseSection />
      {token && <Live />}
      <CourseSection />
      <TestimonialSection />
      <PodcastSection />
      <HappyCreatorsSection />
    </div>
  );
}
