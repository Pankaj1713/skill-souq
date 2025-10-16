"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import moment from "moment";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import useTranslation from "@/hooks/useTranslation";

import { yupResolver } from "@hookform/resolvers/yup";
import filledCircleIcon06 from "../../public/filled-circle-icon-06.svg";
import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import filledCircleIcon10 from "../../public/filled-circle-icon-10.svg";
import imgIcon from "../../public/img-icon.svg";
import videoBtn from "../../public/video-btn-2.svg";
import { addFileToS3Bucket } from "@/lib/Aws";
import {
  createCourses,
  createVideo,
  updateCourseDetails,
  uploadWithProgress,
} from "@/api/instructor/ApiService";
import PromoVideo from "./PromoVideo";

const STORAGE_KEY = "instructor-step-five";
const VALID_FILE_TYPES = ["image/png", "image/jpeg", "image/jpg"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

type StepFourForm = {
  courseImage: string;
  promoVideo: string;
  promoVideoThumbnail?: string;
  courseTitle: string;
  courseDescription: string;
  language: string;
  level: string;
  // category: string;
  // subCategory: string;
  currency: string;
  price: string;
  welcomeMessage: string;
  congratulationsMessage: string;
  weeklyStudy: string;
  courseDuration: string;
};

const StepFour = ({ setStep }: any) => {
    const { t } = useTranslation();

const schema: yup.ObjectSchema<StepFourForm> = yup
  .object({
    courseImage: yup.string().required(t('UPDATE.STEP_FOUR.COURSE_IMAGE_IS_REQUIRED')),
    promoVideo: yup.string().required(t('UPDATE.STEP_FOUR.PROMO_VEDIO_IS_REQUIRED')),
    promoVideoThumbnail: yup.string().optional(),
    courseTitle: yup.string().trim().required(t('UPDATE.STEP_FOUR.COURSE_TITLE_IS_REQUIRED')),
    courseDescription: yup
      .string()
      .required(t('UPDATE.STEP_FOUR.COURSE_DESCRIPTION_IS_REQUIRED'))
      .test(t('UPDATE.STEP_FOUR.NON_EMPTY_HTML'), t('UPDATE.STEP_FOUR.COURSE_DESCRIPTION_IS_REQUIRED'), (value) => {
        if (typeof value !== "string") return false;
        const clean = value.replace(/<(.|\n)*?>/g, "").trim();
        return clean.length > 0;
      }),
    language: yup.string().trim().required(t('UPDATE.STEP_FOUR.LANGUAGE_IS_REQUIRED')),
    level: yup.string().trim().required(t('UPDATE.STEP_FOUR.LEVEL_IS_REQUIRED')),
    // category: yup.string().trim().required("Category is required"),
    // subCategory: yup.string().trim().required("Subcategory is required"),
    currency: yup.string().trim().required(t('UPDATE.STEP_FOUR.CURRENCY_IS_REQUIRED')),
    price: yup
      .string()
      .trim()
      .required(t('UPDATE.STEP_FOUR.PRICE_IS_REQUIRED'))
      .test(
        t('UPDATE.STEP_FOUR.IS_POSITIVE_NUMBER'),
        t('UPDATE.STEP_FOUR.PRICE_MUST_BE_ZERO_OR_POSITIVE_NUMBER'),
        (value) => {
          if (!value) return false;
          const num = parseFloat(value);
          return !isNaN(num) && num >= 0;
        }
      ),
    welcomeMessage: yup.string().trim().required(t('UPDATE.STEP_FOUR.WELCOME_MESSAGE_IS_REQUIRED')),
    congratulationsMessage: yup
      .string()
      .trim()
      .required(t('UPDATE.STEP_FOUR.CPNGRAGRATE_MESSAGE_IS_REQUIRED')),
    weeklyStudy: yup
      .string()
      .trim()
      .required(t('UPDATE.STEP_FOUR.WEEKLY_STUDY_IS_REQUIRED'))
      .test(
        t('UPDATE.STEP_FOUR.IS_POSITIVE_NUMBER'),
        t('UPDATE.STEP_FOUR.WEEKLY_STUDY_MUST_BE_POSITIVE_NUMBER'),
        (value) => {
          if (!value) return false;
          const num = parseFloat(value);
          return !isNaN(num) && num > 0;
        }
      ),
    courseDuration: yup
      .string()
      .trim()
      .required(t('UPDATE.STEP_FOUR.COURSE_DURATION_IS_REQUIRED'))
      .test(
        t('UPDATE.STEP_FOUR.IS_POSITIVE_NUMBER'),
        t('UPDATE.STEP_FOUR.COURSE_DURATION_MUST_BE_POSITIVE_NUMBER'),
        (value) => {
          if (!value) return false;
          const num = parseFloat(value);
          return !isNaN(num) && num > 0;
        }
      ),
  })
  .required();

  const [activeId, setActiveId] = useState("course-landing-page");
  const [formReady, setFormReady] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [videoProgress, setVideoProgress] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useForm<StepFourForm>({
    resolver: yupResolver<StepFourForm>(schema),
    defaultValues: {
      courseImage: "",
      promoVideo: "",
      promoVideoThumbnail: "",
      courseTitle: "",
      courseDescription: "",
      language: "",
      level: "",
      currency: "",
      price: "",
      welcomeMessage: "",
      congratulationsMessage: "",
      weeklyStudy: "",
      courseDuration: "",
    },
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.stepFiveData) {
        Object.entries(parsed.stepFiveData as Partial<StepFourForm>).forEach(
          ([key, value]) => {
            const normalized =
              value === null || value === undefined ? "" : (value as any);
            setValue(key as keyof StepFourForm, normalized as any, {
              shouldDirty: false,
              shouldValidate: false,
            });
          }
        );
      }
    }
  }, [setValue]);

  // Save to localStorage on every change
  useEffect(() => {
    const subscription = watch((value) => {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      const updated = {
        ...parsed,
        stepFiveData: value,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const handleSaveAndGo = async (direction: "back" | "next") => {
    if (direction === "next") {
      const { courseImage, promoVideo, price } = getValues();
      if (!courseImage || !promoVideo || !price?.trim()) {
        toast.error(t('UPDATE.STEP_FOUR.PLEASE_FILL_ALL_REQUIRED'));
        return;
      }
      const stepOneRaw = localStorage.getItem("instructor-step-one");
      const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

      // Step 3
      const stepThreeRaw = localStorage.getItem("instructor-step-three");
      const stepThree = stepThreeRaw ? JSON.parse(stepThreeRaw).stepThree : {};

      const stepFiveRaw = localStorage.getItem("instructor-step-five");
      const stepFive = stepFiveRaw ? JSON.parse(stepFiveRaw).stepFiveData : {};

      const payload = {
        title: stepFive?.courseTitle || "",
        description: stepFive?.courseDescription || "",
        objective1: stepThree?.learningObjective1 || "",
        objective2: stepThree?.learningObjective2 || "",
        requiredSkills: stepThree?.requirement || "",
        promotionalVideo: stepFive?.promoVideo || "",
        courseImages: stepFive?.courseImage ? [stepFive.courseImage] : [],
        category: stepOne?.category || "",
        subCategory: stepOne?.subCategory || "",
        currency: stepFive?.currency || "",
        price: stepFive?.price ? Number(stepFive.price) : 0,
        language: stepFive?.language || "",
        level: stepFive?.level || "",
        welcomeMessage: stepFive?.welcomeMessage || "",
        congratsMessage: stepFive?.congratulationsMessage || "",
        weeklyStudy: stepFive?.weeklyStudy || "",
        courseDuration: stepFive?.courseDuration || "",
      };
      if (stepOne?.subCategory){
        payload.subCategory = stepOne?.subCategory;
      }else{
        delete payload.subCategory;
      }
      setLoading(true);
      const coureseId = localStorage.getItem("course-id");
      if (coureseId) {
        try {
          const response = await updateCourseDetails({
            ...payload,
            courseId: coureseId,
            status: "draft",
          });
          setStep((prev: number) => prev + 1);
        } catch (error: any) {
          console.log(error);
          toast.error(error?.response?.data?.message || t('UPDATE.STEP_FOUR.SOMETHING_WENT_WRONG'));
          setLoading(false);
        }
      } else {
        try {
          const response = await createCourses({ ...payload, status: "draft" });
          localStorage.setItem("course-id", response.data.data._id);
          setStep((prev: number) => prev + 1);
        } catch (error: any) {
          console.log(error);
          toast.error(error?.response?.data?.message || t('UPDATE.STEP_FOUR.SOMETHING_WENT_WRONG'));
          setLoading(false);
        }
      }
    } else {
      setStep((prev: number) => (direction === "back" ? prev - 1 : prev + 1));
    }
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0]; // single file
    if (!file) return;

    // ✅ validate type
    if (!VALID_FILE_TYPES.includes(file.type)) {
      toast.error(t('UPDATE.STEP_FOUR.INVALID_FILE_TYPE'), {
        description: t('UPDATE.STEP_FOUR.ONLY_PNG_JPG'),
      });
      e.target.value = ""; // reset input
      return;
    }

    // ✅ validate size
    if (file.size > MAX_FILE_SIZE) {
      toast.error(t('UPDATE.STEP_FOUR.FILE_TOO_LARGE'), {
        description: t('UPDATE.STEP_FOUR.FILE_SIZE_MUST_NOT_EXCEED'),
      });
      e.target.value = ""; // reset input
      return;
    }

    try {
      setImageLoading(true);
      const response: any = await addFileToS3Bucket(file, "skillsouq");
      setValue("courseImage", response.imageUrl, {
        shouldDirty: true,
        shouldValidate: true,
      });
    } catch (err) {
      toast.error( t('UPDATE.STEP_FOUR.UPLOAD_FAILED'), { description: t('UPDATE.STEP_FOUR.COULD_NOT_UPLOAD_FILE') });
      console.error(err);
    } finally {
      setImageLoading(false);
    }

    e.target.value = "";
  };

  const waitForThumbnail = async (url: string, retries = 10, delay = 2000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url; // thumbnail exists
      } catch (err) {
        console.log("Thumbnail not ready yet, retrying...");
      }
      await new Promise((r) => setTimeout(r, delay));
    }
    throw new Error("Thumbnail not generated in time");
  };

  const handleFileUploadVideo = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setVideoProgress(true);
      // Step 1: Create video in Bunny
      const videoId = await createVideo(file.name);

      // Step 2: Generate upload URL
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      // Step 3: Upload with progress tracking
      await uploadWithProgress(file, uploadUrl, (percent: any) => {
        setVideoProgress(true);
      });

      // Step 4: Generate HLS URL
      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;

      const readyThumbnail = await waitForThumbnail(thumbnailUrl);

      // Step 5: Save video URL in form state
      setValue("promoVideo", hlsUrl, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setValue("promoVideoThumbnail", readyThumbnail, { shouldDirty: true });

      setVideoProgress(false);
    } catch (error) {
      console.error("Upload failed:", error);
      setVideoProgress(false);
    } finally {
      e.target.value = ""; // reset input
      setVideoProgress(false);
    }
  };

  useEffect(() => {
    setFormReady(true);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#course-landing-page, #pricing, #course-messages"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      {
        threshold: 0.4,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkStyle = (id: string) =>
    `block text-sm text-start font-bold transition-colors ${
      activeId === id ? "text-[#0F431F]" : "text-[#696E6A]"
    }`;

  const handleBack = () => handleSaveAndGo("back");
  const handleNext = handleSubmit(() => handleSaveAndGo("next"));

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
          {/* left side bar start */}
          <div>
            <div className="hidden md:block sticky top-36">
              <h4 className="text-sm text-[#696E6A] font-semibold">
                {t('UPDATE.STEP_FOUR.PUBLISH_COURSE')}
              </h4>
              <div className="text-[#DCE3DD] border-s border-s-[#DCE3DD] ps-2 mt-3 space-y-2">
                <button
                  className={linkStyle("course-landing-page")}
                  onClick={() =>
                    document
                      .getElementById("course-landing-page")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_FOUR.COURSE_LANDING_PAGE')}
                </button>

                <button
                  className={linkStyle("pricing")}
                  onClick={() =>
                    document
                      .getElementById("pricing")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_FOUR.PRICING')}
                </button>

                <button
                  className={linkStyle("course-messages")}
                  onClick={() =>
                    document
                      .getElementById("course-messages")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t('UPDATE.STEP_FOUR.COURSE_MESSAGES')}
                </button>
              </div>
            </div>
          </div>
          {/* left side bar end */}

          {/* right section start */}
          <div>
            <section id="course-landing-page">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon06} alt="Filled Circle Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_FOUR.COURSE_LANDING_PAGE')}
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_FOUR.PARA')}
                </p>
              </div>
              <div className="mt-6">
                <label className="text-sm font-bold text-[#111111] mb-2 block ">
                  {t('UPDATE.STEP_FOUR.COURSE_IMAGE')}
                </label>
                <label className="flex gap-5 items-start sm:items-center flex-col sm:flex-row">
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center relative overflow-hidden">
                    {watch("courseImage") ? (
                      <>
                        <img
                          key={(watch("courseImage") as string) || "img"}
                          src={(watch("courseImage") as string) || ""}
                          alt="Img Icon"
                          className="w-full h-full object-cover rounded-[10px]"
                        />
                      </>
                    ) : (
                      <Image src={imgIcon} alt="Img Icon" />
                    )}
                  </div>
                  <div className="flex-1 gap-2">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      {t('UPDATE.STEP_FOUR.UPLOAD_YOUR_COURSE_IMAGE_HERE')}
                    </p>
                    <div className="flex gap-2 items-center">
                      <span className="outline-secondary-button w-full md:w-auto bg-white cursor-pointer">
                        {imageLoading ? t('UPDATE.STEP_FOUR.UPLOADING') : t('UPDATE.STEP_FOUR.UPLOAD')}
                      </span>
                      {watch("courseImage") && (
                        <span
                          className="!text-red-500 outline-secondary-button w-full md:w-auto bg-white cursor-pointer border !border-red-500"
                          onClick={() =>
                            setValue("courseImage", "", {
                              shouldDirty: true,
                              shouldValidate: true,
                            })
                          }
                        >
                          {t('UPDATE.STEP_FOUR.REMOVE')}
                        </span>
                      )}
                    </div>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {errors.courseImage && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.courseImage.message as string}
                  </p>
                )}
              </div>
              <div className="mt-6">
                <label className="text-sm font-bold text-[#111111] mb-2 block ">
                  {t('UPDATE.STEP_FOUR.PROMOTIONAL_VIDEO')}
                </label>
                <label className="flex gap-5 items-start sm:items-center flex-col sm:flex-row">
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center relative overflow-hidden">
                    {watch("promoVideo") ? (
                      <PromoVideo
                        src={(watch("promoVideo") as string) || ""}
                        thumbnail={
                          (watch("promoVideoThumbnail") as string) || ""
                        }
                        videoBtn={videoBtn}
                      />
                    ) : (
                      <Image src={videoBtn} alt="Img Icon" />
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      {t('UPDATE.STEP_FOUR.YOUR_PROMO_VIDEO')}
                    </p>
                    <div className="flex gap-2 items-center">
                      <span className="outline-secondary-button bg-white w-full md:w-auto cursor-pointer">
                        {!videoProgress ? t('UPDATE.STEP_FOUR.UPLOAD') : t('UPDATE.STEP_FOUR.UPLOADING')}
                      </span>
                      {watch("promoVideo") && (
                        <span
                          className="!text-red-500 outline-secondary-button w-full md:w-auto bg-white cursor-pointer border !border-red-500"
                          onClick={() => {
                            setValue("promoVideoThumbnail", "", {
                              shouldDirty: true,
                            });
                            setValue("promoVideo", "", {
                              shouldDirty: true,
                              shouldValidate: true,
                            });
                          }}
                        >
                          {t('UPDATE.STEP_FOUR.REMOVE')}
                        </span>
                      )}
                    </div>
                  </div>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileUploadVideo}
                    className="hidden"
                  />
                </label>
                {errors.promoVideo && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.promoVideo.message as string}
                  </p>
                )}
              </div>
            </section>
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <section id="pricing">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon07} alt="Filled Circle Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_FOUR.COURSE_DETAILS')}
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_FOUR.YOU_MUST_ENTER_AT_LEAST')}
                </p>
              </div>

              <div className="mt-3">
                <div>
                  <label className="text-sm text-[#111111]">{t('UPDATE.STEP_FOUR.COURSE_TITLE')}</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Course Title"
                      {...(register as any)("courseTitle")}
                      className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                    />
                    {errors.courseTitle && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.courseTitle.message as string}
                      </p>
                    )}
                    {/* <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span> */}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm text-[#111111]">
                    {t('UPDATE.STEP_FOUR.COURSE_DESCRIPTION')}
                  </label>
                  <div className="relative">
                    {formReady && (
                      <Controller
                        name="courseDescription"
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
                    )}
                    {errors.courseDescription && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.courseDescription.message as string}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <h6 className="text-[#111111] text-sm font-bold mb-2">
                    {t('UPDATE.STEP_FOUR.BASIC_INFORMATION')}
                  </h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pe-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                        {...(register as any)("language")}
                      >
                        <option value="">{t('UPDATE.STEP_FOUR.SELECT_LANGUAGE')}</option>
                        <option value="English (U.S.)">{t('UPDATE.STEP_FOUR.ENGLISH')}</option>
                        <option value="french">{t('UPDATE.STEP_FOUR.FRENCH')}</option>
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center h-[50px] px-4 text-gray-700">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {errors.language && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.language.message as string}
                        </p>
                      )}
                    </div>
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pe-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                        {...(register as any)("level")}
                      >
                        <option value="">{t('UPDATE.STEP_FOUR.SELECT_LEVEL')}</option>
                        <option value="Beginner">{t('UPDATE.STEP_FOUR.BEGINNER')}</option>
                        <option value="Intermediate">{t('UPDATE.STEP_FOUR.INTERMEDIATE')}</option>
                        <option value="Advanced">{t('UPDATE.STEP_FOUR.ADVANCED')}</option>
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 h-[50px] end-0 flex items-center px-4 text-gray-700">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {errors.level && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.level.message as string}
                        </p>
                      )}
                    </div>
                    {/* <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                        {...(register as any)("category")}
                      >
                        <option value="">Select Category</option>
                        <option value="IT and Software">IT and Software</option>
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {errors.category && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.category.message as string}
                        </p>
                      )}
                    </div> */}
                    {/* <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                        {...(register as any)("subCategory")}
                      >
                        <option value="">Select Subcategory</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Mobile Development">
                          Mobile Development
                        </option>
                        <option value="Frontend Development">
                          Frontend Development
                        </option>
                        <option value="Backend Development">
                          Backend Development
                        </option>
                        <option value="Data Science">Data Science</option>
                        <option value="Machine Learning">
                          Machine Learning
                        </option>
                        <option value="Artificial Intelligence">
                          Artificial Intelligence
                        </option>
                        <option value="Blockchain">Blockchain</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {errors.subCategory && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.subCategory.message as string}
                        </p>
                      )}
                    </div> */}

                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        placeholder={t('UPDATE.STEP_FOUR.WEEKLY_STUDY')}
                        {...(register as any)("weeklyStudy")}
                        className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                      />

                      <div className="pointer-events-none absolute inset-y-0 h-[50px] end-0 flex items-center px-4 text-gray-700">
                        {t('UPDATE.STEP_FOUR.HOUR')}
                      </div>
                      {errors.weeklyStudy && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.weeklyStudy.message as string}
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        placeholder="Course Duration"
                        {...(register as any)("courseDuration")}
                        className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                      />

                      <div className="pointer-events-none absolute inset-y-0 end-0 h-[50px] flex items-center px-4 text-gray-700">
                        {t('UPDATE.STEP_FOUR.WEEK')}
                      </div>
                      {errors.courseDuration && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.courseDuration.message as string}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  {t('UPDATE.STEP_FOUR.SET_PRICE_FOR_YOUR_COURSE')}
                </h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                {t('UPDATE.STEP_FOUR.SELECT_THE_CURRENCY')}
              </p>
            </div>
            <div className="flex justify-between items-center border border-[#0F431F] bg-[#ECF0ED] rounded-[5px] px-5 py-4 mt-4">
              <h6 className="text-lg text-[#111111] font-medium mb-0">
                {t('UPDATE.STEP_FOUR.SUGGESTED_PRICE')}
              </h6>
              <p className="text-sm text-[#696E6A] mb-0">{t('UPDATE.STEP_FOUR.RS')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              <div className="relative">
                <select
                  className="appearance-none w-full h-[50px] px-5 pe-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                  {...(register as any)("currency")}
                >
                  <option value="">{t('UPDATE.STEP_FOUR.SELECT_CURRENCY')}</option>
                  <option value="USD">{t('UPDATE.STEP_FOUR.USD')}</option>
                  <option value="INR">{t('UPDATE.STEP_FOUR.INR')}</option>
                  <option value="SAR">{t('UPDATE.STEP_FOUR.SAR')}</option>
                </select>

                <div className="pointer-events-none absolute h-[50px] inset-y-0 end-0 flex items-center px-4 text-gray-700">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                {errors.currency && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.currency.message as string}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={t('UPDATE.STEP_FOUR.WRITE_A_FAIR_PRICE')}
                  {...(register as any)("price")}
                  className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                />
                {errors.price && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.price.message as string}
                  </p>
                )}
              </div>
            </div>

            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <section id="course-messages">
              <div>
                <div className="flex gap-3 items-center mb-3">
                  <i>
                    <Image src={filledCircleIcon10} alt="Filled Circle Icon" />
                  </i>
                  <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                    {t('UPDATE.STEP_FOUR.COURSE_MESSAGES')}
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  {t('UPDATE.STEP_FOUR.WRITE_MESSAGES')}
                </p>

                <div className="mt-4">
                  <label className="text-sm text-[#111111]">
                    {t('UPDATE.STEP_FOUR.WELCOME_MESSAGE')}
                  </label>
                  <div className="relative">
                    <textarea
                      {...(register as any)("welcomeMessage")}
                      placeholder={t('UPDATE.STEP_FOUR.INSERT_YOUR_CATCHY_WELCOME_MESSAGE')}
                      className="w-full h-[110px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                    ></textarea>
                    {errors.welcomeMessage && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.welcomeMessage.message as string}
                      </p>
                    )}

                    {/* <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span> */}
                  </div>
                </div>
                <div className="mt-3">
                  <label className="text-sm text-[#111111]">
                    {t('UPDATE.STEP_FOUR.CONGRATULATIONS_MESSAGE')}
                  </label>
                  <div className="relative">
                    <textarea
                      {...(register as any)("congratulationsMessage")}
                      placeholder={t('UPDATE.STEP_FOUR.INSERT_YOUR_CATCHY_CONGRATULATIONS_MESSAGE')}
                      className="w-full h-[110px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                    ></textarea>
                    {errors.congratulationsMessage && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.congratulationsMessage.message as string}
                      </p>
                    )}

                    {/* <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span> */}
                  </div>
                </div>
              </div>
            </section>

            <div>
              <div className="flex justify-center mt-8 gap-3 mb-8">
                <button
                  type="submit"
                  className="outline-secondary-button flex-1 md:flex-none"
                  onClick={handleBack}
                >
                  {t('UPDATE.STEP_FOUR.BACK')}
                </button>
                <button
                  type="submit"
                  className="primary-button flex-1 md:flex-none"
                  onClick={handleNext}
                  disabled={loading}
                >
                  {loading ? t('UPDATE.STEP_FOUR.LOADING') : t('UPDATE.STEP_FOUR.NEXT')}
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

export default StepFour;
