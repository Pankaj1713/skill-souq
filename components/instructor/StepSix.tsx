"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import moment from "moment";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import useTranslation from "@/hooks/useTranslation";

import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import filledCircleIcon09 from "../../public/filled-circle-icon-09.svg";
import {
  deleteCoupon,
  getCoupon,
  updateCourseDetails,
} from "@/api/instructor/ApiService";
import { toast } from "sonner";
import AddNewCouponInstructor from "../modal/addNewCouponInstructor";
import { createPortal } from "react-dom";


const StepSix = ({ setStep }: any) => {
    const { t } = useTranslation();
    function DropdownMenu({ children, anchorEl, onClose }: any) {
  const menuRef: any = useRef(null);

  useEffect(() => {
    function handleClickOutside(e: any) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        anchorEl &&
        !anchorEl.contains(e.target)
      ) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, anchorEl]);

  if (!anchorEl) return null;

  const rect = anchorEl.getBoundingClientRect();

  return createPortal(
    <div
      ref={menuRef}
      style={{
        position: "absolute",
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX - 120, // adjust horizontal position if needed
        width: "160px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        zIndex: 9999,
      }}
    >
      {children}
    </div>,
    document.body
  );
}

const STORAGE_KEY = "instructor-step-six";

interface Option {
  text: string;
  isCorrect: boolean;
}

interface Question {
  question: string;
  options: Option[];
  marks: number;
}

type StepSixForm = {
  assessmentDuration: string;
  questions: Question[];
  subscriptionToggle: boolean;
  isCoinApplicable: boolean;
};

const optionSchema = yup.object({
  text: yup.string().trim().required(t('UPDATE.STEP_SIX.OPTION_TEXT_IS_REQUIRED')),
  isCorrect: yup.boolean().required(),
});

const questionSchema = yup.object({
  question: yup.string().trim().required(t('UPDATE.STEP_SIX.QUESTION_IS_REQUIRED')),
  options: yup
    .array()
    .of(optionSchema)
    .min(4, t('UPDATE.STEP_SIX.AT_LEAST_4_OPTIONS_REQUIRED'))
    .required(t('UPDATE.STEP_SIX.OPTIONS_ARE_REQUIRED'))
    .test(
      t('UPDATE.STEP_SIX.ONE_CORRECT'),
      t('UPDATE.STEP_SIX.EXACTLY_ONE_OPTION_MUST_BE_MARKED_AS_CORRECT'),
      function (options) {
        const correctCount =
          options?.filter((opt) => opt.isCorrect).length || 0;
        return correctCount === 1;
      }
    ),
  marks: yup
    .number()
    .min(1, t('UPDATE.STEP_SIX.MARKS_MUST_BE_AT_LEAST_1'))
    .positive(t('UPDATE.STEP_SIX.MARKS_MUST_BE_A_POSITIVE_NUMBER'))
    .required(t('UPDATE.STEP_SIX.MARKS_ARE_REQUIRED')),
});

