"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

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
import { addFileToS3Bucket } from "@/lib/Aws";

const STORAGE_KEY = "instructor-step-four";

interface FileItem {
  type: string;
  url: string;
  name?: string;
  size?: number;
  uploading?: boolean;
  uploadProgress?: number;
}

interface Part {
  title: string;
  description: string;
  videoUrl: string;
  progreeField: number;
  thumbnail: string;
  videoId: string;
  files?: FileItem[];
}

interface Section {
  sectionTitle: string;
  description: string;
  parts: Part[];
}

type StepFiveForm = {
  sections: Section[];
};

const partSchema = yup.object({
  title: yup.string().trim().required("Lecture title is required"),
  description: yup
    .string()
    .required("Lecture description is required")
    .test("not-empty-html", "Lecture description is required", (value) => {
      if (typeof value !== "string") return false;
      const clean = value.replace(/<(.|\n)*?>/g, "").trim();
      return clean.length > 0;
    }),
  videoUrl: yup.string().required("Lecture video is required"),
  progreeField: yup
    .number()
    .required()
    .min(100, "Video upload must be complete"),
  thumbnail: yup.string().required(),
  videoId: yup.string().required(),
  files: yup.array().of(
    yup.object({
      type: yup.string().required(),
      url: yup.string().required(),
      name: yup.string().optional(),
      size: yup.number().optional(),
      uploading: yup.boolean().optional(),
      uploadProgress: yup.number().optional(),
    })
  ).optional(),
});
const sectionSchema = yup.object({
  sectionTitle: yup.string().trim().required("Section title is required"),
  description: yup
    .string()
    .required("Section description is required")
    .test("not-empty-html", "Section description is required", (value) => {
      if (typeof value !== "string") return false;
      const clean = value.replace(/<(.|\n)*?>/g, "").trim();
      return clean.length > 0;
    }),
  parts: yup
    .array()
    .of(partSchema)
    .min(1, "At least one lecture is required")
    .required(),
});

const schema: yup.ObjectSchema<StepFiveForm> = yup
  .object({
    sections: yup
      .array()
      .of(sectionSchema)
      .min(1, "At least one section is required")
      .required(),
  })
  .required();

