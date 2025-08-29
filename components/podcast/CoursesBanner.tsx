import Image from "next/image";
import React from "react";

const PodcastBanner = () => {
  return (
    <section className="bg-[#FAF9F7] dark:bg-gray-900 py-16 md:pt-20 md:pb-0">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Left Text */}
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-medium mb-2">
          Listen. Learn. Repeat.
          </h2>
          <p className="text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ut tortor id nisl vulputate varius sit amet quis est. Mauris aliquam aliquet purus. Vivamus ullamcorper gravida vulputate.
          </p>
        </div>

        {/* Right Image with Icons */}
        <div className="relative w-full md:w-1/2">
          {/* Top-left icon */}
          <Image
            src="/coursesImages/leftIcon.svg"
            alt="Top Left Icon"
            width={40}
            height={40}
            className="absolute top-0 left-24 md:top-14 md:left-60"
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
            className="absolute top-10 right-0 md:top-28 md:right-0"
          />
        </div>
      </div>
      </div>
    </section>
  );
};

export default PodcastBanner;
