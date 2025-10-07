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
                Course Planning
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
                  Intended Learners
                </button>

                <button
                  className={linkStyle("tips-and-resources")}
                  onClick={() =>
                    document
                      .getElementById("tips-and-resources")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Tips And Resources
                </button>

                <button
                  className={linkStyle("test-video")}
                  onClick={() =>
                    document
                      .getElementById("test-video")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Test Video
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
                    Intended Learners
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  The following descriptions will be publicly visible on
                  your Course Landing Page and will have a direct impact on your
                  course performance. These descriptions will help learners
                  decide if your course is right for them or not.
                </p>
              </div>

              <div className="mt-12">
                <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                  What Will Student Learn In Your Course
                </h4>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  You must enter at least 2 learning objectives or outcomes that
                  learners can expect to achieve after completing your course.
                  It will help you achieve your task.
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
                  Requirements For Taking This Course
                </h4>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  List the required skills, experience, tools or equipment
                  learners should have prior to taking your course. If there are
                  no requirements, use this space as an opportunity to lower the
                  barrier for beginners.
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
                    Tips And Resources
                  </h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Start with your goals.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Setting goals for what learners will accomplish in your
                      course (also known as learning objectives) at the
                      beginning will help you determine what content to include
                      in your course and how you will teach the content to help
                      your learners achieve the goals.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Create an outline.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Decide what skills you’ll teach and how you’ll teach them.
                      Group related lectures into sections. Each section should
                      have at least 3 lectures, and include at least one
                      assignment or practical activity. Learn more.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Introduce yourself and create momentum.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      People online want to start learning quickly. Make an
                      introduction section that gives learners something to be
                      excited about in the first 10 minutes.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Sections have a clear learning objective.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Introduce each section by describing the section's goal
                      and why it’s important. Give lectures and sections titles
                      that reflect their content and have a logical flow.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Lectures cover one concept.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      A good lecture length is 2-7 minutes to keep students
                      interested and help them study in short bursts. Cover a
                      single topic in each lecture so learners can easily find
                      and re-watch them later.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Mix and match your lecture types.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Alternate between filming yourself, your screen, and
                      slides or other visuals. Showing yourself can help
                      learners feel connected.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Practice activities create hands-on learning.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Help learners apply your lessons to their real world with
                      projects, assignments, coding exercises, or worksheets.
                    </p>
                  </div>
                </div>

                <div className="mt-12">
                  <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                    What Will Student Learn In Your Course
                  </h4>
                  <div className="space-y-5">
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        Skillquest Trust & Safety
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        Our policies for instructors and students
                      </p>
                    </div>
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        Join the instructor community
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        A place to connect with other instructors
                      </p>
                    </div>
                    <div>
                      <h6 className="text-sm font-bold text-[#111111]">
                        Official Udemy Course: How to Create an Online Course
                      </h6>
                      <p className="text-sm text-[#697077] leading-[1.4]">
                        Learn about course creation from the Udemy Instructor
                        Team and experienced instructors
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
                    Arrange your ideal studio and get early feedback
                  </h3>
                </div>
              </div>
              <div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  It's important to get your audio and video set up correctly
                  now, because it's much more difficult to fix your videos after
                  you’ve recorded. There are many creative ways to use what you
                  have to create professional looking video.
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
                    Free Expert Video Help{" "}
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    A Get personalized advice on your audio and video. Elevate
                    your course look and feel{" "}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <div>
                  <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">
                    Tips For The Best Video Experience
                  </h4>
                </div>
                <div className="space-y-5">
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Equipment can be easy.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      You don’t need to buy fancy equipment. Most smartphone
                      cameras can capture video in HD, and you can record audio
                      on another phone or external microphone.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Students need to hear you.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      A good microphone is the most important piece of equipment
                      you will choose. There are lot of affordable options..
                      Make sure it’s correctly plugged in and 6-12 inches (15-30
                      cm) from you.
                    </p>
                  </div>
                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Make a studio.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Clean up your background and arrange props. Almost any
                      small space can be transformed with a backdrop made of
                      colored paper or an ironed bed sheet.
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Light the scene and your face.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Turn off overhead lights. Experiment with three point
                      lighting by placing two lamps in front of you and one
                      behind aimed on the background.
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Reduce noise and echo.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Turn off fans or air vents, and record at a time when it’s
                      quiet. Place acoustic foam or blankets on the walls, and
                      bring in rugs or furniture to dampen echo.
                    </p>
                  </div>

                  <div>
                    <h6 className="text-sm font-bold text-[#111111]">
                      Be creative.
                    </h6>
                    <p className="text-sm text-[#111111] leading-[1.4]">
                      Students won’t see behind the scenes. No one will know if
                      you’re surrounded by pillows for soundproofing...unless
                      you tell other instructors in the community!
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
                  Back
                </button>
                <button
                  type="button"
                  className="primary-button flex-1 md:flex-none"
                  onClick={handleSubmit((data) => onSubmit(data, "next"))}
                >
                  Next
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
