"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";

import { getCategoryApi } from "@/api/instructor/ApiService";
import PoadcastSteptwo from "./PoadcastSteptwo";

const STORAGE_KEY = "podcast-step-one";

const Poadcast = () => {
    const { t } = useTranslation();

  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [categories, setCategories] = useState<any>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(true);
  const [category, setCategory] = useState<string>("");

  // Load saved step & selections on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsed = JSON.parse(savedData);
      setStep(parsed.step || 1);
      setCategory(parsed.category || null);
    }
  }, []);

  // Save step & selections whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, category }));
  }, [step, category]);

  // Scroll to top whenever step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const progressWidth = step === 1 ? "50%" : "100%";

  const handleNext = () => {
    if (!category) {
      toast.error(t('UPDATE.PODCAST.PLEASE_SELECT_A_CATEGORY'));
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    router.push("/instructor/podcasts");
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

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <>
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
            {t('UPDATE.PODCAST.STEP')} {step} {t('UPDATE.PODCAST.OF')} 2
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
      {step === 1 && (
        <div className="w-[510px] mx-auto px-4 md:px-6 xl:px-0">
          <div className="text-center">
            <h4 className="text-2xl font-medium font-pepi text-[#111111]">
              {t('UPDATE.PODCAST.ADD_PODCAST_CATEGORY')}
            </h4>
            <p className="text-black text-sm">
              {t('UPDATE.PODCAST.GIVE_A_TITLE')}
            </p>
          </div>

          {/* Category Selection */}
          <div className="mt-9">
            <p className="text-sm text-[#696E6A] mb-2">{t('UPDATE.PODCAST.CHOOSE_A_CATEGORY')}</p>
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

          <div className="flex justify-center mt-8 gap-3 mb-8">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              {t('UPDATE.PODCAST.BACK')}
            </button>
            <button
              type="button"
              className="primary-button flex-1 md:flex-none"
              onClick={handleNext}
            >
              {t('UPDATE.PODCAST.NEXT')}
            </button>
          </div>
        </div>
      )}
      {step === 2 && <PoadcastSteptwo setStep={setStep} />}
    </>
  );
};

export default Poadcast;
