"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, FormProvider, Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { ChevronDown, X } from "lucide-react";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";

import { useLocalGetItem, useLocalSetItem } from "@/lib/localStorage";
import { getProfile, updateProfile } from "@/api/auth/ApiService";
import { addFileToS3Bucket } from "@/lib/Aws";
import { useAppDispatch } from "@/store/store";
import {
  setEditProfileUpdate,
  setProfileUpdate,
} from "@/store/slice/authSlice";
import BackButtton from "@/components/auth/BackButtton";
import TimeDisplay from "@/components/common/TimeDisplay";

const VALID_FILE_TYPES = ["image/png", "image/jpeg", "image/jpg"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const page = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [gender, setGender] = useState("male");
  const [profileData, setProfileData] = useState<any>(null);
  const getItem = useLocalGetItem();
  const setItem = useLocalSetItem();

  const methods = useForm({
    shouldUnregister: false,
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      gender: "male",
      language: "en",
      number: "",
      countryCode: "",
      role: "",
      industry: "",
      experience: "",
      skills: [],
      goal: "",
      bio: "",
      image: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    reset,
  } = methods;

  useEffect(() => {
    const loggedIn: any = getItem("loggedIn") || false;
    if (loggedIn) {
      const userDetails = (getItem("userDetails") as {
        name: string;
        email: string;
        image: string;
      }) || { name: "", email: "", image: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
    }
  }, []);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";


  const profileHandler = async () => {
    try {
      const response = await getProfile();
      const data = response.data.data;
      
      // Store the full profile data
      setProfileData(data);

      const fullPhone =
        data.countryCode && data.number
          ? `${data.countryCode}${data.number}`
          : "";

      reset({
        fullName: data.name || "",
        email: data.email || "",
        gender: data.gender || "male",
        language: data.language || "English",
        number: fullPhone || "",
        countryCode: data.countryCode || "+1",
        role: data.jobTitle || "",
        industry: data.industry || "",
        experience: data.experience || "",
        goal: data.goal || "",
        skills: data.skills || "",
        bio: data.bio || "",
      });
      setGender(data.gender || "Male");
      setImage(data.image || "");

      setImage(data.image || "");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    profileHandler();
  }, []);

  const onSubmit = async (data: any) => {
    const payload: any = {
      name: data.fullName,
      language: data.language,
      role: data.jobTitle,
      industry: data.industry,
      experience: data.experience,
      skills: data.skills,
      goal: data.goal,
      profileComplete: true,
      countryCode: `${data.countryCode}`,
      number: data.number.replace(`${data.countryCode}`, ""),
      gender: data.gender,
      bio: data.bio,
    };
    if (image) {
      payload["image"] = image;
    }
    try {
      setLoading(true);
      const response = await updateProfile(payload);
      setItem("userDetails", {
        id: response.data.data._id,
        name: response.data.data.name,
        email: response.data.data.email,
        image: response.data.data.image,
      });
      dispatch(setProfileUpdate(true));
      dispatch(setEditProfileUpdate(true));
      toast.success(t("UPDATE.EDIT_PROFILE_PAGE.PROFILE_UPDATED_SUCCESSFULLY"));
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error(t("UPDATE.EDIT_PROFILE_PAGE.FAILED_TO_UPDATE"));
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0]; // single file
    if (!file) return;

    // ✅ validate type
    if (!VALID_FILE_TYPES.includes(file.type)) {
      toast.error(t("UPDATE.EDIT_PROFILE_PAGE.INVALID_FILE_TYPE"), {
        description: t("UPDATE.EDIT_PROFILE_PAGE.ONLY_PNG_JPG_JPEG_ALLOWED"),
      });
      e.target.value = ""; // reset input
      return;
    }

    // ✅ validate size
    if (file.size > MAX_FILE_SIZE) {
      toast.error(t("UPDATE.EDIT_PROFILE_PAGE.FILE_TOO_LARGE"), {
        description: t("UPDATE.EDIT_PROFILE_PAGE.FILE_MUST_NOT"),
      });
      e.target.value = ""; // reset input
      return;
    }

    try {
      setImageLoading(true);
      const response: any = await addFileToS3Bucket(file, "skillsouq");
      setImage(response.imageUrl);
    } catch (err) {
      toast.error(t("UPDATE.EDIT_PROFILE_PAGE.UPLOAD_FAILED"), { description: t("UPDATE.EDIT_PROFILE_PAGE.COULD_NOT_UPLOAD_FILE") });
      console.error(err);
    } finally {
      setImageLoading(false);
    }

    e.target.value = "";
  };

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t("UPDATE.EDIT_PROFILE_PAGE.EDIT_PROFILE")}
      </h2>
      <BackButtton title="Edit Profile" />

      <div className="flex flex-col sm:flex-row gap-6">
        <div>
          <div className="text-center p-0 sm:p-4">
            <div className="mb-4 flex justify-center items-center">
              {image ? (
                <img
                  src={image}
                  alt="User Profile"
                  className="w-32 h-32 rounded-full object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-semibold">
                  {getInitial(fullName)}
                </div>
              )}
            </div>
            <label className="mt-6 cursor-pointer">
              <div className="w-full sm:w-48 border border-[#0F431F] p-[10px] text-[#0F431F] text-sm font-bold rounded-[5px] block hover:border-black hover:text-black transition-colors duration-300">
                {imageLoading ? t("UPDATE.EDIT_PROFILE_PAGE.ULOADING") : t("UPDATE.EDIT_PROFILE_PAGE.UPDATE_PROFILE_PICTURE")}
              </div>
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
        <div className="flex-1">
          <FormProvider {...methods}>
            <form
              className="space-y-4"
              onSubmit={handleSubmit((data) => {
                onSubmit(data);
              })}
            >
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.FULL_NAME")}
                </label>
                <input
                  {...register("fullName", {
                    required: t("UPDATE.EDIT_PROFILE_PAGE.FULL_NAME_REQUIRED"),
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
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.EMAIL")}
                </label>
                <input
                  {...register("email", {
                    required: t("UPDATE.EDIT_PROFILE_PAGE.EMAIL_VALIDATION"),
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: t("UPDATE.EDIT_PROFILE_PAGE.EMAIL_INVALID_VAIDATION"),
                    },
                  })}
                  placeholder={t("UPDATE.EDIT_PROFILE_PAGE.EMAIL_PLACEHOLDER")}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  readOnly
                />
                {errors.email && (
                  <p className="text-red-500 text-xs">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.PHONE_NUMBER")}
                </label>
                
                <Controller 
                  name="number"
                  control={control}
                  render={({ field }) => (
                    <PhoneInput
                      key={field.value}
                      country={field.value ? undefined : "us"}
                      value={field.value || ""}
                      onChange={(phone: string, country: any) => {
                        field.onChange(phone);
                        setValue("countryCode", country.dialCode);
                      }}
                      enableSearch
                      countryCodeEditable={false}
                      inputStyle={{
                        width: "100%",
                        height: "3.5rem",
                        borderRadius: "0.375rem"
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
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.GENDER")}
                </label>
                <div className="flex gap-4">
                  {[
                    { value: "male", label: "Male" },
                    { value: "female", label: "Female" },
                  ].map((g) => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => {
                        setGender(g.value);
                        setValue("gender", g.value);
                      }}
                      className={`w-1/2 border rounded px-4 py-4 ${
                        gender === g.value
                          ? "border-primary text-primary font-semibold"
                          : "border-gray-300 text-[#696E6A]"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.PREFERRED_LANGUAGE")}
                </label>

                <div className="relative">
                  <select
                    {...register("language")}
                    className="w-full border border-gray-300 rounded px-4 py-4 text-[#696E6A] appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="en">{t("UPDATE.EDIT_PROFILE_PAGE.ENGLISH")}</option>
                    <option value="ar">{t("UPDATE.EDIT_PROFILE_PAGE.ARABIC")}</option>
                  </select>
                  <ChevronDown
                    className="absolute end-3 top-1/2 transform -translate-y-1/2 text-[#696E6A]"
                    size={24}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#111111] mb-1">
                  {t("UPDATE.EDIT_PROFILE_PAGE.ABOUT")}
                  <textarea
                    {...register("bio", {
                      required: t("UPDATE.EDIT_PROFILE_PAGE.ABOUT_IS_REQUIRED"),
                    })}
                    placeholder={t("UPDATE.EDIT_PROFILE_PAGE.ABOUT_PLACEHOLDER")}
                    className="w-full h-[110px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                  ></textarea>
                  {errors.bio && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.bio.message}
                    </p>
                  )}
                </label>
              </div>

              <div className="pt-6">
                <button type="submit" className="primary-button w-full">
                  {loading ? t("UPDATE.EDIT_PROFILE_PAGE.SUBMITTING") : t("UPDATE.EDIT_PROFILE_PAGE.SAVE_CHANGES")}
                </button>
              </div>
            </form>
          </FormProvider>
          <Link
            href="/update-password"
            className="bg-[#ECF0ED] p-4 rounded-[5px] border border-[#0F431F] mt-8 block"
          >
            <div className="flex justify-between items-center mb-1 cursor-pointer">
              <h5 className="text-[18px] text-[#111111] font-medium">
                {t("UPDATE.EDIT_PROFILE_PAGE.UPDATE_PASSWORD")}
              </h5>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="16px"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
            {profileData && (profileData.passTimestamp || profileData.updatedAt || profileData.lastSeen || profileData.createdAt) ? (
              <TimeDisplay
                timestamp={profileData.passTimestamp || profileData.updatedAt || profileData.lastSeen || profileData.createdAt}
                context="profile"
                className="text-sm text-[#696E6A]"
                updateInterval={60000} // Update every minute
              />
            ) : (
              <p className="text-sm text-[#696E6A]">{t("UPDATE.EDIT_PROFILE_PAGE.LEARN_UPDATED_RECENTLY")}</p>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
