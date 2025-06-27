"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { ChevronDown, X } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import axios from "axios";
import { toast } from "sonner";
import Cookies from "js-cookie";

import SmileEmoji from "../../app/assets/images/smile-emoji.svg";
import Helix from "../../app/assets/images/helix.svg";
import Star from "../../app/assets/images/star.svg";
import Lines from "../../app/assets/images/lines.svg";
import { useRouter } from "next/navigation";
import { useLocalRemoveItem, useLocalSetItem } from "@/lib/localStorage";
import { useAppDispatch } from "@/store/store";
import { setLoginModal } from "@/store/slice/authSlice";
import {
  INDUSTRY_OPTIONS,
  PROFESSIONAL_GOALS_OPTIONS,
  SKILLS_IMPROVEMENT_OPTIONS,
  WORK_EXPERIENCE_OPTIONS,
} from "@/lib/constant";
import { Button } from "../ui/button";

export default function OnboardingStep1() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const setItem = useLocalSetItem();
  const removeItem = useLocalRemoveItem();
  const dispatch = useAppDispatch();
  const [gender, setGender] = useState("Male");
  const [loading, setLoading] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<any>([]);

  const selectedOptions = SKILLS_IMPROVEMENT_OPTIONS.filter((option) =>
    selectedSkills.includes(option.value)
  );

  console.log("selectedSkills", selectedOptions);

  const methods = useForm({
    shouldUnregister: false,
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      gender: "Male",
      language: "English",
      jobTitle: "",
      industry: "",
      experience: "",
      skills: [],
      goal: "",
      countryCode: "",
      number: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    trigger,
    getValues,
    watch,
  } = methods;

  const progressWidth = step === 1 ? "50%" : "100%";

  // Load data from localStorage
  useEffect(() => {
    const storedData = localStorage.getItem("onboardingData");
    if (storedData) {
      const parsed = JSON.parse(storedData);
      Object.entries(parsed).forEach(([key, value]) => {
        setValue(key as any, value);
      });
      if (parsed.gender) setGender(parsed.gender);
      if (parsed.skills) setSelectedSkills(parsed.skills);
    }
  }, [setValue]);

  // Save to localStorage on value change
  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem("onboardingData", JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Keep selectedSkills synced with form
  useEffect(() => {
    setValue("skills", selectedSkills);
    trigger("skills");
  }, [selectedSkills, setValue, trigger]);

  useEffect(() => {
    const userDetails: any = localStorage.getItem("userDetails");
    const data = JSON.parse(userDetails);
    setValue("email", data?.email);
  }, []);

  const onSubmit = async (data: any) => {
    const payload = {
      name: data.fullName,
      // image: "string",
      // bio: "string",
      language: data.language,
      role: data.jobTitle,
      industry: data.industry,
      experience: data.experience,
      skills: data.skills,
      goal: data.goal,
      profileComplete: true,
      countryCode: data.countryCode,
      number: data.number,
    };
    setLoading(true);
    const token: any = localStorage.getItem("token-form");
    const userData: any = JSON.parse(
      localStorage.getItem("userDetails") || "{}"
    );
    try {
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}user/edit`, payload, {
        headers: {
          token: `${token.replace(/"/g, "")}`,
        },
      });
      removeItem("token-form");
      localStorage.removeItem("onboardingData");
      Cookies.set("token", token, {
        expires: 360,
        path: "/",
        sameSite: "Lax",
        secure: true,
      });
      setItem("auth-token", token);
      setItem("loggedIn", true);
      dispatch(setLoginModal(true));
      userData.name = data.fullName;
      userData.profileComplete = true;
      setItem("userDetails", userData);
      toast.success("Onboarding completed successfully");
      router.push("/");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <div className="w-full flex flex-col justify-center bg-white relative">
        <div className="flex justify-between items-center mb-4 px-6 md:px-12 pt-6 md:pt-12 pb-2">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="SkillSouq Logo"
              width={30}
              height={30}
            />
            <h1 className="font-semibold text-xl">SkillSouq</h1>
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            Step {step} of 2
            {/* <svg
              width="30"
              height="30"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.0828 11.2435C20.4489 10.8774 20.4489 10.2838 20.0828 9.91765C19.7167 9.55154 19.1231 9.55154 18.757 9.91765L15.0005 13.6742L11.244 9.91765C10.8779 9.55154 10.2843 9.55154 9.91815 9.91765C9.55204 10.2838 9.55204 10.8774 9.91815 11.2435L13.6747 15L9.91814 18.7565C9.55203 19.1226 9.55203 19.7162 9.91814 20.0823C10.2843 20.4484 10.8779 20.4484 11.244 20.0823L15.0005 16.3258L18.757 20.0823C19.1231 20.4484 19.7167 20.4484 20.0828 20.0823C20.4489 19.7162 20.4489 19.1226 20.0828 18.7565L16.3263 15L20.0828 11.2435Z"
                fill="#696E6A"
              />
            </svg> */}
          </div>
        </div>

        <div className="w-full h-1 bg-gray-200 relative mb-8">
          <div
            className="h-full bg-[#5AC485] transition-all duration-500"
            style={{ width: progressWidth }}
          />
        </div>

        <FormProvider {...methods}>
          <form
            className="w-full md:w-2/3 lg:w-1/2 mx-auto px-6 md:px-0"
            onSubmit={handleSubmit((data) => {
              if (step === 2) {
                onSubmit(data);
              } else {
                setStep(2);
              }
            })}
          >
            {/* Step 1 */}
            {step === 1 && (
              <>
                <h2 className="text-3xl mb-2 mt-2 lg:mt-8 font-medium text-secondary text-center">
                  Hey, Like To Know Little Bit About You
                </h2>
                <p className="text-blacks text-md max-w-xl text-center mx-auto mb-10">
                  Giving these information would help us provide a more
                  customised experience for you.
                </p>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Full Name
                  </label>
                  <input
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                    placeholder="Full Name"
                    className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Email Address
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Email is invalid",
                      },
                    })}
                    placeholder="Email Address"
                    className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                    readOnly
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Phone Number
                  </label>
                  <Controller
                    name="number"
                    control={control}
                    rules={{ required: "Phone number is required" }}
                    render={({ field }) => (
                      <PhoneInput
                        country={getValues("countryCode") || "us"}
                        value={field.value}
                        enableSearch
                        countryCodeEditable={false}
                        searchPlaceholder="Search"
                        onChange={(phone: any, country: any) => {
                          field.onChange(phone);
                          setValue("countryCode", country.dialCode);
                        }}
                        inputStyle={{
                          width: "100%",
                          height: "3.5rem",
                          borderRadius: "0.375rem",
                          borderColor: "#D1D5DB",
                        }}
                      />
                    )}
                  />
                  {errors.number && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.number.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Gender
                  </label>
                  <div className="flex gap-4">
                    {["Male", "Female"].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setGender(g);
                          setValue("gender", g);
                        }}
                        className={`w-1/2 border rounded px-4 py-4 ${
                          gender === g
                            ? "border-primary text-primary font-semibold"
                            : "border-gray-300 text-[#696E6A]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Preferred Language
                  </label>
                  <div className="relative">
                    <select
                      {...register("language")}
                      className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>English</option>
                      <option>Arabic</option>
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                      size={24}
                    />
                  </div>
                </div>

                <div className="flex justify-center mt-6 gap-4 mb-8">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-primary text-white rounded font-bold"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <>
                <h2 className="text-3xl mb-2 mt-8 font-medium text-secondary text-center">
                  Thanks, Now We Need To Know Your Profession
                </h2>
                <p className="text-blacks text-md max-w-xl text-center mx-auto mb-10">
                  Giving these information would help us provide a more
                  customised experience for you.
                </p>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Current Job Title / Role
                  </label>
                  <input
                    {...register("jobTitle", {
                      required: "Job title is required",
                    })}
                    placeholder="Current Job Title / Role"
                    className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errors.jobTitle && (
                    <p className="text-red-500 text-xs">
                      {errors.jobTitle.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Industry / Sector
                  </label>
                  <div className="relative">
                    <select
                      {...register("industry", {
                        required: "Industry is required",
                      })}
                      className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] mb-1 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select Industry</option>
                      {INDUSTRY_OPTIONS.map((option: any) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                      size={24}
                    />
                  </div>
                  {errors.industry && (
                    <p className="text-red-500 text-xs">
                      {errors.industry.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Years Of Work Experience
                  </label>
                  <div className="relative">
                    <select
                      {...register("experience", {
                        required: "Experience is required",
                      })}
                      className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] mb-1 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select Experience</option>
                      {WORK_EXPERIENCE_OPTIONS.map((option: any) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                      size={24}
                    />
                  </div>
                  {errors.experience && (
                    <p className="text-red-500 text-xs">
                      {errors.experience.message}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Skills Area You Want To Improve
                  </label>
                  <div className="relative">
                    <select
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value && !selectedSkills.includes(value)) {
                          setSelectedSkills((prev: any) => [...prev, value]);
                        }
                        e.target.selectedIndex = 0;
                      }}
                      className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] mb-1 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select Skills</option>
                      {SKILLS_IMPROVEMENT_OPTIONS.map((option: any) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                      size={24}
                    />
                  </div>

                  {/* Register hidden input for validation */}
                  <input
                    type="hidden"
                    {...register("skills", {
                      validate: (value) =>
                        value.length > 0 || "Please select at least one skill",
                    })}
                  />

                  {errors.skills && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.skills.message}
                    </p>
                  )}

                  {selectedSkills.length > 0 && (
                    <div className="flex flex-wrap mt-3 gap-2">
                      {selectedOptions.map((skill: any, index: any) => (
                        <div
                          key={index}
                          className="flex items-center bg-primary text-white px-3 py-1 rounded-full text-sm"
                        >
                          <span>{skill.label}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSkills((prev: any) =>
                                prev.filter((item: any) => item !== skill.value)
                              )
                            }
                            className="ml-2 text-white hover:text-red-600"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Professional Goal In The Next 6 Months
                  </label>
                  <div className="relative">
                    <select
                      {...register("goal", { required: "Goal is required" })}
                      className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] mb-1 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select Goal</option>
                      {PROFESSIONAL_GOALS_OPTIONS.map((option: any) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                      size={24}
                    />
                  </div>
                  {errors.goal && (
                    <p className="text-red-500 text-xs">
                      {errors.goal.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-center mt-6 gap-4 mb-8">
                  <Button
                    type="button"
                    className="px-8 py-3 border-[1px] border-primary rounded text-primary bg-white font-bold hover:bg-primary hover:text-white"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="px-8 py-3 bg-primary text-white rounded font-bold"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Finish"}
                  </Button>
                </div>
              </>
            )}
          </form>
        </FormProvider>

        {/* Decorative images */}
        {step === 1 && (
          <>
            <Image
              src={SmileEmoji}
              alt="Smile"
              width={80}
              height={80}
              className="absolute top-50 right-20 hidden md:block"
            />
            <Image
              src={Helix}
              alt="Helix"
              width={80}
              height={80}
              className="absolute bottom-10 left-20 hidden md:block"
            />
          </>
        )}
        {step === 2 && (
          <>
            <Image
              src={Lines}
              alt="Lines"
              width={80}
              height={80}
              className="absolute bottom-52 right-20 hidden md:block"
            />
            <Image
              src={Star}
              alt="Star"
              width={40}
              height={40}
              className="absolute top-50 left-32 hidden md:block"
            />
          </>
        )}
      </div>
    </div>
  );
}
