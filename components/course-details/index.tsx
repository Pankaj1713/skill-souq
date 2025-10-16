"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import useTranslation from "@/hooks/useTranslation";

import HeroSection from "./HeroSection";
import CourseTabs from "./Tabs";

const CourseDetails = ({data,token}:any) => {
    const { t } = useTranslation();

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
            {t('UPDATE.COURSE_DETAILS_INDEX.LEARN_SKILLS')}
          </h2>
          <p className="text-md mt-2 max-w-sm md:max-w-md text-end">
            {t('UPDATE.COURSE_DETAILS_INDEX.BITE_SIZED')}
          </p>
          <div className="w-full flex justify-center mt-4 md:justify-end md:mt-4">
            <Link className="bg-black text-white font-bold px-5 py-3 rounded-md hover:opacity-90" href={"/courses?paid=free"}>
              {t('UPDATE.COURSE_DETAILS_INDEX.TRY_A_FREE_LESSON')}
            </Link>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CourseDetails;
