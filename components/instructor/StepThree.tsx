"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import useTranslation from "@/hooks/useTranslation";


import videoImg from "../../public/video-img-2.png";
import videoBtn from "../../public/video-btn.svg";
import filledCircleIcon01 from "../../public/filled-circle-icon-01.svg";
import filledCircleIcon02 from "../../public/filled-circle-icon-02.svg";
import filledCircleIcon03 from "../../public/filled-circle-icon-03.svg";

const STORAGE_KEY = "instructor-step-three";
// ✅ Validation schema
const schema = yup.object().shape({
  learningObjective1: yup
    .string()
    .trim()
    .required("Learning objective 1 is required"),
  learningObjective2: yup
    .string()
    .trim()
    .required("Learning objective 2 is required"),
  requirement: yup
    .string()
    .test("not-empty", "Requirement is required", (value: any) => {
      const clean = value?.replace(/<(.|\n)*?>/g, "").trim();
      return !!clean;
    }),
});

type FormValues = yup.InferType<typeof schema>;

const StepThree = ({ setStep }: any) => {
  const { t } = useTranslation();

  const [activeId, setActiveId] = useState<string>("intended-learners");
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      learningObjective1: "",
      learningObjective2: "",
      requirement: "",
    },
  });

  // ✅ Load saved data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      if (data.stepThree) {
        setValue("learningObjective1", data.stepThree.learningObjective1 || "");
        setValue("learningObjective2", data.stepThree.learningObjective2 || "");
        setValue("requirement", data.stepThree.requirement || "");
      }
    }
  }, [setValue]);

  // ✅ Auto-save
  useEffect(() => {
    const subscription = setInterval(() => {
      const values = getValues();
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ stepThree: values }));
    }, 800); // save every 800ms

    return () => clearInterval(subscription);
  }, [getValues]);

  // ✅ Navigation
  const onSubmit = (data: FormValues, direction: "back" | "next") => {
    if (direction === "next") {
      setStep((prev: number) => prev + 1);
    } else {
      setStep((prev: number) => prev - 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#intended-learners, #tips-and-resources, #test-video"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" } // adjust sensitivity
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const linkStyle = (id: string) =>
    `block text-sm text-start font-bold transition-colors ${
      activeId === id ? "text-[#0F431F]" : "text-[#696E6A]"
    }`;

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
          {/* left side bar start */}
          <div>
            <div className="hidden md:block sticky top-36">
              <h4 className="text-sm text-[#696E6A] font-semibold">
                {t('UPDATE.STEP_THREE.COURSE_PLANNING')}
              </h4>
              <div className="text-[#DCE3DD] border-s border-s-[#DCE3DD] ps-2 mt-3 space-y-2">
                <button
                  className={linkStyle("intended-learners")}
                  onClick={() =>
                    document
                      .getElementById("intended-learners")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_THREE.INTENDED_LEARNERS')}
                </button>

                <button
                  className={linkStyle("tips-and-resources")}
                  onClick={() =>
                    document
                      .getElementById("tips-and-resources")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_THREE.TIPS_AND_RESOURCES')}
                </button>

                <button
                  className={linkStyle("test-video")}
                  onClick={() =>
                    document
                      .getElementById("test-video")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_THREE.TEST_VIDEO')}
                </button>
              </div>
            </div>
          </div>
          {/* left side bar end */}

          {/* right section start */}
          <div>
            <section id="intended-learners">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon01} alt="Enter Chat Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_THREE.INTENDED_LEARNERS')}
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_THREE.PARA')}
                </p>
              </div>

              <div className="mt-12">
                <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                  {t('UPDATE.STEP_THREE.WHAT_WILL_STUDENT_LEARN_IN_YOUR_COURSE')}
                </h4>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_THREE.YOU_MUST_ENTER')}
                </p>

                <div className="mt-4 space-y-2">
                  <div>
                    <input
                      {...register("learningObjective1")}
                      type="text"
                      placeholder="eg. Define the roles and responsibilities of the python developer"
                      className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.learningObjective1 && (
                      <p className="text-red-500 text-xs">
                        {errors.learningObjective1.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      {...register("learningObjective2")}
                      type="text"
                      placeholder="eg. Identify and manage python developer"
                      className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.learningObjective2 && (
                      <p className="text-red-500 text-xs">
                        {errors.learningObjective2.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                  {t('UPDATE.STEP_THREE.REQUIREMENTS_FOR_TAKING_THIS_COURSE')}
                </h4>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_THREE.LIST_THE_REQUIRES_SKILLS')}
                </p>
                <div className="mt-4 space-y-2">
                  <Controller
                    name="requirement"
                    control={control}
                    render={({ field }) => (
                      <ReactQuill
                        theme="snow"
                        value={field.value}
                        onChange={field.onChange}
                        style={{ height: "160px", marginBottom: "60px" }}
                      />
                    )}
                  />
                  {errors.requirement && (
                    <p className="text-red-500 text-xs">
                      {errors.requirement.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <section id="tips-and-resources">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon02} alt="Filled Circle Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_THREE.TIPS_AND_RESOURCES')}
                  </h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.START_WITH_YOUR_GOALS')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.SETTING_GOALS_FOR_WHAT')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.CREATE_AN_OUTLINE')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.DECIDE_WHAT_SKILLS')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.INTRODUCE_YOURSELF')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.PEOPLE_OUTLINE')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.SECTION_HAVE_A_CLEAR')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.INTRODUCE_EACH_SECTION')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.LECTURES_COVER_ONE_CONCEPT')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.A_GOOD_LECTURE_LENGTH')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.MIX_AND_MATCH_YOUR_LECTURE_TYPES')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.ALTERNATE_BETWEEN_FILM_AND_YOUR_SCREEN')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.PRACTICE_ACTIVITIES_CREATE_HANDS_ON')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.HELP_LEARNERS_APPLY')}
                    </p>
                  </div>
                </div>

                <div className="mt-12">
                  <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                    {t('UPDATE.STEP_THREE.WHAT_WILL_STUDENT_LEARN_IN_YOUR_COURSE')}
                  </h4>
                  <div className="space-y-5">
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        {t('UPDATE.STEP_THREE.SKILLQUEST_TRUST_AND_SAFETY')}
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        {t('UPDATE.STEP_THREE.OUR_POLICIES_FOR_INSTRUCTORS')}
                      </p>
                    </div>
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        {t('UPDATE.STEP_THREE.JOIN_THE_INSTRUCTOR_COMMUNITY')}
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        {t('UPDATE.STEP_THREE.A_PLACE_TO_CONNECT')}
                      </p>
                    </div>
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        {t('UPDATE.STEP_THREE.OFFICIAL_UDEMY')}
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        {t('UPDATE.STEP_THREE.LEARN_ABOUT_COURSE')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

            <section id="test-video">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon03} alt="Filled Circle Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_THREE.ARRANGE_YOUR_IDEAL')}
                  </h3>
                </div>
              </div>
              <div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_THREE.IMORTANT_TO_GET_YOUR_AUDIO')}
                </p>
              </div>

              <div className="flex gap-5 items-start sm:items-center flex-col sm:flex-row mt-8">
                <div className="relative">
                  <Image
                    className="w-full sm:w-[320px] h-[200px] object-cover rounded-[10px]"
                    src={videoImg}
                    alt="Video Img"
                  />
                  <div className="absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center">
                    <a href="javascript://">
                      <Image src={videoBtn} alt="Video Button" />
                    </a>
                  </div>
                </div>
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    {t('UPDATE.STEP_THREE.FREE_EXPERT_VIDEO_HELP')}{" "}
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    {t('UPDATE.STEP_THREE.GET_PERSONALISED_ADVICE')}{" "}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <div>
                  <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                    {t('UPDATE.STEP_THREE.TIPS_FOR_THE_BEST_VIDEO_EXPERIENCE')}
                  </h4>
                </div>
                <div className="space-y-5">
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.EQUIPMENT_CAN_BE_EASY')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.FANCY_EQUIPMENT')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.STUDENTS_NEED_TO_HEAR')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.GOOD_MICROPHONE')}
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.MAKE_A_STUDIO')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.CLEAN_UP_YOUR_BACKGROUND')}
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.LIGHT_THE_SCENE')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.TURN_OFF_OVERHEAD_LIGHTS')}
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.REDUCE_NOICE_AND_ECHO')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.FANS_OR_AIR_VENTS')}
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      {t('UPDATE.STEP_THREE.BE_CREATIVE')}
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      {t('UPDATE.STEP_THREE.PILLOWS_FORSOUNDPROOFING')}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div>
              <div className="flex justify-center mt-8 gap-3 mb-8">
                <button
                  type="button"
                  className="outline-secondary-button flex-1 md:flex-none"
                  onClick={handleSubmit((data) => onSubmit(data, "back"))}
                >
                  {t('UPDATE.STEP_THREE.BACK')}
                </button>
                <button
                  type="button"
                  className="primary-button flex-1 md:flex-none"
                  onClick={handleSubmit((data) => onSubmit(data, "next"))}
                >
                  {t('UPDATE.STEP_THREE.NEXT')}
                </button>
              </div>
            </div>
          </div>
          {/* right section end */}
        </div>
      </div>
    </>
  );
};

export default StepThree;
