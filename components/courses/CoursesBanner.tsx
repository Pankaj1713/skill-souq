import Image from "next/image";
import React from "react";

const CoursesBanner = () => {
  return (
    <section className="bg-[#FAF9F7] dark:bg-gray-900 pt-16 md:pt-20 md:pb-0">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="flex flex-col-reverse flex-end md:flex-row items-center justify-between gap-10">
        {/* Left Text */}
        <div className="max-w-xl text-center md:text-left order-2 md:order-1">
          <h2 className="text-3xl md:text-3xl lg:text-4xl font-medium mb-2">
            Choose From Courses
          </h2>
          <p className="text-lg">
            Choose from a variety of available courses and get the best
            professional experience and learn new things everyday
          </p>
        </div>

        {/* Right Image with Icons */}
        <div className="relative w-full md:w-1/2 md:mt-10 order-1 md:order-1">
          {/* Top-left icon */}
          <Image
            src="/coursesImages/leftIcon.svg"
            alt="Top Left Icon"
            width={40}
            height={40}
            className="absolute hidden lg:block xl:top-14 lg:left-36 xl:left-60"
          />

          {/* Main image */}
          <Image
            src="/coursesImages/courses.png"
            alt="Students"
            width={600}
            height={400}
            className="w-full h-auto object-contain"
            priority
          />

          {/* Bottom-right icon */}
          <Image
            src="/coursesImages/rightIcon.svg"
            alt="Bottom Right Icon"
            width={40}
            height={40}
            className="absolute hidden lg:block md:top-0 xl:top-28 md:right-0 xl:right-0"
          />
        </div>
      </div>
      </div>
    </section>
  );
};

export default CoursesBanner;