const schema: yup.ObjectSchema<StepSixForm> = yup
  .object({
    assessmentDuration: yup
      .string()
      .trim()
      .required(t('UPDATE.STEP_SIX.ASSESSMENT_DURATION_IS_REQUIRED'))
      .test(
        t('UPDATE.STEP_SIX.IS_POSITIVE_NUMBER'),
        t('UPDATE.STEP_SIX.ASSESSMENT_DURATION_MUST_BE_POSITIVE_NUMBER'),
        (value) => {
          if (!value) return false;
          const num = parseFloat(value);
          return !isNaN(num) && num > 0;
        }
      ),
    questions: yup
      .array()
      .of(questionSchema)
      .min(1, t('UPDATE.STEP_SIX.AT_LEAST_ONE_QUESTION_IS_REQUIRED'))
      .required(),
    subscriptionToggle: yup.boolean().required(),
    isCoinApplicable: yup.boolean().required(),
  })
  .required();


  const router = useRouter();
  const [deleteCouponLoading, setDeleteCouponLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [Coupon, setCoupon] = useState(false);
  const [editCouponData, setEditCouponData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [couponList, setCouponList] = useState([]);
  const [couponId, setCouponId] = useState("");
  const [dataLoaded, setDataLoaded] = useState(false);
  const [activeId, setActiveId] = useState("coupons");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [loadingCoupon, setLoadingCoupon] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<StepSixForm>({
    resolver: yupResolver<StepSixForm>(schema),
    defaultValues: {
      assessmentDuration: "",
      questions: [
        {
          question: "",
          options: [
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
          ],
          marks: 1,
        },
      ],
      subscriptionToggle: false,
      isCoinApplicable: false,
    },
  });

  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control,
    name: "questions",
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.stepSixData) {
        reset(parsed.stepSixData);
        setDataLoaded(true);
      } else {
        setDataLoaded(true);
      }
    } else {
      setDataLoaded(true);
    }
  }, [reset]);

  // Save data on every change
  useEffect(() => {
    if (dataLoaded) {
      const subscription = watch((value) => {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : {};
        const updated = { ...parsed, stepSixData: value };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      });
      return () => subscription.unsubscribe();
    }
  }, [watch, dataLoaded]);

  const updateStep = (newStep: number) => {
    setStep(newStep);
    const savedData = localStorage.getItem(STORAGE_KEY);
    const parsed = savedData ? JSON.parse(savedData) : {};
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...parsed, step: newStep })
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => updateStep(5);

  const addNewQuestion = () => {
    const currentQuestions = watch("questions");

    // If no questions exist yet, just add the first one
    if (currentQuestions.length === 0) {
      appendQuestion({
        question: "",
        options: [
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
        ],
        marks: 1,
      });
      return;
    }

    // Validate last question before adding new
    const lastQuestion = currentQuestions[currentQuestions.length - 1];

    const allOptionsFilled = lastQuestion.options.every(
      (opt) => opt.text.trim() !== ""
    );

    const correctAnswersCount = lastQuestion.options.filter(
      (opt) => opt.isCorrect
    ).length;

    if (!lastQuestion.question.trim()) {
      toast.error(t('UPDATE.STEP_SIX.QUESTION_TEXT_CANNOT_BE_EMPTY'));
      return;
    }

    if (!allOptionsFilled) {
      toast.error(t('UPDATE.STEP_SIX.ALL_OPTIONS_MUST_BE_FILLED'));
      return;
    }

    if (correctAnswersCount !== 1) {
      toast.error(t('UPDATE.STEP_SIX.PLEASE_MARK_EXACTLY_ONE_CORRECT'));
      return;
    }

    // If validation passes, add new question
    appendQuestion({
      question: "",
      options: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ],
      marks: 1,
    });
  };

  const handleRemoveQuestion = (qIndex: number) => {
    removeQuestion(qIndex);
  };

  function convertSections(sections: any) {
    return sections.map((sec: any, index: any) => ({
      title: sec.sectionTitle || `Week ${index + 1}`,
      description: sec.description,
      syllabus: sec.parts.map((part: any) => {
        return {
          thumbnail: part.thumbnail,
          title: part.title,
          description: part.description,
          videoUrl: part.videoUrl,
          videoId: part.videoId,
          files: part.files.map((file: any) => {
            return { url: file.url, type: file.type };
          }),
        };
      }),
    }));
  }

  const onSubmit = handleSubmit(async (data) => {
    // Step 1
    const stepOneRaw = localStorage.getItem("instructor-step-one");
    const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

    // Step 3
    const stepThreeRaw = localStorage.getItem("instructor-step-three");
    const stepThree = stepThreeRaw ? JSON.parse(stepThreeRaw).stepThree : {};

    // Step 4
    const stepFourRaw = localStorage.getItem("instructor-step-four");
    const stepFour = stepFourRaw ? JSON.parse(stepFourRaw).stepFourData : {};

    // Step 5
    const stepFiveRaw = localStorage.getItem("instructor-step-five");
    const stepFive = stepFiveRaw ? JSON.parse(stepFiveRaw).stepFiveData : {};

    // Step 6 - validation is now handled by the form

    setLoading(true);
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
      section: convertSections(stepFour?.sections),
      language: stepFive?.language || "",
      level: stepFive?.level || "",
      welcomeMessage: stepFive?.welcomeMessage || "",
      congratsMessage: stepFive?.congratulationsMessage || "",
      weeklyStudy: stepFive?.weeklyStudy || "",
      courseDuration: stepFive?.courseDuration || "",
      coupons: couponList.map((q: any) => q._id) || [],
      assementDuration: data.assessmentDuration || 0,
      assessment: (data.questions || [])
        .filter((q: any) => q.question)
        .map((q: any) => ({
          question: q.question,
          options: q.options || [],
          marks: q.marks || 1,
        })),
      subscriptionToggle: data.subscriptionToggle,
      isCoinApplicable: data.isCoinApplicable,
    };
    if (stepOne?.subCategory){
      payload.subCategory = stepOne?.subCategory;
    }else{
      delete payload.subCategory;
    }
    const coureseId = localStorage.getItem("course-id");
    if (coureseId) {
      try {
        const response = await updateCourseDetails({
          ...payload,
          courseId: coureseId,
          status: "pending",
        });
        toast.success("Course created successfully!");
        localStorage.removeItem("instructor-step-six");
        localStorage.removeItem("instructor-step-five");
        localStorage.removeItem("instructor-step-four");
        localStorage.removeItem("instructor-step-three");
        localStorage.removeItem("instructor-step-one");
        localStorage.removeItem("course-id");
        router.push("/instructor/courses");
      } catch (error: any) {
        console.log(error);
        toast.error(error?.response?.data?.message || t('UPDATE.STEP_SIX.SOMETHING_WENT_WRONG'));
        setLoading(false);
      }
    }
  });

  const CouponHandler = async () => {
    const coureseId: any = localStorage.getItem("course-id");
    setLoadingCoupon(true);
    try {
      const response = await getCoupon(coureseId);
      setCouponList(response.data.data);
      setLoadingCoupon(false);
    } catch (error) {
      console.log(error);
      setLoadingCoupon(false);
    }
  };

  const onDelete = async (id: string) => {
    setDeleteCouponLoading(true);
    try {
      const response = await deleteCoupon(id);
      CouponHandler();
      setDeleteCouponLoading(false);
      setCouponId("");
      setIsOpen(false);
    } catch (error) {
      console.log(error);
      setDeleteCouponLoading(false);
    }
  };

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#coupons, #subscription-settings, #add-mcqs"
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const linkStyle = (id: string) =>
    `block text-sm text-start font-bold transition-colors ${
      activeId === id ? "text-[#0F431F]" : "text-[#696E6A]"
    }`;

  useEffect(() => {
    CouponHandler();
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* left side bar */}
        <div>
          <div className="hidden md:block sticky top-36">
            <h4 className="text-sm text-[#696E6A] font-semibold">
              {t('UPDATE.STEP_SIX.PUBLISH_COURSE')}
            </h4>
            <div className="text-[#DCE3DD] border-s border-s-[#DCE3DD] ps-2 mt-3 space-y-2">
              <button
                className={linkStyle("coupons")}
                onClick={() =>
                  document
                    .getElementById("coupons")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {t('UPDATE.STEP_SIX.PROMOTIONS')} &amp; {t('UPDATE.STEP_SIX.COUPONS')}
              </button>

              <button
                className={linkStyle("add-mcqs")}
                onClick={() =>
                  document
                    .getElementById("add-mcqs")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {t('UPDATE.STEP_SIX.ADD_MCQS')}
              </button>
            </div>
          </div>
        </div>

        {/* right section */}
        <div>
          <section id="coupons">
            <div className="flex gap-3 items-center mb-3">
              <i>
                <Image src={filledCircleIcon09} alt="Filled Circle Icon" />
              </i>
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                {t('UPDATE.STEP.SIX.PROMOTION_AND_COUPONS')}
              </h3>
            </div>
            <div>
              <div className="border border-[#D6DCD8] rounded-[21px] overflow-hidden">
                {/* Scroll wrapper */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-max">
                    <thead>
                      <tr className="bg-[#F4F4F4] text-sm font-medium">
                        <th className="text-sm text-[#696E6A] font-medium text-start ps-5 py-3">
                          {t('UPDATE.STEP_SIX.SR_NO')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-start">
                          {t('UPDATE.STEP_SIX.COUPON_CODE')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-start">
                          {t('UPDATE.STEP_SIX.DESCRIPTION')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-start">
                          {t('UPDATE.STEP_SIX.TYPE')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-start">
                          {t('UPDATE.STEP_SIX.VALUE')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-start">
                          {t('UPDATE.STEP_SIX.EXPIRY')}
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium">
                          {t('UPDATE.STEP_SIX.ACTION')}
                        </th>
                      </tr>
                    </thead>

                    {couponList.length === 0 && !loadingCoupon && (
                      <tbody>
                        <tr>
                          <td className="ps-5 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td>-</td>
                        </tr>
                      </tbody>
                    )}

                    {loadingCoupon && (
                      <tbody>
                        <tr>
                          <td className="ps-5 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="py-3 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="py-3 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="py-3 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="py-3 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="py-3 text-[#111111] text-base">
                            {t('UPDATE.STEP_SIX.LOADING')}
                          </td>
                          <td className="text-center">{t('UPDATE.STEP_SIX.LOADING')}</td>
                        </tr>
                      </tbody>
                    )}

                    <tbody>
                      {couponList.length > 0 &&
                        !loadingCoupon &&
                        couponList.map((coupon: any, index) => (
                          <tr key={coupon._id}>
                            <td className="py-3 text-[#111111] px-3">{index + 1}</td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.code}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.description}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.type}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.value}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {moment(coupon.expiry).format("DD/MM/YYYY")}
                            </td>

                            <td
                              className="text-center"
                              onClick={(e) => {
                                // toggle for same row; open for different row
                                setIsOpen((prev) =>
                                  couponId === coupon._id ? !prev : true
                                );
                                setCouponId(coupon._id);
                                setAnchorEl(e.currentTarget as HTMLElement);
                              }}
                            >
                              <span className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer hover:bg-[#275535]">
                                <span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                </span>
                              </span>
                            </td>
                            {isOpen && couponId === coupon._id && (
                              <DropdownMenu
                                anchorEl={anchorEl}
                                onClose={() => {
                                  setIsOpen(false);
                                  setAnchorEl(null);
                                }}
                              >
                                <div className="p-4">
                                  <span
                                    className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#0F431F] cursor-pointer"
                                    onClick={() => {
                                      setIsOpen(false);
                                      setAnchorEl(null);
                                      setEditCouponData(coupon);
                                      setCoupon(true);
                                    }}
                                  >
                                    Edit
                                  </span>
                                  <div className="border-t border-t-[#D6DCD8] my-3"></div>
                                  <span
                                    className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#FF4242] cursor-pointer"
                                    onClick={() => onDelete(coupon._id)}
                                  >
                                    {deleteCouponLoading
                                      ? t('UPDATE.STEP_SIX.DELETING')
                                      : t('UPDATE.STEP_SIX.DELETE')}
                                  </span>
                                </div>
                              </DropdownMenu>
                            )}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-center mt-5">
                <button
                  type="submit"
                  className="outline-secondary-button w-full md:w-auto"
                  onClick={() => {
                    setCoupon(true);
                    setEditCouponData(null);
                  }}
                >
                  {t('UPDATE.STEP_SIX.ADD_NEW_COUPON')}
                </button>
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

          {/* Assessment Duration */}
          <section id="assessment-duration">
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon07} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  {t('UPDATE.STEP_SIX.COURSE_ASSESSMENT')}
                </h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                {t('UPDATE.STEP_SIX.YOU_HAVE_TO_UPLOAD_AT_LEAST_10_MCQS')}
              </p>
              <div className="mt-2">
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.STEP_SIX.ASSESSMENT_DURATION')}
                </label>
                <div className="relative">
                  <Controller
                    name="assessmentDuration"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="number"
                        min="0"
                        step="1"
                        placeholder={t('UPDATE.STEP_SIX.ENTER_DURATION')}
                        className="w-full h-[50px] px-5 py-2 text-sm border border-gray-300 text-[#696E6A] rounded-[5px]  focus:outline-none focus:ring-2 focus:ring-primary"
                        {...field}
                      />
                    )}
                  />
                  <div className="pointer-events-none absolute inset-y-0 end-8 flex items-center px-4 text-gray-700">
                    {t('UPDATE.STEP_SIX.MINUTES')}
                  </div>
                </div>
                {errors.assessmentDuration && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.assessmentDuration.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

          {/* Subscription and Coin Settings */}
          <section id="subscription-settings">
            <div className="flex gap-3 items-center mb-3">
              <i>
                <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
              </i>
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                {t('UPDATE.STEP_SIX.SUBSCRIPTION_AND_COIN_SETTINGS')}
              </h3>
            </div>
            <p className="text-sm text-[#111111] leading-[1.4] mb-4">
              {t('UPDATE.STEP_SIX.CONFIGURE_SUBSCRIPTION_AND_COIN_OPTIONS')}
            </p>
            
            <div className="space-y-4">
              {/* Subscription Toggle */}
              <div className="flex items-center justify-between p-4 border border-gray-300 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">
                    {t('UPDATE.STEP_SIX.SUBSCRIPTION_TOGGLE')}
                  </label>
                  <p className="text-xs text-[#696E6A]">
                    {t('UPDATE.STEP_SIX.ENABLE_SUBSCRIPTION_FOR_THIS_COURSE')}
                  </p>
                </div>
                <Controller
                  name="subscriptionToggle"
                  control={control}
                  render={({ field }) => (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={field.value}
                        onChange={field.onChange}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  )}
                />
              </div>

              {/* Coin Applicable Toggle */}
              <div className="flex items-center justify-between p-4 border border-gray-300 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">
                    {t('UPDATE.STEP_SIX.COIN_APPLICABLE')}
                  </label>
                  <p className="text-xs text-[#696E6A]">
                    {t('UPDATE.STEP_SIX.ALLOW_COINS_TO_BE_USED_FOR_THIS_COURSE')}
                  </p>
                </div>
                <Controller
                  name="isCoinApplicable"
                  control={control}
                  render={({ field }) => (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={field.value}
                        onChange={field.onChange}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  )}
                />
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

          {/* Add MCQs */}
          <section id="add-mcqs">
            <div className="flex gap-3 items-center mb-3">
              <i>
                <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
              </i>
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                {t('UPDATE.STEP_SIX.ADD_MCQS')}
              </h3>
            </div>

            {!dataLoaded ? (
              <div className="text-center py-8">
                <p>{t('UPDATE.STEP_SIX.LOADING_FROM_DATA')}</p>
              </div>
            ) : (
              watch("questions")?.map((q, qIndex) => (
                <div
                  key={qIndex}
                  className="relative mt-6 border p-4 rounded-lg"
                >
                  {/* Remove Question Icon */}
                  <button
                    onClick={() => handleRemoveQuestion(qIndex)}
                    className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 
             bg-white rounded-full shadow w-8 h-8 flex items-center justify-center 
             text-gray-500 hover:text-red-500"
                    title="Remove Question"
                  >
                    ✖
                  </button>

                  <label className="text-lg text-[#111111] font-bold">
                    {t('UPDATE.STEP_SIX.QUESTION')} {qIndex + 1}
                  </label>
                  <Controller
                    name={`questions.${qIndex}.question`}
                    control={control}
                    render={({ field }) => (
                      <textarea
                        placeholder="Enter Question here..."
                        className="w-full h-[110px] px-5 py-2 text-sm border border-gray-300 text-[#696E6A] rounded-[5px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-primary"
                        {...field}
                      />
                    )}
                  />
                  {errors.questions?.[qIndex]?.question && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.question?.message}
                    </p>
                  )}

                  <h6 className="mt-4 text-[#111111] text-sm font-bold">
                    {t('UPDATE.STEP_SIX.OPTIONS')}
                  </h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {q.options.map((opt, optIndex) => (
                      <div
                        key={optIndex}
                        className="flex items-center space-x-2 p-2 rounded"
                      >
                        <Controller
                          name={`questions.${qIndex}.options.${optIndex}.text`}
                          control={control}
                          render={({ field }) => (
                            <input
                              type="text"
                              placeholder={`Option ${optIndex + 1}`}
                              className="flex-1 h-[50px] px-3 text-sm border border-gray-300 text-[#696E6A] rounded focus:outline-none focus:ring-2 focus:ring-primary"
                              {...field}
                            />
                          )}
                        />

                        <label className="flex items-center text-sm cursor-pointer select-none ps-2">
                          <Controller
                            name={`questions.${qIndex}.options.${optIndex}.isCorrect`}
                            control={control}
                            render={({ field }) => (
                              <>
                                <input
                                  type="radio"
                                  name={`correct-option-${qIndex}`} // group per question
                                  checked={field.value}
                                  onChange={() => {
                                    // Update the specific field value
                                    field.onChange(true);
                                    // Also update all options to ensure only one is correct
                                    const currentQuestions = watch("questions");
                                    const updatedQuestions = [
                                      ...currentQuestions,
                                    ];
                                    updatedQuestions[qIndex].options =
                                      updatedQuestions[qIndex].options.map(
                                        (o, i) => ({
                                          ...o,
                                          isCorrect: i === optIndex,
                                        })
                                      );
                                    setValue("questions", updatedQuestions, {
                                      shouldDirty: true,
                                      shouldValidate: true,
                                    });
                                  }}
                                  className="hidden peer"
                                />
                                <span
                                  className="w-6 h-6 me-2 flex items-center justify-center border-2 border-gray-400 rounded 
          peer-checked:bg-primary peer-checked:border-primary"
                                >
                                  <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M5 13l4 4L19 7"
                                    />
                                  </svg>
                                </span>
                                {t('UPDATE.STEP_SIX.CORRECT')}
                              </>
                            )}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.questions?.[qIndex]?.options && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.options?.message}
                    </p>
                  )}

                  <h6 className="mt-4 text-[#111111] text-sm font-bold">
                    Marks
                  </h6>
                  <Controller
                    name={`questions.${qIndex}.marks`}
                    control={control}
                    render={({ field }) => (
                      <input
                        type="number"
                        min="1"
                        step="1"
                        className="w-24 h-[40px] px-3 text-sm border border-gray-300 text-[#696E6A] rounded text-[#111111] focus:outline-none focus:ring-2 focus:ring-primary"
                        {...field}
                      />
                    )}
                  />
                  {errors.questions?.[qIndex]?.marks && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.marks?.message}
                    </p>
                  )}
                </div>
              ))
            )}

            <div className="mt-8 text-center">
              <button
                type="button"
                className="outline-secondary-button"
                onClick={addNewQuestion}
              >
                {t('UPDATE.STEP_SIX.ADD_NEW_QUESTION')}
              </button>
            </div>
          </section>

          <div className="flex justify-center mt-14 gap-3 mb-8">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              {t('UPDATE.STEP_SIX.BACK')}
            </button>
            <button
              type="submit"
              className="primary-button flex-1 md:flex-none"
              onClick={onSubmit}
            >
              {loading ? t('UPDATE.STEP_SIX.LOADING') : t('UPDATE.STEP_SIX.DONE')}
            </button>
          </div>
        </div>
      </div>
      {Coupon && (
        <AddNewCouponInstructor
          isOpen={Coupon}
          onClose={() => setCoupon(false)}
          CouponHandler={CouponHandler}
          initialData={editCouponData}
        />
      )}
    </div>
  );
};

export default StepSix;
