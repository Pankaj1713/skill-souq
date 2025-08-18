"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";

import filledCircleIcon06 from "../../public/filled-circle-icon-06.svg";
import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import filledCircleIcon09 from "../../public/filled-circle-icon-09.svg";
import filledCircleIcon10 from "../../public/filled-circle-icon-10.svg";
import imgIcon from "../../public/img-icon.svg";
import videoBtn from "../../public/video-btn-2.svg";
import { addFileToS3Bucket } from "@/lib/Aws";

const STORAGE_KEY = "instructor-step-three";
const VALID_FILE_TYPES = ["image/png", "image/jpeg", "image/jpg"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const StepFive = ({ setStep }: any) => {
  const [imageLoading, setImageLoading] = useState(false);
  const [formData, setFormData] = useState({
    courseImage: null,
    promoVideo: null,
    courseTitle: "",
    courseDescription: "",
    language: "English (U.S.)",
    level: "",
    category: "",
    subCategory: "",
    currency: "USD",
    price: "",
    welcomeMessage: "",
    congratulationsMessage: "",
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
      stepFiveData: formData, // store only this step’s data here
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [formData]);

  // Handlers
  const handleChange = (field: any) => (e: any) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleFileUpload = (field: any) => (e: any) => {
    const file = e.target.files[0] || null;
    setFormData((prev) => ({ ...prev, [field]: file }));
  };

  const handleSaveAndGo = (direction: "back" | "next") => {
    setStep((prev: number) => (direction === "back" ? prev - 1 : prev + 1));
  };

  const handleFileUploadd = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    for (const file of Array.from(selectedFiles)) {
      if (!VALID_FILE_TYPES.includes(file.type)) {
        toast.error("Invalid file type", {
          description: "Only PNG, JPG, and JPEG are allowed.",
        });
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast.error("File too large", {
          description: "File size must not exceed 10MB.",
        });
        continue;
      }
    }

    try {
      setImageLoading(true);
      const response :any = await addFileToS3Bucket(selectedFiles[0], "skillsouq");

      setFormData((prev) => ({ ...prev, courseImage: response.imageUrl }));
    } catch (err) {
      toast.error("Upload failed", { description: "Could not upload file." });
      console.error(err);
    } finally {
      setImageLoading(false);
    }

    e.target.value = "";
  };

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
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center">
                    <Image src={imgIcon} alt="Img Icon" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      Upload your course image here. It must meet our course
                      image quality standards to be accepted. Important
                      guidelines: 750x422 pixels; .jpg, .jpeg,. gif, or .png. no
                      text on the image.
                    </p>
                    <span className="outline-secondary-button bg-white">
                      Upload
                    </span>
                  </div>
                  <input
                    type="file"
                    onChange={handleFileUpload("courseImage")}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="mt-6">
                <label className="text-sm font-bold text-[#111111] mb-2 block ">
                  Promotional Video
                </label>
                <label className="flex gap-5 items-start sm:items-center flex-col sm:flex-row">
                  <div className="bg-[#F7F6F4] rounded-[10px] w-full sm:w-[320px] h-[200px] flex justify-center items-center">
                    <Image src={videoBtn} alt="Video Icon" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#696E6A] leading-[1.4] mb-4">
                      Your promo video is a quick and compelling way for
                      students to preview what they’ll learn in your course.
                      Students considering your course are more likely to enroll
                      if your promo video is well-made
                    </p>
                    <span className="outline-secondary-button bg-white">
                      Upload
                    </span>
                  </div>
                  <input
                    type="file"
                    onChange={handleFileUpload("promoVideo")}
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
                    <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm text-[#111111]">
                    Course Description
                  </label>
                  <div className="relative">
                    <textarea
                      value={formData.courseDescription}
                      onChange={handleChange("courseDescription")}
                      placeholder="Insert your course description"
                      className="w-full h-[110px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                    ></textarea>

                    <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span>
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
                        <option>English (U.S.)</option>
                        <option>French</option>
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
                        <option>Select Level</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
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
                        <option>IT and Software</option>
                        <option>French</option>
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
                        <option>Select Subcategory</option>
                        <option>Web Development</option>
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
                  <option>USD</option>
                  <option>INR</option>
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
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F4F4F4] text-sm font-medium">
                        <th className="text-sm text-[#696E6A] font-medium text-left pl-5 py-3">
                          Sr. no.
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Coupon Code
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Created On
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Discount
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Status
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-center">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="pl-5 text-[#111111] text-base">-</td>
                        <td className="py-3 text-[#111111] text-base">-</td>
                        <td className="py-3 text-[#111111] text-base">-</td>
                        <td className="py-3 text-[#111111] text-base">-</td>
                        <td className="py-3 text-[#111111] text-base">-</td>
                        <td className="text-center">
                          <span className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer transition-colors duration-300 hover:bg-[#275535]">
                            <span>
                              <span className="w-[3px] h-[3px] rounded-full bg-[#ffffff] block"></span>
                              <span className="w-[3px] h-[3px] rounded-full bg-[#ffffff] block my-[1px]"></span>
                              <span className="w-[3px] h-[3px] rounded-full bg-[#ffffff] block"></span>
                            </span>
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="text-center mt-5">
                  <button type="submit" className="outline-secondary-button">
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

                    <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span>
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

                    <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                      100
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <div>
              <div className="flex justify-center mt-8 gap-3 mb-8">
                <button
                  type="submit"
                  className="outline-secondary-button"
                  onClick={handleBack}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="primary-button"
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
    </>
  );
};

export default StepFive;
