"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";
import dynamic from "next/dynamic";

import videoImg from "../../public/video-img-2.png";
import videoBtn from "../../public/video-btn.svg";
import filledCircleIcon04 from "../../public/filled-circle-icon-04.svg";
import filledCircleIcon05 from "../../public/filled-circle-icon-05.svg";
import plusIcon from "../../public/plus-icon.svg";
import videoBtn2 from "../../public/video-btn-2.svg";
import {
  createVideo,
  updateCourseDetails,
  uploadWithProgress,
} from "@/api/instructor/ApiService";

const STORAGE_KEY = "instructor-step-four";

interface Part {
  title: string;
  description: string;
  videoUrl: File | null | string;
  progreeField: number;
  thumbnail: string;
  videoId: string;
}

interface Section {
  sectionTitle: string;
  description: string;
  parts: Part[];
}

const StepFive = ({ setStep }: any) => {
  const [formReady, setFormReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sections, setSections] = useState<Section[]>([
    {
      sectionTitle: "",
      description: "",
      parts: [
        {
          title: "",
          description: "",
          videoUrl: "",
          progreeField: 0,
          thumbnail: "",
          videoId: "",
        },
      ],
    },
  ]);

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.stepFourData?.sections) {
        setSections(parsed.stepFourData.sections);
      }
    }
  }, []);

  // Save to localStorage whenever sections changes
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};

    const updatedData = {
      ...parsed,
      stepFourData: {
        sections: sections.map((s) => ({
          sectionTitle: s.sectionTitle,
          description: s.description,
          parts: s.parts.map((p) => ({
            title: p.title,
            description: p.description,
            videoUrl: p.videoUrl instanceof File ? p.videoUrl.name : p.videoUrl,
            progreeField: p.progreeField,
            thumbnail: p.thumbnail,
            videoId: p.videoId,
          })),
        })),
      },
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  }, [sections]);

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
        };
      }),
    }));
  }

  // --- Navigation handlers ---
  const handleNext = async () => {
    if (!isFormValidNext() && sections.length > 0) {
      toast.error("Please fill all the fields");
      return;
    }
    const nextStep = 6;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
        step: nextStep,
      })
    );

    const stepOneRaw = localStorage.getItem("instructor-step-one");
    const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

    // Step 3
    const stepThreeRaw = localStorage.getItem("instructor-step-three");
    const stepThree = stepThreeRaw ? JSON.parse(stepThreeRaw).stepThree : {};

    const stepFiveRaw = localStorage.getItem("instructor-step-five");
    const stepFive = stepFiveRaw ? JSON.parse(stepFiveRaw).stepFiveData : {};

    const stepFourRaw = localStorage.getItem("instructor-step-four");
    const stepFour = stepFourRaw ? JSON.parse(stepFourRaw).stepFourData : {};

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
      section: convertSections(stepFour?.sections),
      price: stepFive?.price ? Number(stepFive.price) : 0,
      language: stepFive?.language || "",
      level: stepFive?.level || "",
      welcomeMessage: stepFive?.welcomeMessage || "",
      congratsMessage: stepFive?.congratulationsMessage || "",
      weeklyStudy: stepFive?.weeklyStudy || "",
      courseDuration: stepFive?.courseDuration || "",
    };

    setLoading(true);
    const coureseId = localStorage.getItem("course-id");
    if (coureseId) {
      try {
        const response = await updateCourseDetails({
          ...payload,
          courseId: coureseId,
          status: "draft",
        });
        setStep(nextStep);
      } catch (error: any) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
        setLoading(false);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    const prevStep = 4;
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

  // --- Section handlers ---
  const addSection = () => {
    if (!isFormValid()) {
      toast.error(
        "Please fill all required fields before adding a new section."
      );
      return;
    }
    setSections([
      ...sections,
      {
        sectionTitle: "",
        description: "",
        parts: [
          {
            title: "",
            description: "",
            videoUrl: null,
            progreeField: 0,
            thumbnail: "",
            videoId: "",
          },
        ],
      },
    ]);
  };

  const removeSection = (sectionIndex: number) => {
    setSections(sections.filter((_, i) => i !== sectionIndex));
  };

  const handleSectionChange = (sectionIndex: number, value: string) => {
    const updated = [...sections];
    updated[sectionIndex].sectionTitle = value;
    setSections(updated);
  };

  // --- Part handlers ---
  const addPart = (sectionIndex: number) => {
    const updated = [...sections];
    updated[sectionIndex].parts.push({
      title: "",
      description: "",
      videoUrl: null,
      progreeField: 0,
      thumbnail: "",
      videoId: "",
    });
    setSections(updated);
  };

  const removePart = (sectionIndex: number, partIndex: number) => {
    const updated = [...sections];
    updated[sectionIndex].parts.splice(partIndex, 1);
    setSections(updated);
  };

  const handlePartChange = (
    sectionIndex: number,
    partIndex: number,
    field: keyof Part,
    value: string | File | null
  ) => {
    const updated = [...sections];
    updated[sectionIndex].parts[partIndex][field] = value as never;
    setSections(updated);
  };

  const handleDescriptionChange = (
    sectionIndex: number,
    partIndex: number,
    value: string
  ) => {
    setSections((prev) => {
      const updated = [...prev];
      const part = { ...updated[sectionIndex].parts[partIndex] };

      part.description = value;

      updated[sectionIndex].parts[partIndex] = part;
      return updated;
    });
  };

  const handleDescriptionChangeSection = (
    sectionIndex: number,
    value: string
  ) => {
    const updated = [...sections];
    updated[sectionIndex].description = value;
    setSections(updated);
  };

  // --- Validations ---
  const isFormValid = () => {
    return sections.every(
      (s) =>
        s.sectionTitle.trim() !== "" &&
        s.parts.every(
          (p) =>
            p.title.trim() !== "" &&
            p.description.trim() !== "" &&
            p.progreeField !== 0
        )
    );
  };

  const isFormValidNext = () => {
    return sections.every(
      (s) =>
        s.sectionTitle.trim() !== "" &&
        s.parts.every(
          (p) =>
            p.title.trim() !== "" &&
            p.description.trim() !== "" &&
            typeof p.videoUrl === "string" &&
            p.videoUrl.trim() !== "" &&
            p.progreeField === 100
        )
    );
  };

  // --- Upload logic ---
  const waitForThumbnail = async (url: string, retries = 10, delay = 2000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url;
      } catch {}
      await new Promise((r) => setTimeout(r, delay));
    }
    throw new Error("Thumbnail not generated in time");
  };

  const handleFileUpload = async (
    sectionIndex: number,
    partIndex: number,
    e: any
  ) => {
    const file = e.target.files[0];
    if (!file) return;

    // Reset progress
    setSections((prev) =>
      prev.map((section, si) =>
        si === sectionIndex
          ? {
              ...section,
              parts: section.parts.map((p, pi) =>
                pi === partIndex ? { ...p, progreeField: 0 } : p
              ),
            }
          : section
      )
    );

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      await uploadWithProgress(file, uploadUrl, (percent) => {
        setSections((prev) =>
          prev.map((section, si) =>
            si === sectionIndex
              ? {
                  ...section,
                  parts: section.parts.map((p, pi) =>
                    pi === partIndex ? { ...p, progreeField: percent } : p
                  ),
                }
              : section
          )
        );
      });

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;

      const readyThumbnail = await waitForThumbnail(thumbnailUrl);

      setSections((prev) =>
        prev.map((section, si) =>
          si === sectionIndex
            ? {
                ...section,
                parts: section.parts.map((p, pi) =>
                  pi === partIndex
                    ? {
                        ...p,
                        videoUrl: hlsUrl,
                        progreeField: 100,
                        thumbnail: readyThumbnail,
                        videoId: videoId,
                      }
                    : p
                ),
              }
            : section
        )
      );
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  useEffect(() => {
    setFormReady(true);
  }, []);

  // --- JSX ---
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* Sidebar */}
        <div>
          <div className="hidden md:block sticky top-36">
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

        {/* Main */}
        <div>
          <section id="film-and-edit">
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon04} alt="" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  Syllabus
                </h3>
              </div>
              <p className="text-sm text-[#111111]">
                Start putting together your course by creating sections,
                lectures and practice activities...
              </p>
            </div>

            {/* Sections */}
            {sections.map((section, si) => (
              <div
                key={si}
                className="mt-6 border rounded-lg bg-white p-6 space-y-4 shadow-sm relative"
              >
                <button
                  onClick={() => removeSection(si)}
                  className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-white rounded-full shadow w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500"
                >
                  ✖
                </button>

                {/* Section title */}
                <div className="mb-4">
                  <div className="flex flex-col xl:flex-row justify-between items-start gap-2">
                    <h3 className="w-full xl:w-[10%] font-bold">
                      Section {si + 1} :
                    </h3>
                    <div className="w-full xl:w-[90%] mb-12">
                      <input
                        type="text"
                        placeholder="Section Title"
                        className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                        value={section.sectionTitle}
                        onChange={(e) =>
                          handleSectionChange(si, e.target.value)
                        }
                      />
                      {formReady && (
                        <div className="rounded">
                          <div className="bg-white rounded">
                            <ReactQuill
                              value={section.description}
                              onChange={(value) =>
                                handleDescriptionChangeSection(si, value)
                              }
                              theme="snow"
                              style={{ height: "160px" }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Parts */}
                {section.parts.map((part, pi) => (
                  <div
                    key={pi}
                    className="border rounded-md p-4 bg-gray-50 relative flex flex-col gap-2"
                  >
                    <button
                      onClick={() => removePart(si, pi)}
                      className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-white rounded-full shadow w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500"
                    >
                      ✖
                    </button>

                    <input
                      type="text"
                      placeholder="Lecture Title"
                      className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                      value={part.title}
                      onChange={(e) =>
                        handlePartChange(si, pi, "title", e.target.value)
                      }
                    />

                    {formReady && (
                      <div className="rounded">
                        <div className="bg-white rounded">
                          <ReactQuill
                            value={part.description}
                            onChange={(value) =>
                              handleDescriptionChange(si, pi, value)
                            }
                            theme="snow"
                            style={{ height: "160px" }}
                          />
                        </div>
                      </div>
                    )}

                    <div
                      className="bg-[#F7F6F4] rounded-lg py-12 text-center relative overflow-hidden mt-12"
                      style={{
                        backgroundImage: part.thumbnail
                          ? `url(${part.thumbnail})`
                          : "none",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <label className="cursor-pointer flex flex-col items-center z-10 relative">
                        <Image src={videoBtn2} alt="Upload" />
                        <span className="outline-secondary-button bg-white mt-4">
                          {" "}
                          Upload Video{" "}
                        </span>
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(si, pi, e || null)}
                        />
                      </label>

                      {part.progreeField > 0 && part.progreeField < 100 && (
                        <div className="mt-2 w-full bg-gray-200 h-2 rounded-full">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${part.progreeField}%` }}
                          />
                        </div>
                      )}

                      {part.thumbnail && (
                        <div className="absolute inset-0 bg-black/30 rounded-lg"></div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Add part */}
                <button
                  className="outline-secondary-button w-full md:w-auto bg-white mt-3"
                  onClick={() => addPart(si)}
                >
                  <i>
                    <Image src={plusIcon} alt="+" />
                  </i>
                  <span className="pl-1">Lecture</span>
                </button>
              </div>
            ))}

            {/* Add Section */}
            <div className="mt-6">
              <button
                className="outline-secondary-button bg-white w-full md:w-auto"
                onClick={addSection}
              >
                <i>
                  <Image src={plusIcon} alt="+" />
                </i>
                <span className="pl-1">Section</span>
              </button>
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
                  Chat and get production help with other SkillSouq instructor.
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
                className="outline-secondary-button flex-1 md:flex-none"
                onClick={handleBack}
              >
                Back
              </button>
              <button
                type="button"
                className="primary-button flex-1 md:flex-none"
                onClick={handleNext}
                disabled={loading}
              >
                {loading ? "Loading..." : "Next"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StepFive;
