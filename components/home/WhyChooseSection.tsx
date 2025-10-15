"use client";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

const WhyChooseSection = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-white py:10 md:py-20 dark:bg-gray-900">
      <div className=" container mx-auto px-4 md:px-6 xl:px-0">
      <div className="relative text-center mb-16 py-12 md:py-0">
        <img
          src="/heroSection/starburst.svg"
          alt="decor"
          className="absolute lg:-top-12 top-2 start-0 md:block w-[200px] h-[160px] md:w-[200px] md:h-[200px] "
        />
        <div className="font-pepi relative z-10 text-xl md:text-3xl lg:text-4xl font-medium text-[#0F431F] dark:text-white text-center leading-snug md:text-start">
          <span className="ml-0 md:ml-36">
            {t('UPDATE.WHY_CHOOSE_SECTION.HEADING_ONE')}
          </span>
          <br />
          <span>{t('UPDATE.WHY_CHOOSE_SECTION.HEADING_TWO')}</span>
        </div>
      </div>

      <div>
        <h3 className="font-pepi text-2xl font-medium mb-10">
          {t('UPDATE.WHY_CHOOSE_SECTION.SUB_HEADING')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-8">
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
            <h4 className="font-semibold text-lg mb-2">{t('UPDATE.WHY_CHOOSE_SECTION.CARD_ONE_TITLE')}</h4>
            <p className="text-sm text-gray-600">
              {t('UPDATE.WHY_CHOOSE_SECTION.CARD_ONE_TEXT')}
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
              {t('UPDATE.WHY_CHOOSE_SECTION.CARD_TWO_TITLE')}
            </h4>
            <p className="text-sm text-gray-600">
              {t('UPDATE.WHY_CHOOSE_SECTION.CARD_TWO_TEXT')}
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
            <h4 className="font-semibold text-lg mb-2">
              {t('UPDATE.WHY_CHOOSE_SECTION.CARD_THREE_TITLE')}
            </h4>
            <p className="text-sm text-gray-600">
              {t('UPDATE.WHY_CHOOSE_SECTION.CARD_THREE_TEXT')}
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
