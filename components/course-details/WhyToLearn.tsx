import Image from "next/image";
import React from "react";
import useTranslation from "@/hooks/useTranslation";


const WhyToLearn = () => {
    const { t } = useTranslation();

  return (
    <div>
      <h3 className="font-pepi text-2xl font-medium mb-5 text-center md:text-start">
        {t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.WHY_TO_LEARN_VIA_SKILLSOUQ')}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="text-center md:text-start">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon1.svg"
              width={60}
              height={60}
              alt="Learn What Matters"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">{t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.LEARN_WHAT_MATTERS')}</h4>
          <p className="text-sm text-gray-600">
            {t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.WE_CUT_FLUFF')}
          </p>
        </div>

        <div className="text-center md:text-start">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon2.svg"
              width={60}
              height={60}
              alt="Flexible"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">
            {t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.FLEXIBLE_AND_SELF_PACED')}
          </h4>
          <p className="text-sm text-gray-600">
            {t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.LEARN_ANYTIME_ANYWHERE')}
          </p>
        </div>

        <div className="text-center md:text-start">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon3.svg"
              width={60}
              height={60}
              alt="Experts"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">{t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.TAUGHT_BY_REAL_EXPERTS')}</h4>
          <p className="text-sm text-gray-600">
            {t('UPDATE.COURSE_DETAILS_WHY_TO_LEARN.OUR_INSTRUCTORS')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyToLearn;
