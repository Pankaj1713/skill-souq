"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";

import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import StepSix from "./StepSix";
import {
  getCategoryApi,
  getCoursesDetail,
  getSubCategoryApi,
} from "@/api/instructor/ApiService";
import StepFour from "./StepFour";
import StepFive from "./StepFive";

const STORAGE_KEY = "instructor-step-one";

const Instructor = () => {
  const { t } = useTranslation();

  const router = useRouter();
  const searchparam = useSearchParams();
  const [step, setStep] = useState<number>(1);
  const [categories, setCategories] = useState<any>([]);
  const [subCategories, setSubCategories] = useState<any>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(true);
  const [loadingSubCategories, setLoadingSubCategories] =
    useState<boolean>(false);
  const [showSubCategory, showsubCategory] = useState(false);
  const [category, setCategory] = useState<string>("");
  const [subCategory, setSubCategory] = useState<string | null>(null);

  // Load saved step & selections on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsed = JSON.parse(savedData);
      setStep(parsed.step || 1);
      setCategory(parsed.category || null);
      setSubCategory(parsed.subCategory || null);
      showsubCategory(!!parsed.category);
    }
  }, []);

  // Save step & selections whenever they change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ step, category, subCategory })
    );
  }, [step, category, subCategory]);

  // Scroll to top whenever step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const progressWidth =
    step === 1
      ? "17%"
      : step === 2
      ? "34%"
      : step === 3
      ? "51%"
      : step === 4
      ? "68%"
      : step === 5
      ? "85%"
      : "100%";

  const handleNext = () => {
    if (!subCategory && step === 1) {
      toast.error("Please select Sub-Category");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    router.push("/instructor/courses");
  };

  const getCategory = async () => {
    try {
      setLoadingCategories(true);
      const response = await getCategoryApi();
      setCategories(response.data.data);
    } finally {
      setLoadingCategories(false);
    }
  };

  const getSubCategory = async () => {
    try {
      setLoadingSubCategories(true);
      const response = await getSubCategoryApi(category);
      setSubCategories(response.data.data);
    } finally {
      setLoadingSubCategories(false);
    }
  };

  useEffect(() => {
    if (category) {
      getSubCategory();
    }
  }, [category]);

  useEffect(() => {
    getCategory();
  }, []);

  const courseDetailHandler = async () => {
    const coureseId: any = localStorage.getItem("course-id");
    const response = await getCoursesDetail(coureseId);
    console.log(response.data.data.objective1,response.data.data.objective2,response.data.data.requiredSkills);
    const updatedData = {
      stepThree: {
        learningObjective1: response.data.data.objective1,
        learningObjective2: response.data.data.objective2,
        requirement: response.data.data.requiredSkills,
      },
    };
    const updated = {
      stepFiveData: {
        courseImage: response.data.data.courseImages[0],
        promoVideo: response.data.data.promotionalVideo,
        promoVideoThumbnail: response.data.data.promoVideoThumbnail,
        courseTitle: response.data.data.title,
        courseDescription: response.data.data.description,
        language: response.data.data.language,
        level: response.data.data.level,
        category: "",
        subCategory: "",
        currency: response.data.data.currency,
        price: `${response.data.data.price}`,
        welcomeMessage: response.data.data.welcomeMessage,
        congratulationsMessage: response.data.data.congratsMessage,
        weeklyStudy: response.data.data.weeklyStudy,
        courseDuration: response.data.data.courseDuration,
      },
    };
    // localStorage.setItem(
    //   "instructor-step-one",
    //   JSON.stringify({
    //     category: response.data.data.category._id,
    //     subCategory: response.data.data.subCategory._id,
    //   })
    // );
    const updatedDataSection = {
      stepFourData: {
        sections: response.data.data.section.map((s:any) => ({
          sectionTitle: s.title,
          description: s.description,
          parts: s.syllabus.map((p:any) => ({
            title: p.title,
            description: p.description,
            videoUrl: p.videoUrl instanceof File ? p.videoUrl.name : p.videoUrl,
            progreeField: 100,
            thumbnail: p.thumbnail,
            videoId: p.videoId,
          })),
        })),
      },
    };
    setCategory(response.data.data.category._id);
    setSubCategory(response.data.data.subCategory._id);
    localStorage.setItem("instructor-step-four", JSON.stringify(updatedDataSection));
    localStorage.setItem("instructor-step-five", JSON.stringify(updated));
    localStorage.setItem("instructor-step-three", JSON.stringify(updatedData));
  };

  useEffect(() => {
    if (searchparam.get("type") === "draft") {
      courseDetailHandler();
    }
  }, [searchparam]);

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Header */}
        <div className="flex flex-row md:flex-row justify-between items-center gap-2 mb-4 px-4 md:px-8 lg:px-12 pt-4 md:pt-8 pb-2">
          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={() => router.push("/instructor/dashboard")}
          >
            <Image
              src="/logo.svg"
              alt="SkillSouq Logo"
              width={20}
              height={20}
            />
            <h1 className="capitalize font-semibold text-lg md:text-xl">
              SkillSouq
            </h1>
          </div>
          <div className="text-sm text-gray-500">{t('UPDATE.INSTRCTOR.STEP')} {step} {t('UPDATE.INSTRCTOR.OF')} 6</div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-200 relative">
          <div
            className="h-full bg-[#5AC485] transition-all duration-500"
            style={{ width: progressWidth }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="w-full max-w-[510px] mx-auto px-4 sm:px-6 lg:px-0 mt-8 md:mt-12">
          <div className="text-center">
            <h4 className="text-xl md:text-2xl font-medium font-pepi text-[#111111]">
              {t('UPDATE.INSTRCTOR.ADD_COURSE_CATEGORY')}
            </h4>
            <p className="text-black text-sm md:text-base mt-2">
              {t('UPDATE.INSTRCTOR.SUB_HEADING')}
            </p>
          </div>

          {/* Category Selection */}
          <div className="mt-8">
            <p className="text-sm text-[#696E6A] mb-2">{t('UPDATE.INSTRCTOR.CHOOSE_A_CATEGORY')}</p>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3">
              {loadingCategories
                ? Array.from({ length: 2 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-full h-full bg-gray-200 animate-pulse rounded-md"
                    />
                  ))
                : categories.map((item: any) => (
                    <div
                      key={item._id}
                      onClick={() => setCategory(item._id)}
                      className={`flex items-center justify-center rounded-md border w-full h-full cursor-pointer p-4 text-center transition ${
                        category === item._id
                          ? "border-primary"
                          : "border-[#D6DCD8]"
                      }`}
                    >
                      <img
                        className="max-w-full max-h-full object-contain"
                        src={item.logo}
                        alt="Category Img"
                      />
                    </div>
                  ))}
            </div>
          </div>

          {/* Sub-category Selection */}
          {category && (
            <div className="mt-8">
              <p className="text-sm text-[#696E6A] mb-2">
                {t('UPDATE.INSTRCTOR.CHOOSE_A_SUB_CATEGORY')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {loadingSubCategories
                  ? Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-full h-[100px] bg-gray-200 animate-pulse rounded-md"
                      />
                    ))
                  : subCategories.map((item: any) => (
                      <div
                        key={item._id}
                        onClick={() => setSubCategory(item._id)}
                        className={`flex items-center justify-center rounded-md border w-full h-[100px] cursor-pointer p-4 text-center ${
                          subCategory === item._id
                            ? "border-primary"
                            : "border-[#D6DCD8]"
                        }`}
                      >
                        <p className="text-sm md:text-base font-bold text-[#000000]">
                          {item.name}
                        </p>
                      </div>
                    ))}
              </div>
            </div>
          )}
          <div className="flex justify-center mt-8 gap-3 mb-8 mx-2">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              {t('UPDATE.INSTRCTOR.BACK')}
            </button>
            <button
              type="button"
              className="primary-button flex-1 md:flex-none"
              onClick={handleNext}
            >
              {t('UPDATE.INSTRCTOR.NEXT')}
            </button>
          </div>
        </div>
      )}

      {step === 2 && <StepTwo setStep={setStep} />}
      {step === 3 && <StepThree setStep={setStep} />}
      {step === 4 && <StepFour setStep={setStep} />}
      {step === 5 && <StepFive setStep={setStep} />}
      {step === 6 && <StepSix setStep={setStep} />}
    </div>
  );
};

export default Instructor;
