import Image from "next/image";
import React from "react";

const CoursesBanner = () => {
  
  return (
    <section className="bg-[#FAF9F7] dark:bg-gray-900 py-24 md:py-16 px-4 sm:px-6 md:pl-12 md:pr-24 md:pt-20 md:pb-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Left Text */}
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-4 text-gray-900 dark:text-white">
            Choose From Courses
          </h2>
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300">
            Choose from a variety of available courses and get the best
            professional experience and learn new things every day.
          </p>
        </div>

        {/* Right Image with Icons */}
        <div className="relative w-full md:w-1/2 justify-center mx-auto hidden md:flex">
          {/* Top-left icon (hidden on small) */}
          <Image
            src="/coursesImages/leftIcon.svg"
            alt="Top Left Icon"
            width={40}
            height={40}
            className="absolute top-2 left-16 sm:top-4 sm:left-24 md:top-14 md:left-60"
          />

          {/* Main image - centered */}
          <Image
            src="/coursesImages/courses.png"
            alt="Students"
            width={600}
            height={400}
            className="h-auto object-contain"
            priority
          />

          {/* Bottom-right icon (hidden on small) */}
          <Image
            src="/coursesImages/rightIcon.svg"
            alt="Bottom Right Icon"
            width={40}
            height={40}
            className="absolute top-6 right-4 sm:top-10 sm:right-6 md:top-28 md:right-0"
          />
        </div>
      </div>
    </section>
  );
};

export default CoursesBanner;
