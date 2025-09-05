"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import StepFour from "./StepFour";
import StepFive from "./StepFive";
import StepSix from "./StepSix";
import { getCategoryApi, getSubCategoryApi } from "@/api/instructor/ApiService";

const STORAGE_KEY = "instructor-step-one";

const Instructor = () => {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [categories, setCategories] = useState<any>([]);
  const [subCategories, setSubCategories] = useState<any>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(true);
  const [loadingSubCategories, setLoadingSubCategories] = useState<boolean>(false);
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
    if (step > 1) setStep((prev) => prev - 1);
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

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4 px-6 md:px-12 pt-6 md:pt-12 pb-2">
          <div className="flex items-center gap-2 cursor-pointer" onClick={()=>router.push('/instructor/dashboard')}>
            <Image
              src="/logo.svg"
              alt="SkillSouq Logo"
              width={30}
              height={30}
            />
            <h1 className="capitalize font-semibold text-xl">SkillSouq</h1>
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            Step {step} of 6
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-200 relative mb-0">
          <div
            className="h-full bg-[#5AC485] transition-all duration-500"
            style={{ width: progressWidth }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="w-[510px] mx-auto px-4 md:px-6 xl:px-0">
          <div className="text-center">
            <h4 className="text-2xl font-medium font-pepi text-[#111111]">
              Add course Category
            </h4>
            <p className="text-black text-sm">
              Give a title that makes your course stand out in the crowd. Choose
              respective category to make it stand out in the crowd.
            </p>
          </div>

          {/* Category Selection */}
          <div className="mt-9">
            <p className="text-sm text-[#696E6A] mb-2">Choose A Category</p>
            <div className="flex gap-[10px] flex-col sm:flex-row justify-center border-primary">
              {loadingCategories
                ? Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-full sm:w-[250px] h-[120px] bg-gray-200 animate-pulse rounded-md"
                  />
                ))
                : categories.map((item: any) => (
                    <div
                      key={item._id}
                      onClick={() => setCategory(item._id)}
                      className={`cursor-pointer border-2 rounded-md p-2 ${
                        category === item._id
                          ? "border-primary"
                          : "border-transparent"
                      }`}
                    >
                      <img
                        className="w-full h-full object-cover"
                        src={item.logo}
                        alt="Category Img"
                      />
                    </div>
                  ))}
            </div>
          </div>

          {/* Sub-category Selection */}
          {category && (
            <div className="mt-9">
              <p className="text-sm text-[#696E6A] mb-2">
                Choose A Sub-Category
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-[10px]">
                {loadingSubCategories
                  ? Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-full sm:w-[250px] h-[120px] bg-gray-200 animate-pulse rounded-md"
                      />
                    ))
                  : subCategories.map((item: any) => (
                      <div
                        key={item._id}
                        onClick={() => setSubCategory(item._id)}
                        className={`flex rounded-[5px] border w-full sm:w-[250px] h-[120px] cursor-pointer ${
                          subCategory === item._id
                            ? "border-primary"
                            : "border-[#D6DCD8]"
                        }`}
                      >
                        <div className="flex justify-center items-center px-5 flex-1">
                          <p className="font-sm font-bold text-[#000000]">
                            {item.name}
                          </p>
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          )}

          <div className="flex justify-center mt-8 gap-3 mb-8">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              Back
            </button>
            <button
              type="button"
              className="primary-button flex-1 md:flex-none"
              onClick={handleNext}
            >
              Next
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
