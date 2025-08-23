"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Pencil } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";
import { createVideo, uploadWithProgress } from "@/api/instructor/ApiService";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface Lecture {
  _id?: string;
  title: string;
  description: string;
  thumbnail?: string;
  videoUrl?: string;
}

interface Section {
  _id?: string;
  title: string;
  description?: string;
  syllabus: Lecture[];
}

interface Props {
  courseDetails: {
    section: Section[];
  };
}

export default function CourseOutline({ courseDetails }: Props) {
  const [openSection, setOpenSection] = useState<number | null>(0);
  const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: number;
  }>({});

  // Edit tracking
  const [editingSection, setEditingSection] = useState<number | null>(null);
  const [editingLecture, setEditingLecture] = useState<{
    sIndex: number;
    lIndex: number;
  } | null>(null);

  // Local data copy
  const [formData, setFormData] = useState(courseDetails);

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  useEffect(() => {
    setFormData(courseDetails);
  }, [courseDetails]);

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

  const handleFileUpload = async (sIndex: number, lIndex: number, e: any) => {
    console.log("handleFileUpload", e);
    const file = e.target.files[0];
    if (!file) return;

    console.log("file", file);

    // Reset progress
    setUploadProgress((prev) => ({
      ...prev,
      [`${sIndex}-${lIndex}`]: 0,
    }));

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      await uploadWithProgress(file, uploadUrl, (percent: any) => {
        setUploadProgress((prev) => ({
          ...prev,
          [`${sIndex}-${lIndex}`]: percent,
        }));
      });

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;

      const readyThumbnail = await waitForThumbnail(thumbnailUrl);

      // update lecture in formData
      const newSections = [...formData.section];
      newSections[sIndex].syllabus[lIndex] = {
        ...newSections[sIndex].syllabus[lIndex],
        videoUrl: hlsUrl,
        thumbnail: readyThumbnail,
      };
      setFormData({ ...formData, section: newSections });

      setUploadProgress((prev) => ({
        ...prev,
        [`${sIndex}-${lIndex}`]: 100,
      }));
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        Course Outline
      </h4>

      {formData?.section?.map((section, sIndex) => (
        <div
          key={sIndex}
          className="border border-[#D6DCD8] rounded-[12px] mb-4 overflow-hidden"
        >
          {/* Section Header */}
          <div
            onClick={() => toggleSection(sIndex)}
            className="flex justify-between items-center px-5 py-3 bg-[#F9FAF9] cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <h5 className="text-lg font-semibold text-[#111111]">
                Session {sIndex + 1}: {section.title}
              </h5>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingSection(editingSection === sIndex ? null : sIndex);
                }}
              >
                <Pencil size={16} className="text-[#0F431F]" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {openSection === sIndex ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown size={18} />
              )}
            </div>
          </div>

          {/* Section Content */}
          {openSection === sIndex && (
            <div className="p-5">
              {editingSection === sIndex ? (
                <div className="mb-6">
                  {/* Section Title */}
                  <input
                    type="text"
                    value={section.title}
                    onChange={(e) => {
                      const newSections = [...formData.section];
                      newSections[sIndex].title = e.target.value;
                      setFormData({ ...formData, section: newSections });
                    }}
                    className="w-full border border-[#D6DCD8] rounded px-3 py-2 mb-3"
                  />
                  {/* Section Description */}
                  <ReactQuill
                    theme="snow"
                    value={section.description || ""}
                    onChange={(value) => {
                      const newSections = [...formData.section];
                      newSections[sIndex].description = value;
                      setFormData({ ...formData, section: newSections });
                    }}
                    style={{ height: "160px", marginBottom: "60px" }}
                  />
                  <div className="flex gap-2 mt-3">
                    <button
                      className="primary-button flex-1"
                      onClick={() => setEditingSection(null)}
                    >
                      Save
                    </button>
                    <button
                      className="border border-[#D6DCD8] rounded px-4 py-2 flex-1"
                      onClick={() => setEditingSection(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mb-6">
                  {section.description ? (
                    <div
                      className="prose text-[#696E6A] text-base"
                      dangerouslySetInnerHTML={{ __html: section.description }}
                    />
                  ) : (
                    <p className="text-[#696E6A] italic">
                      No section description.
                    </p>
                  )}
                </div>
              )}

              {section.syllabus.map((lecture, lIndex) => (
                <div
                  key={lIndex}
                  className="border border-[#0F431F] rounded-[12px] p-4 mb-5"
                >
                  {/* Lecture Header */}
                  <div className="flex justify-between items-center mb-3">
                    <h6 className="text-md font-semibold text-[#111111]">
                      {lecture.title || `Syllabus ${lIndex + 1}`}
                    </h6>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingLecture(
                          editingLecture?.sIndex === sIndex &&
                            editingLecture?.lIndex === lIndex
                            ? null
                            : { sIndex, lIndex }
                        );
                      }}
                    >
                      <Pencil size={16} className="text-[#0F431F]" />
                    </button>
                  </div>

                  {/* Video Thumbnail */}
                  {/* Video Upload / Thumbnail */}
                  <div className="mb-3">
                    {lecture.thumbnail ? (
                      <div className="relative">
                        <Image
                          src={lecture.thumbnail}
                          alt="video thumbnail"
                          width={600}
                          height={300}
                          className="rounded-[12px] w-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center gap-3">
                          {/* Play button */}
                          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                            ▶
                          </button>

                          {/* Change Video */}
                          <label className="cursor-pointer bg-[#0F431F] text-white px-3 py-2 rounded text-sm">
                            Change Video
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(sIndex, lIndex, e)
                              }
                            />
                          </label>
                        </div>

                        {/* Progress bar if uploading */}
                        {uploadProgress[`${sIndex}-${lIndex}`] !== undefined &&
                          uploadProgress[`${sIndex}-${lIndex}`] < 100 && (
                            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200 rounded">
                              <div
                                className="h-2 bg-[#0F431F] rounded"
                                style={{
                                  width: `${
                                    uploadProgress[`${sIndex}-${lIndex}`]
                                  }%`,
                                }}
                              />
                            </div>
                          )}
                      </div>
                    ) : (
                      <label className="border border-dashed border-[#0F431F] rounded-[12px] h-[200px] flex flex-col gap-2 items-center justify-center text-[#696E6A] text-sm cursor-pointer">
                        Upload Video
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(sIndex, lIndex, e)}
                        />
                        {uploadProgress[`${sIndex}-${lIndex}`] !== undefined &&
                          uploadProgress[`${sIndex}-${lIndex}`] < 100 && (
                            <div className="w-full max-w-[200px] h-2 bg-gray-200 rounded mt-2">
                              <div
                                className="h-2 bg-[#0F431F] rounded"
                                style={{
                                  width: `${
                                    uploadProgress[`${sIndex}-${lIndex}`]
                                  }%`,
                                }}
                              />
                            </div>
                          )}
                      </label>
                    )}
                  </div>

                  {/* Lecture Description */}
                  {editingLecture?.sIndex === sIndex &&
                  editingLecture?.lIndex === lIndex ? (
                    <div>
                      <input
                        type="text"
                        value={lecture.title}
                        onChange={(e) => {
                          const newSections = [...formData.section];
                          newSections[sIndex].syllabus[lIndex].title =
                            e.target.value;
                          setFormData({ ...formData, section: newSections });
                        }}
                        className="w-full border border-[#D6DCD8] rounded px-3 py-2 mb-3"
                      />
                      <ReactQuill
                        theme="snow"
                        value={lecture.description || ""}
                        onChange={(value) => {
                          const newSections = [...formData.section];
                          newSections[sIndex].syllabus[lIndex].description =
                            value;
                          setFormData({ ...formData, section: newSections });
                        }}
                        style={{ height: "160px", marginBottom: "60px" }}
                      />
                      <div className="flex gap-2 mt-3">
                        <button
                          className="primary-button flex-1"
                          onClick={() => setEditingLecture(null)}
                        >
                          Save
                        </button>
                        <button
                          className="border border-[#D6DCD8] rounded px-4 py-2 flex-1"
                          onClick={() => setEditingLecture(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="prose text-[#696E6A] text-base"
                      dangerouslySetInnerHTML={{ __html: lecture.description }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
