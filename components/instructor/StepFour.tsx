"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";

import videoImg from "../../public/video-img-2.png";
import videoBtn from "../../public/video-btn.svg";
import filledCircleIcon04 from "../../public/filled-circle-icon-04.svg";
import filledCircleIcon05 from "../../public/filled-circle-icon-05.svg";
import plusIcon from "../../public/plus-icon.svg";
import videoBtn2 from "../../public/video-btn-2.svg";
import { createVideo, uploadWithProgress } from "@/api/instructor/ApiService";

const STORAGE_KEY = "instructor-step-four";

interface Part {
  title: string;
  description: string;
  video: File | null | string; // can be string when restoring from localStorage
  progreeField: number;
}

const StepFour = ({ setStep }: any) => {
  const [parts, setParts] = useState<Part[]>([
    { title: "", description: "", video: "", progreeField: 0 },
  ]);

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.stepFourData?.parts) {
        setParts(parsed.stepFourData.parts);
      }
    }
  }, []);

  // Save to localStorage whenever parts changes
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};

    const updatedData = {
      ...parsed,
      stepFourData: {
        parts: parts.map((p) => ({
          title: p.title,
          description: p.description,
          video: p.video instanceof File ? p.video.name : p.video,
          progreeField: p.progreeField,
        })),
      },
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  }, [parts]);

  const handleNext = () => {
    if (!isFormValidNext() && parts.length > 0) {
      toast.error("Please fill all the fields");
      return;
    }
    const nextStep = 5;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
        step: nextStep,
      })
    );
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    const prevStep = 3;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
        step: prevStep,
      })
    );
    setStep(prevStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addPart = () => {
    if (!isFormValid()) {
      toast.error("Please fill all the fields");
      return;
    } else {
      setParts([
        ...parts,
        { title: "", description: "", video: null, progreeField: 0 },
      ]);
    }
  };

  const handleChange = (
    index: number,
    field: keyof Part,
    value: string | File | null
  ) => {
    const updatedParts = [...parts];
    updatedParts[index][field] = value as never;
    setParts(updatedParts);
  };

  const isFormValid = () => {
    return parts.every(
      (part) =>
        part.title.trim() !== "" &&
        part.description.trim() !== "" &&
        part.progreeField !== 0
    );
  };

  const handleFileUpload = async (index: number, e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    // Reset progress for this part
    setParts((prev) =>
      prev.map((part, i) => (i === index ? { ...part, progreeField: 0 } : part))
    );

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      await uploadWithProgress(file, uploadUrl, (percent) => {
        setParts((prev) =>
          prev.map((part, i) =>
            i === index ? { ...part, progreeField: percent } : part
          )
        );
      });

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;

      setParts((prev) =>
        prev.map((part, i) =>
          i === index ? { ...part, video: hlsUrl, progreeField: 100 } : part
        )
      );
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const isFormValidNext = () => {
    return parts.every(
      (part) =>
        part.title.trim() !== "" &&
        part.description.trim() !== "" &&
        typeof part.video === "string" &&
        part.video.trim() !== "" &&
        part.progreeField === 100 // Ensure video upload completed
    );
  };

  const removePart = (index: number) => {
    setParts(parts.filter((_, i) => i !== index));
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* Left sidebar */}
        <div>
          <div className="hidden md:block">
            <h4 className="text-sm text-[#696E6A] font-semibold">
              Course Planning
            </h4>
            <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
              <button
                className="text-sm text-[#0F431F] font-bold block text-left"
                onClick={() =>
                  document
                    .getElementById("film-and-edit")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Film And Edit
              </button>
              <button
                className="text-sm text-[#696E6A] block text-left"
                onClick={() =>
                  document
                    .getElementById("syllabus")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Syllabus
              </button>
            </div>
          </div>
        </div>

        {/* Right section */}
        <div>
          <section id="film-and-edit">
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon04} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  Syllabus
                </h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                Start putting together your course by creating sections,
                lectures and practice activities (quizzes, coding exercises and
                assignments). Use your course outline to structure your content
                and label your sections and lectures clearly. If you’re
                intending to offer your course for free, the total length of
                video content must be less than 2 hours.
              </p>
            </div>

            <div className="mt-4">
              {parts.map((part, index) => (
                <div
                  key={index}
                  className="relative border rounded-lg p-6 shadow-sm bg-white space-y-4 mt-4"
                >
                  <button
                    onClick={() => removePart(index)}
                    className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 
             bg-white rounded-full shadow w-8 h-8 flex items-center justify-center 
             text-gray-500 hover:text-red-500"
                    title="Remove Part"
                  >
                    ✖
                  </button>
                  <label className="text-lg text-[#111111] font-bold">
                    Part {index + 1}
                  </label>

                  <input
                    type="text"
                    placeholder="Title"
                    className="w-full border rounded-md p-2"
                    value={part.title}
                    onChange={(e) =>
                      handleChange(index, "title", e.target.value)
                    }
                  />

                  <textarea
                    placeholder="Description"
                    className="w-full border rounded-md p-2"
                    rows={3}
                    value={part.description}
                    onChange={(e) =>
                      handleChange(index, "description", e.target.value)
                    }
                  />

                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <label className="cursor-pointer flex flex-col items-center space-y-2">
                      <Image src={videoBtn2} alt="Video Btn" />
                      <span className="outline-secondary-button bg-white">
                        Upload Video
                      </span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(index, e || null)}
                      />
                    </label>
                    {part.video ? (
                      <p className="mt-2 text-sm text-gray-600">
                        {part.video instanceof File
                          ? part.video.name
                          : part.video}
                      </p>
                    ) : null}
                    {part.progreeField > 0 && part.progreeField < 100 && (
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${part.progreeField}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              <div className="mt-4" onClick={addPart}>
                <button className="outline-secondary-button bg-white">
                  <i>
                    <Image src={plusIcon} alt="Plus Icon" />
                  </i>{" "}
                  <span className="pl-1">Part</span>
                </button>
              </div>
            </div>
          </section>

          <section id="syllabus">
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon05} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  You Are Ready To Share Your Knowledge
                </h3>
              </div>
            </div>
            <div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                This is your moment! If you’ve structured your course and used
                our guides, you're well prepared for the actual shoot. Pace
                yourself, take time to make it just right, and fine-tune when
                you edit.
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
                  You Are In Good Company
                </h6>
                <p className="text-sm text-[#111111] leading-[1.4]">
                  Chat and get production help with other SkillSouq instructor.{" "}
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
                    Take breaks and review frequently.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    Check often for any changes such as new noises. Be aware of
                    your own energy levels--filming can tire you out and that
                    translates to the screen.
                  </p>
                </div>
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    Build rapport.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    Students want to know who’s teaching them. Even for a course
                    that is mostly screencasts, film yourself for your
                    introduction. Or go the extra mile and film yourself
                    introducing each section!
                  </p>
                </div>
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    Being on camera takes practice.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    Make eye contact with the camera and speak clearly. Do as
                    many retakes as you need to get it right.
                  </p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    Set yourself up for editing success.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    You can edit out long pauses, mistakes, and ums or ahs. Film
                    a few extra activities or images that you can add in later
                    to cover those cuts.
                  </p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    Create audio marks.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    Clap when you start each take to easily locate the audio
                    spike during editing. Use our guides to manage your
                    recording day efficiently.
                  </p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">
                    For screencasts, clean up.
                  </h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">
                    Move unrelated files and folders off your desktop and open
                    any tabs in advance. Make on-screen text at least 24pt and
                    use zooming to highlight.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8 gap-3 mb-8">
              <button
                type="button"
                className="outline-secondary-button"
                onClick={handleBack}
              >
                Back
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={handleNext}
              >
                Next
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StepFour;
