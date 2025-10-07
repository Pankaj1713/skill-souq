import React from "react";
import Image from "next/image";
import Link from "next/link";

import HeroSection from "./HeroSection";
import CourseTabs from "./Tabs";

const CourseDetails = ({data,token}:any) => {
  return (
    <div>
      <HeroSection data={data} token={token}/>
      <CourseTabs data={data} />
      <div className="bg-primary">
      <div className="container mx-auto px-4 md:px-6 xl:px-0 text-white flex flex-col items-center justify-between gap-6 py-6 md:py-16  md:flex-row md:gap-12">
        <div className="w-32 h-32 relative md:w-56 md:h-56">
          <Image
            src="/calendar.png"
            alt="Calendar Icon"
            fill
            className="object-contain"
          />
        </div>
        <div className="text-center flex flex-col items-center md:text-start md:items-end">
          <h2 className="capitalize font-pepi text-xl font-medium md:text-4xl lg:text-4xl">
            Learn Skills. Level Up
          </h2>
          <p className="text-md mt-2 max-w-sm md:max-w-md text-end">
            Bite-sized online courses taught by real experts. Flexible. Fun.
            Future-ready. From design to digital marketing, explore hand-picked
            courses made for modern learners.
          </p>
          <div className="w-full flex justify-center mt-4 md:justify-end md:mt-4">
            <Link className="bg-black text-white font-bold px-5 py-3 rounded-md hover:opacity-90" href={"/courses?paid=free"}>
              Try a Free Lesson
            </Link>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CourseDetails;
