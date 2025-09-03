"use client";

import React, { use, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import moment from "moment";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";
import dynamic from "next/dynamic";

import filledCircleIcon06 from "../../public/filled-circle-icon-06.svg";
import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import filledCircleIcon09 from "../../public/filled-circle-icon-09.svg";
import filledCircleIcon10 from "../../public/filled-circle-icon-10.svg";
import imgIcon from "../../public/img-icon.svg";
import videoBtn from "../../public/video-btn-2.svg";
import { addFileToS3Bucket } from "@/lib/Aws";
import AddNewCouponInstructor from "../modal/addNewCouponInstructor";
import {
  createVideo,
  deleteCoupon,
  getCoupon,
  uploadWithProgress,
} from "@/api/instructor/ApiService";

const STORAGE_KEY = "instructor-step-five";
const VALID_FILE_TYPES = ["image/png", "image/jpeg", "image/jpg"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const StepFive = ({ setStep }: any) => {
  const [formReady, setFormReady] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [Coupon, setCoupon] = useState(false);
  const [videoProgress, setVideoProgress] = useState(false);
  const [couponList, setCouponList] = useState([]);
  const [couponId, setCouponId] = useState("");
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    courseImage: null,
    promoVideo: null,
    promoVideoThumbnail: null,
    courseTitle: "",
    courseDescription: "",
    language: "",
    level: "",
    category: "",
    subCategory: "",
    currency: "",
    price: "",
    welcomeMessage: "",
    congratulationsMessage: "",
    coupons: [],
    weeklyStudy: "",
    courseDuration: "",
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.stepFiveData) {
        setFormData((prev) => ({
          ...prev,
          ...parsed.stepFiveData, // merge saved fields
        }));
      }
    }
  }, []);

  // Save to localStorage on every change
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    const updated = {
      ...parsed,
      stepFiveData: formData,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [formData]);

  // Handlers
  const handleChange = (field: any) => (e: any) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSaveAndGo = (direction: "back" | "next") => {
    if (direction === "next") {
      const {
        courseImage,
        promoVideo,
        promoVideoThumbnail,
        courseTitle,
        courseDescription,
        language,
        level,
        category,
        subCategory,
        currency,
        price,
        welcomeMessage,
        congratulationsMessage,
        weeklyStudy,
        courseDuration,
      } = formData;

      const cleanRequirement = courseDescription
        .replace(/<(.|\n)*?>/g, "")
        .trim();

      if (
        !courseImage ||
        !promoVideo ||
        !promoVideoThumbnail ||
        !courseTitle.trim() ||
        !cleanRequirement ||
        !language.trim() ||
        !level.trim() ||
        !category.trim() ||
        !subCategory.trim() ||
        !currency.trim() ||
        !price.trim() ||
        !welcomeMessage.trim() ||
        !congratulationsMessage.trim() ||
        !weeklyStudy ||
        !courseDuration
      ) {
        toast.error("Please fill all required fields before proceeding.");
        return; // Stop navigation
      }
    }

    // If validation passes or direction === "back"
    setStep((prev: number) => (direction === "back" ? prev - 1 : prev + 1));
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0]; // single file
    if (!file) return;

    // ✅ validate type
    if (!VALID_FILE_TYPES.includes(file.type)) {
      toast.error("Invalid file type", {
        description: "Only PNG, JPG, and JPEG are allowed.",
      });
      e.target.value = ""; // reset input
      return;
    }

    // ✅ validate size
    if (file.size > MAX_FILE_SIZE) {
      toast.error("File too large", {
        description: "File size must not exceed 10MB.",
      });
      e.target.value = ""; // reset input
      return;
    }

    try {
      setImageLoading(true);
      const response: any = await addFileToS3Bucket(file, "skillsouq");
      setFormData((prev) => ({ ...prev, courseImage: response.imageUrl }));
    } catch (err) {
      toast.error("Upload failed", { description: "Could not upload file." });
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
      setFormData((prev: any) => ({
        ...prev,
        promoVideo: hlsUrl,
        promoVideoThumbnail: readyThumbnail,
      }));

      setVideoProgress(false);
    } catch (error) {
      console.error("Upload failed:", error);
      setVideoProgress(false);
    } finally {
      e.target.value = ""; // reset input
      setVideoProgress(false);
    }
  };

  const CouponHandler = async () => {
    try {
      const response = await getCoupon();
      setCouponList(response.data.data);
      setFormData((prev) => ({
        ...prev,
        coupons: response.data.data,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const onDelete = async (id: string) => {
    try {
      const response = await deleteCoupon(id);
      CouponHandler();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    CouponHandler();
  }, [formData.promoVideo]);

  useEffect(() => {
    setFormReady(true);
  }, []);

  const handleBack = () => handleSaveAndGo("back");
  const handleNext = () => handleSaveAndGo("next");

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
          {/* left side bar start */}
          <div>
            <div className="hidden md:block">
              <h4 className="text-sm text-[#696E6A] font-semibold">
                Publish Course
              </h4>
              <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
                <button
                  className="text-sm text-[#0F431F] font-bold block text-left"
                  onClick={() =>
                    document
                      .getElementById("course-landing-page")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Course Landing Page
                </button>
                <button
                  className="text-sm text-[#696E6A] block text-left"
                  onClick={() =>
                    document
                      .getElementById("pricing")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Pricing
                </button>
                <button
                  className="text-sm text-[#696E6A] block text-left"
                  onClick={() =>
                    document
                      .getElementById("course-messages")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Course Messages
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
                    Course Landing Page
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  Your course landing page is crucial to your success on Udemy.
                  If it’s done right, it can also help you gain visibility in
                  search engines like Google. As you complete this section,
                  think about creating a compelling Course Landing Page that
                  demonstrates why someone would want to enroll in your course.
                  Learn more about creating your course landing page and course
                  title standards.
                </p>
              </div>
              <div className="mt-6">
                <label className="text-sm font-bold text-[#111111] mb-2 block ">
                  Course Image
                </label>
                <label className="flex gap-5 items-start sm:items-center flex-col sm:flex-row">
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center relative overflow-hidden">
                    {formData.courseImage ? (
                      <>
                        <img
                          key={formData.courseImage}
                          src={formData.courseImage}
                          alt="Img Icon"
                          className="w-full h-full object-cover rounded-[10px]"
                        />
                      </>
                    ) : (
                      <Image src={imgIcon} alt="Img Icon" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      Upload your course image here. It must meet our course
                      image quality standards to be accepted. Important
                      guidelines: 750x422 pixels; .jpg, .jpeg,. gif, or .png. no
                      text on the image.
                    </p>
                    <span className="outline-secondary-button w-full md:w-auto bg-white cursor-pointer">
                      {imageLoading ? "Uploading..." : "Upload"}
                    </span>
                    {formData.courseImage && (
                      <span
                        className="text-red-500 bg-white ml-4 cursor-pointer"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            courseImage: null,
                          }))
                        }
                      >
                        Remove
                      </span>
                    )}
                  </div>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="mt-6">
                <label className="text-sm font-bold text-[#111111] mb-2 block ">
                  Promotional Video
                </label>
                <label className="flex gap-5 items-start sm:items-center flex-col sm:flex-row">
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center relative overflow-hidden">
                    {formData?.promoVideoThumbnail && formData?.promoVideo ? (
                      <>
                        <img
                          key={formData?.promoVideoThumbnail}
                          src={formData?.promoVideoThumbnail}
                          alt="Img Icon"
                          className="w-full h-full object-cover rounded-[10px]"
                        />
                        {/* Overlay Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Image
                            src={videoBtn}
                            alt="Play Icon"
                            className="w-12 h-12 opacity-80"
                          />
                        </div>
                      </>
                    ) : (
                      <Image src={videoBtn} alt="Img Icon" />
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      Your promo video is a quick and compelling way for
                      students to preview what they’ll learn in your course.
                      Students considering your course are more likely to enroll
                      if your promo video is well-made
                    </p>
                    <span className="outline-secondary-button bg-white w-full md:w-auto">
                      {!videoProgress ? "Upload" : "Uploading..."}
                    </span>
                    {formData.promoVideoThumbnail && (
                      <span
                        className="text-red-500 bg-white ml-4 cursor-pointer"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            promoVideoThumbnail: null,
                            promoVideo: null,
                          }))
                        }
                      >
                        Remove
                      </span>
                    )}
                  </div>
                  <input
                    type="file"
                    onChange={handleFileUploadVideo}
                    className="hidden"
                  />
                </label>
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
                    Course Details
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  You must enter at least 2 learning objectives or outcomes that
                  learners can expect to achieve after completing your course
                </p>
              </div>

              <div className="mt-3">
                <div>
                  <label className="text-sm text-[#111111]">Course Title</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Course Title"
                      value={formData.courseTitle}
                      onChange={handleChange("courseTitle")}
                      className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                    />
                    {/* <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span> */}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm text-[#111111]">
                    Course Description
                  </label>
                  <div className="relative">
                    {formReady && (
                      <ReactQuill
                        theme="snow"
                        value={formData.courseDescription}
                        onChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            courseDescription: value,
                          }))
                        }
                        style={{ height: "160px", marginBottom: "60px" }}
                      />
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <h6 className="text-[#111111] text-sm font-bold mb-2">
                    Basic Information
                  </h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                        value={formData.language}
                        onChange={handleChange("language")}
                      >
                        <option value="">Select Language</option>
                        <option value="English (U.S.)">English (U.S.)</option>
                        <option value="french">French</option>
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
                    </div>
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                        value={formData.level}
                        onChange={handleChange("level")}
                      >
                        <option value="">Select Level</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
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
                    </div>
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                        value={formData.category}
                        onChange={handleChange("category")}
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
                    </div>
                    <div className="relative">
                      <select
                        className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                        value={formData.subCategory}
                        onChange={handleChange("subCategory")}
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
                    </div>

                    <div className="relative">
                      <input
                        type="number"
                        placeholder="Weekly Study"
                        value={formData.weeklyStudy}
                        onChange={handleChange("weeklyStudy")}
                        className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                      />

                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                        Hour
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="number"
                        placeholder="Course Duration"
                        value={formData.courseDuration}
                        onChange={handleChange("courseDuration")}
                        className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                      />

                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                        Week
                      </div>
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
                  Set Price For Your Course
                </h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                Please select the currency and the price tier for your course.
                If you’d like to offer your course for free, it must have a
                total video length of less than 2 hours.
              </p>
            </div>
            <div className="flex justify-between items-center border border-[#0F431F] bg-[#ECF0ED] rounded-[5px] px-5 py-4 mt-4">
              <h6 className="text-lg text-[#111111] font-medium mb-0">
                Suggested Price
              </h6>
              <p className="text-sm text-[#696E6A] mb-0">Rs. 200- Rs. 500</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              <div className="relative">
                <select
                  className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                  value={formData.currency}
                  onChange={handleChange("currency")}
                >
                  <option value="">Select Currency</option>
                  <option value="USD">USD</option>
                  <option value="INR">INR</option>
                  <option value="SAR">SAR</option>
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
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Write a fair price"
                  value={formData.price}
                  onChange={handleChange("price")}
                  className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                />
              </div>
            </div>
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon09} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  Promotions & Coupons
                </h3>
              </div>
              <div>
                <div className="border border-[#D6DCD8] rounded-[21px] overflow-hidden">
                  {/* Scroll wrapper */}
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-max">
                      <thead>
                        <tr className="bg-[#F4F4F4] text-sm font-medium">
                          <th className="text-sm text-[#696E6A] font-medium text-left pl-5 py-3">
                            Sr. no.
                          </th>
                          <th className="text-sm text-[#696E6A] font-medium text-left">
                            Coupon Code
                          </th>
                          <th className="text-sm text-[#696E6A] font-medium text-left">
                            Description
                          </th>
                          <th className="text-sm text-[#696E6A] font-medium text-left">
                            Type
                          </th>
                          <th className="text-sm text-[#696E6A] font-medium text-left">
                            Value
                          </th>
                          <th className="text-sm text-[#696E6A] font-medium text-left">
                            Expiry
                          </th>
                          {/* <th className="text-sm text-[#696E6A] font-medium text-center">
                            Action
                          </th> */}
                        </tr>
                      </thead>

                      {couponList.length === 0 && (
                        <tbody>
                          <tr>
                            <td className="pl-5 text-[#111111] text-base">-</td>
                            <td className="py-3 text-[#111111] text-base">-</td>
                            <td className="py-3 text-[#111111] text-base">-</td>
                            <td className="py-3 text-[#111111] text-base">-</td>
                            <td className="py-3 text-[#111111] text-base">-</td>
                            <td className="py-3 text-[#111111] text-base">-</td>
                            {/* <td className="text-center">-</td> */}
                          </tr>
                        </tbody>
                      )}

                      <tbody>
                        {couponList.length > 0 &&
                          couponList.map((coupon: any, index) => (
                            <tr key={coupon._id}>
                              <td className="py-3 text-[#111111] text-center">
                                {index + 1}
                              </td>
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
                              {/* <td className="text-center relative">
                                <span
                                  onClick={() => {
                                    setOpen(!open);
                                    setCouponId(coupon._id);
                                  }}
                                  className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer transition-colors duration-300 hover:bg-[#275535]"
                                >
                                  <span>
                                    <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                    <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                                    <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                  </span>
                                </span>

                                {open && couponId === coupon._id && (
                                  <div className="absolute right-20 mt-[-28px] w-20 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                    <button
                                      onClick={() => {
                                        // setOpen(false);
                                        onDelete(coupon._id);
                                      }}
                                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                )}
                              </td> */}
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
                    onClick={() => setCoupon(true)}
                  >
                    Add New Coupon
                  </button>
                </div>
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
                    Course Messages
                  </h3>
                </div>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  Write messages to your students (optional) that will be sent
                  automatically when they join or complete your course to
                  encourage students to engage with course content. If you do
                  not wish to send a welcome or congratulations message, leave
                  the text box blank.
                </p>

                <div className="mt-4">
                  <label className="text-sm text-[#111111]">
                    Welcome Message
                  </label>
                  <div className="relative">
                    <textarea
                      value={formData.welcomeMessage}
                      onChange={handleChange("welcomeMessage")}
                      placeholder="Insert your catchy welcome message"
                      className="w-full h-[110px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                    ></textarea>

                    {/* <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span> */}
                  </div>
                </div>
                <div className="mt-3">
                  <label className="text-sm text-[#111111]">
                    Congratulations Message
                  </label>
                  <div className="relative">
                    <textarea
                      value={formData.congratulationsMessage}
                      onChange={handleChange("congratulationsMessage")}
                      placeholder="Insert your catchy congratulations message"
                      className="w-full h-[110px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                    ></textarea>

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
                  Back
                </button>
                <button
                  type="submit"
                  className="primary-button flex-1 md:flex-none"
                  onClick={handleNext}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
          {/* right section end */}
        </div>
      </div>
      {Coupon && (
        <AddNewCouponInstructor
          isOpen={Coupon}
          onClose={() => setCoupon(false)}
          CouponHandler={CouponHandler}
        />
      )}
    </>
  );
};

export default StepFive;
