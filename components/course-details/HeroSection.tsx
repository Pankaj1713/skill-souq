import React from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import HeaderImage from "../../app/assets/images/course-detail.svg";

const HeroSection = () => {
  return (
    <section className="flex">
      {/* Left Content */}
      <div className="lg:w-1/2 flex flex-col justify-center lg:text-left pl-12 pr-24">
        <div className="">
          <h2 className="text-xl md:text-2xl lg:text-5xl font-normal text-secondary dark:text-white mb-4 leading-tight font-pepi">
            Artificial Intelligence In Project Management
          </h2>
          <p className="text-secondary">
            Delve into generative AI, such as Chat GPT, to learn how to safely
            and effectively use this technology to benefit your business
          </p>

          <div className="flex gap-4 justify-start items-start">
            <Button className="mt-10 bg-primary" variant="primary" size="lg">
              Buy at Rs 2,685
            </Button>
            <Button
              className="mt-10 bg-[#D3F98B] text-primary hover:bg-[#A2D25F]"
              variant="primary"
              size="lg"
            >
              Add to Cart
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-24">
            <div className="flex flex-col items-start">
              <span className="text-[#696E6A]">Course Price</span>
              <span>Rs 2,685</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-[#696E6A]">Weekly Study</span>
              <span>3 Hours</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-[#696E6A]">Students Enrolled</span>
              <span>8,729</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-[#696E6A]">Duration</span>
              <span>4 Weeks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 relative flex items-end h-full">
        <Image
          src={HeaderImage}
          width={500}
          height={500}
          alt="student girl"
          // className="mx-auto"
          className="w-full h-full object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
