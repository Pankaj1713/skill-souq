import React from "react";
import Image from "next/image";
import dollerIcon from "../../public/dollar-icon.svg";
import greenLeafIcon from "../../public/green-leaf.svg";
import leadershipImg from "../../public/lm.png";
import useTranslation from "@/hooks/useTranslation";


const STORAGE_KEY = "instructor-step-one";

const StepTwo = ({ setStep }: any) => {
    const { t } = useTranslation();

  const updateStep = (newStep: number) => {
    setStep(newStep);

    const savedData = localStorage.getItem(STORAGE_KEY);
    const parsed = savedData ? JSON.parse(savedData) : {};

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...parsed, step: newStep })
    );

    // Scroll to top after step change
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    updateStep(3); // go to step 3
  };

  const handleBack = () => {
    updateStep(1); // go back to step 1
  };

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <section className="zig-zag-bg">
          <h3 className="text-4xl font-pepi font-medium text-[#111111] max-w-[450px] text-center">
            {t('UPDATE.STEP_TWO.HOW_OUR_CREATORS_ARE_EARNING_MONEY')}{""}
            <span className="skew-bg">{t('UPDATE.STEP_TWO.LAKHS')}</span>
          </h3>
        </section>
      </div>

      <section className="bg-[#0F431F] pt-16 pb-20">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="text-center">
            <Image
              className="w-[120px] mx-auto"
              src={dollerIcon}
              alt="Dollar Icon"
            />
          </div>
          <h3 className="text-4xl font-pepi font-medium text-white text-center mt-5 max-w-[920px] mx-auto leading-[1.5]">
            <span className="block mb-[-33px] ml-[-15px]">
              <Image src={greenLeafIcon} alt="Green Leaf" />
            </span>
            {t('UPDATE.STEP_TWO.EARN_CONSISTENTLY_BY')}{""}
            <span className="text-[#5AC485]">{t('UPDATE.STEP_TWO.INCOME')}</span> {t('UPDATE.STEP_TWO.WITH_SKILLSOUQS_SIMPLE_AND')}{" "}
            <span className="text-[#5AC485]">{t('UPDATE.STEP_TWO.EARNING')}</span> {t('UPDATE.STEP_TWO.MODEL')}
          </h3>
        </div>
      </section>

      <section className="pt-16 pb-20">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <h4 className="text-2xl font-medium font-pepi text-[#111111] mb-4">
            {t('UPDATE.STEP_TWO.LEADERSHIP_MANAGE_COURSES')}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((_, i) => (
              <div
                key={i}
                className="border border-[#D6DCD8] rounded-[10px] overflow-hidden"
              >
                <Image
                  className="w-full h-[200px] object-cover"
                  src={leadershipImg}
                  alt="Leadership Img"
                />
                <div className="p-4">
                  <h6 className="text-lg font-semibold text-[#111111] leading-6">
                    Strategic Leadership Mastery From Scratch
                  </h6>
                  <p className="text-sm text-[#696E6A] mt-2">Johnason Doe</p>
                  <div className="mt-4">
                    <p className="text-lg font-semibold text-[#0F431F]">
                      Rs 1,45,658 Total Earnings
                    </p>
                    <p className="text-sm text-[#696E6A] mt-1">
                      Rs 2,685 price l 16,456 Total students
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8 gap-3 mb-8">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              {t('UPDATE.STEP_TWO.BACK')}
            </button>
            <button
              type="button"
              className="primary-button flex-1 md:flex-none"
              onClick={handleNext}
            >
              {t('UPDATE.STEP_TWO.NEXT')}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default StepTwo;
