"use client";

import Image from "next/image";
import React from "react";
import useTranslation from "@/hooks/useTranslation";

const TestimonialSection = () => {
  const { t } = useTranslation();
  
  return (
    <div className="px-4 py-10 md:py-20 xl:px-[400px] dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="flex flex-col items-start gap-2 mb-4 max-w-[48rem]">
        <Image
          src="/heroSection/quotes.png"
          width={40}
          height={40}
          alt="Quotes Icon"
        />
        <h2 className="capitalize font-pepi text-3xl md:text-4xl font-medium">
          {t('UPDATE.TESTIMONIAL_SECTION.TITLE')}
        </h2>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-300 max-w-[48rem]">
        {t('UPDATE.TESTIMONIAL_SECTION.TEXT')}
      </p>

      {/* Testimonial 1 */}
      <div className="flex flex-col gap-6 md:mb-12 mb-6 relative">
        <div className="w-24 md:w-32 shrink-0">
          <Image
            src="/heroSection/fatima.png"
            alt="Fatima"
            width={180}
            height={180}
            className="absolute -top-10 -start-52 hidden xl:block"
          />
        </div>
        <div>
          <p className="text-lg md:text-2xl font-semibold mb-2 max-w-[48rem]">
            {t('UPDATE.TESTIMONIAL_SECTION.SUB_HEADING_ONE')}
          </p>
          <p className="text-primary">{t('UPDATE.TESTIMONIAL_SECTION.FATIMA_R_DUBAI')}</p>
        </div>

        <Image
          src="/heroSection/smile1.svg"
          alt="Smile Icon"
          width={80}
          height={80}
          className="absolute -top-20 -end-24 hidden xl:block"
        />
      </div>

      {/* Testimonial 2 */}
      <div className="flex flex-col md:flex-row items-center gap-6 relative">
        <div className="flex flex-col justify-end items-end ml-8">
          <p className="text-lg md:text-2xl font-semibold mb-2 text-end">
            {t('UPDATE.TESTIMONIAL_SECTION.SUB_HEADING_TWO')}
          </p>
          <p className="text-primary text-end">{t('UPDATE.TESTIMONIAL_SECTION.SARA_K_LON')}</p>
        </div>
        <div className="w-24 md:w-32 shrink-0 order-1 md:order-2">
          <Image
            src="/heroSection/sara.png"
            alt="Sara"
            width={200}
            height={200}
            className="rounded-xl absolute -top-20 -end-24 hidden xl:block"
          />
        </div>

        {/* Smile */}
        <Image
          src="/heroSection/smile.svg"
          alt="Smile Icon"
          width={80}
          height={80}
          className="absolute top-20 -start-24 hidden xl:block"
        />
      </div>
    </div>
    </div>
  );
};

export default TestimonialSection;
