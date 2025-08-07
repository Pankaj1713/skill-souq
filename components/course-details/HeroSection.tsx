import React from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import HeaderImage from "../../app/assets/images/course-detail.svg";

const HeroSection = () => {
  return (
  <div className="relative">   
 <div className="container mx-auto px-4 md:px-6 xl:px-0">
    <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] xl:grid-cols-[50%_50%] ">
      {/* Left Content */}
      <div className="flex items-center lg:h-screen order-2 lg:order-1">
        <div className="pt-8 lg:pt-[80px]">
          <h2 className="text-xl md:text-2xl lg:text-4xl font-normal text-secondary dark:text-white mb-4 leading-tight font-pepi">
            Artificial Intelligence In Project Management
          </h2>
          <p className="text-sm text-[#000000]">
            Delve into generative AI, such as Chat GPT, to learn how to safely
            and effectively use this technology to benefit your business
          </p>

          <div className="flex gap-4 justify-start items-start mt-6">
            <Button className="bg-primary" variant="primary" size="lg">
              Buy at Rs 2,685
            </Button>
            <Button
              className="bg-[#D3F98B] text-primary hover:bg-[#A2D25F]"
              variant="primary"
              size="lg"
            >
              Add to Cart
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-8 mt-20">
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
        <div className="hero-img-container lg:h-screen order-1 lg:order-2">
        <Image
          src={HeaderImage} 
          className="h-full w-full object-cover"
          alt="Hero Img" 
        />
      </div>
    </div>
  </div>
   </div>
  );
};

export default HeroSection;