const StepFive = ({ setStep }: any) => {
  const [activeId, setActiveId] = useState("film-and-edit");
  const [formReady, setFormReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<StepFiveForm>({
    resolver: yupResolver<StepFiveForm>(schema),
    defaultValues: {
      sections: [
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
              files: [],
            },
          ],
        },
      ],
    },
  });

  const {
    fields: sectionFields,
    append: appendSection,
    remove: removeSection,
  } = useFieldArray({
    control,
    name: "sections",
  });

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const savedSections = parsed?.stepFourData?.sections;
      if (Array.isArray(savedSections) && savedSections.length > 0) {
        const sections = savedSections.map((s: any) => ({
          sectionTitle: s.sectionTitle || "",
          description: s.description || "",
          parts: (s.parts || []).map((p: any) => ({
            title: p.title || "",
            description: p.description || "",
            videoUrl: p.videoUrl || "",
            progreeField: p.progreeField || 0,
            thumbnail: p.thumbnail || "",
            videoId: p.videoId || "",
            files: p.files || [],
          })),
        }));
        reset({ sections });
      }
      setDataLoaded(true);
    } else {
      setDataLoaded(true);
    }
  }, [reset]);

  // Ensure at least one section exists (first visit or if saved empty)
  useEffect(() => {
    if (!dataLoaded) return;
    const current = watch("sections");
    if (!Array.isArray(current) || current.length === 0) {
      reset({
        sections: [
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
                files: [],
              },
            ],
          },
        ],
      });
    }
  }, [dataLoaded, reset, watch]);

  // Save to localStorage whenever form changes
  useEffect(() => {
    const subscription = watch((value) => {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};

      const updatedData = {
        ...parsed,
        stepFourData: {
          sections:
            value.sections?.map((s) => ({
              sectionTitle: s?.sectionTitle || "",
              description: s?.description || "",
              parts:
                s?.parts?.map((p) => ({
                  title: p?.title || "",
                  description: p?.description || "",
                  videoUrl: p?.videoUrl || "",
                  progreeField: p?.progreeField || 0,
                  thumbnail: p?.thumbnail || "",
                  videoId: p?.videoId || "",
                  files: p?.files || [],
                })) || [],
            })) || [],
        },
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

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
          files: part.files || [],
        };
      }),
    }));
  }

  // --- Navigation handlers ---
  const handleNext = handleSubmit(async (data) => {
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
      section: convertSections(data.sections),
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
  });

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
    appendSection({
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
          files: [],
        },
      ],
    });
  };

  // --- Part handlers ---
  const addPart = (sectionIndex: number) => {
    const currentSections = watch("sections");
    const updatedSections = [...currentSections];
    updatedSections[sectionIndex].parts.push({
      title: "",
      description: "",
      videoUrl: "",
      progreeField: 0,
      thumbnail: "",
      videoId: "",
      files: [],
    });
    setValue("sections", updatedSections);
  };

  const removePart = (sectionIndex: number, partIndex: number) => {
    const currentSections = watch("sections");
    const updatedSections = [...currentSections];
    updatedSections[sectionIndex].parts.splice(partIndex, 1);
    setValue("sections", updatedSections);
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

    const currentSections = watch("sections");
    const updatedSections = [...currentSections];

    // Reset progress
    updatedSections[sectionIndex].parts[partIndex].progreeField = 0;
    setValue("sections", updatedSections);

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      await uploadWithProgress(file, uploadUrl, (percent) => {
        const currentSections = watch("sections");
        const updatedSections = [...currentSections];
        updatedSections[sectionIndex].parts[partIndex].progreeField = percent;
        setValue("sections", updatedSections);
      });

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;

      const readyThumbnail = await waitForThumbnail(thumbnailUrl);

      const finalSections = [...currentSections];
      finalSections[sectionIndex].parts[partIndex] = {
        ...finalSections[sectionIndex].parts[partIndex],
        videoUrl: hlsUrl,
        progreeField: 100,
        thumbnail: readyThumbnail,
        videoId: videoId,
      };
      setValue("sections", finalSections);
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  // File upload handlers
  const handleFilesUpload = async (
    sectionIndex: number,
    partIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const currentSections = watch("sections");
    const updatedSections = [...currentSections];
    
    // Initialize files array if it doesn't exist
    if (!updatedSections[sectionIndex].parts[partIndex].files) {
      updatedSections[sectionIndex].parts[partIndex].files = [];
    }

    // Process each file
    for (const file of files) {
      try {
        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
          toast.error(`File "${file.name}" is too large. Maximum size is 10MB.`);
          continue;
        }

        // Add file with uploading state
        const fileItem: FileItem = {
          type: file.type || "application/octet-stream",
          url: "", // Will be set after upload
          name: file.name,
          size: file.size,
          uploading: true,
          uploadProgress: 0,
        };
        
        const fileIndex = updatedSections[sectionIndex].parts[partIndex].files!.length;
        updatedSections[sectionIndex].parts[partIndex].files!.push(fileItem);
        setValue("sections", updatedSections);

        // Upload to S3
        try {
          const response = await addFileToS3Bucket(file, "course-files");
          
          // Update file with S3 URL
          const finalSections = watch("sections");
          const finalUpdatedSections = [...finalSections];
          finalUpdatedSections[sectionIndex].parts[partIndex].files![fileIndex] = {
            ...fileItem,
            url: response.imageUrl,
            uploading: false,
            uploadProgress: 100,
          };
          
          setValue("sections", finalUpdatedSections);
        } catch (uploadError) {
          console.error("S3 upload failed:", uploadError);
          toast.error(`Failed to upload file: ${file.name}`);
          
          // Remove failed file
          const finalSections = watch("sections");
          const finalUpdatedSections = [...finalSections];
          finalUpdatedSections[sectionIndex].parts[partIndex].files!.splice(fileIndex, 1);
          setValue("sections", finalUpdatedSections);
        }
      } catch (error) {
        console.error("File processing failed:", error);
        toast.error(`Failed to process file: ${file.name}`);
      }
    }

    toast.success(`Processing ${files.length} file(s)...`);
  };

  const removeFile = (sectionIndex: number, partIndex: number, fileIndex: number) => {
    const currentSections = watch("sections");
    const updatedSections = [...currentSections];
    
    if (updatedSections[sectionIndex].parts[partIndex].files) {
      updatedSections[sectionIndex].parts[partIndex].files!.splice(fileIndex, 1);
      setValue("sections", updatedSections);
    }
  };

  useEffect(() => {
    setFormReady(true);
  }, []);


  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#film-and-edit, #syllabus"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const linkStyle = (id: string) =>
    `block text-sm text-start font-bold transition-colors ${
      activeId === id ? "text-[#0F431F]" : "text-[#696E6A]"
    }`;

  // --- JSX ---
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* Sidebar */}
        <div>
          <div className="hidden md:block sticky top-36">
            <h4 className="text-sm text-[#696E6A] font-semibold">
              Course Planning
            </h4>
            <div className="text-[#DCE3DD] border-s border-s-[#DCE3DD] ps-2 mt-3 space-y-2">
              <button
                className={linkStyle("film-and-edit")}
                onClick={() =>
                  document
                    .getElementById("film-and-edit")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Film And Edit
              </button>
              <button
                className={linkStyle("syllabus")}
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
            {!dataLoaded ? (
              <div className="text-center py-8">
                <p>Loading form data...</p>
              </div>
            ) : (
              watch("sections")?.map((section, si) => (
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
                        <Controller
                          name={`sections.${si}.sectionTitle`}
                          control={control}
                          render={({ field }) => (
                            <input
                              type="text"
                              placeholder="Section Title"
                              className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                              {...field}
                            />
                          )}
                        />
                        {errors.sections?.[si]?.sectionTitle && (
                          <p className="text-xs text-red-500 mt-1 mb-1">
                            {errors.sections[si]?.sectionTitle?.message}
                          </p>
                        )}
                        {formReady && (
                          <div className="rounded">
                            <div className="bg-white rounded">
                              <Controller
                                name={`sections.${si}.description`}
                                control={control}
                                render={({ field }) => (
                                  <ReactQuill
                                    theme="snow"
                                    style={{ height: "160px" }}
                                    {...field}
                                  />
                                )}
                              />
                            </div>
                          </div>
                        )}
                        {errors.sections?.[si]?.description && (
                          <p className="text-xs text-red-500 mt-1 ml-2">
                            {errors.sections[si]?.description?.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Parts */}
                  {section.parts?.map((part, pi) => (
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

                      <Controller
                        name={`sections.${si}.parts.${pi}.title`}
                        control={control}
                        render={({ field }) => (
                          <input
                            type="text"
                            placeholder="Lecture Title"
                            className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                            {...field}
                          />
                        )}
                      />
                      {errors.sections?.[si]?.parts?.[pi]?.title && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.sections[si]?.parts?.[pi]?.title?.message}
                        </p>
                      )}

                      {formReady && (
                        <div className="rounded">
                          <div className="bg-white rounded">
                            <Controller
                              name={`sections.${si}.parts.${pi}.description`}
                              control={control}
                              render={({ field }) => (
                                <ReactQuill
                                  theme="snow"
                                  style={{ height: "160px" }}
                                  {...field}
                                />
                              )}
                            />
                          </div>
                        </div>
                      )}
                      {errors.sections?.[si]?.parts?.[pi]?.description && (
                        <p className="text-xs text-red-500 mt-1 ml-2">
                          {
                            errors.sections[si]?.parts?.[pi]?.description
                              ?.message
                          }
                        </p>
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
                            onChange={(e) =>
                              handleFileUpload(si, pi, e || null)
                            }
                          />
                        </label>

                        {part.progreeField > 0 &&
                          part.progreeField <= 100 &&
                          !part.thumbnail && (
                            <div className="mt-2 w-full bg-gray-200 h-2 rounded-full">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${part.progreeField}%` }}
                              />
                            </div>
                          )}

                        {part.progreeField > 0 &&
                          part.progreeField < 100 &&
                          part.thumbnail && (
                            <div className="mt-2 w-full bg-gray-200 h-2 rounded-full">
                              <div
                                className="bg-[#D3F98B] h-2 rounded-full"
                                style={{ width: `${part.progreeField}%` }}
                              />
                            </div>
                          )}

                        {part.thumbnail && (
                          <div className="absolute inset-0 bg-black/30 rounded-lg"></div>
                        )}
                      </div>
                      {errors.sections?.[si]?.parts?.[pi]?.videoUrl && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.sections[si]?.parts?.[pi]?.videoUrl?.message}
                        </p>
                      )}

                      {/* File Upload Section */}
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Additional Files (Optional)
                        </label>
                        
                        {/* File Upload Button */}
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                          <label className="cursor-pointer flex flex-col items-center">
                            <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <span className="text-sm text-gray-600">
                              Click to upload files or drag and drop
                            </span>
                            <span className="text-xs text-gray-500 mt-1">
                              PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, TXT, ZIP
                            </span>
                            <input
                              type="file"
                              multiple
                              accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip"
                              className="hidden"
                              onChange={(e) => handleFilesUpload(si, pi, e)}
                            />
                          </label>
                        </div>

                        {/* File List */}
                        {part.files && part.files.length > 0 && (
                          <div className="mt-3">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">
                              Files ({part.files.length})
                            </h4>
                            <div className="space-y-2">
                              {part.files.map((file, fileIndex) => (
                                <div
                                  key={fileIndex}
                                  className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                                >
                                  <div className="flex items-center space-x-3">
                                    <div className="flex-shrink-0">
                                      {file.uploading ? (
                                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                      ) : file.type.includes('pdf') ? (
                                        <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                      ) : file.type.includes('word') || file.type.includes('document') ? (
                                        <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                      ) : file.type.includes('sheet') || file.type.includes('excel') ? (
                                        <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                      ) : file.type.includes('presentation') || file.type.includes('powerpoint') ? (
                                        <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                      ) : (
                                        <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-gray-900 truncate w-[200px]">
                                        {file.name || `File ${fileIndex + 1}`}
                                      </p>
                                      <p className="text-xs text-gray-500">
                                        {file.size ? `${(file.size / 1024).toFixed(1)} KB` : 'Unknown size'}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {file.uploading ? (
                                      <span className="text-xs text-primary">Uploading...</span>
                                    ) : (
                                      <>
                                        {file.url && (
                                          <a
                                            href={file.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-blue-800 text-sm"
                                          >
                                            View
                                          </a>
                                        )}
                                        <button
                                          onClick={() => removeFile(si, pi, fileIndex)}
                                          className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                          Remove
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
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
                    <span className="ps-1">Lecture</span>
                  </button>
                  {errors.sections?.[si]?.parts && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.sections[si]?.parts?.message}
                    </p>
                  )}
                </div>
              ))
            )}

            {/* Add Section */}
            <div className="mt-6">
              <button
                className="outline-secondary-button bg-white w-full md:w-auto"
                onClick={addSection}
              >
                <i>
                  <Image src={plusIcon} alt="+" />
                </i>
                <span className="ps-1">Section</span>
              </button>
              {errors.sections && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.sections.message}
                </p>
              )}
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
