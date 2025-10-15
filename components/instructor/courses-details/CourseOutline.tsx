"use client";
import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Pencil } from "lucide-react";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";
import {
  createVideo,
  updateCourseDetails,
  uploadWithProgress,
} from "@/api/instructor/ApiService";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";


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

export default function CourseOutline({ formData, setFormData }: any) {
    const { t } = useTranslation();
  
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
  const [saving, setSaving] = useState(false);

  const getPlainTextFromHtml = (html: string) => {
    if (!html) return "";
    const temp = typeof window !== "undefined" ? document.createElement("div") : null;
    if (!temp) return html;
    temp.innerHTML = html;
    return (temp.textContent || temp.innerText || "").replace(/\n/g, " ").trim();
  };

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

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

  const updateCourseOutline = async () => {
    try {
      const response = await updateCourseDetails(formData);
      return response.data.data;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to save course details.");
    }
  };

  const handleSave = async () => {
    // Validation: ensure all required fields are present
    if (!formData?.section || formData.section.length === 0) {
      toast.error(t('UPDATE.COURSE_OUTLINE.TOAST_ERROR'));
      return;
    }

    for (let sIndex = 0; sIndex < formData.section.length; sIndex++) {
      const section = formData.section[sIndex];
      const sectionTitle = (section?.title || "").trim();
      const sectionDescText = getPlainTextFromHtml(section?.description || "");

      if (!sectionTitle) {
        toast.error(`${t('UPDATE.COURSE_OUTLINE.SECTION')} ${sIndex + 1} ${t('UPDATE.COURSE_OUTLINE.TITLE_IS_REQUIRED')}`);
        return;
      }

      if (!sectionDescText) {
        toast.error(`${t('UPDATE.COURSE_OUTLINE.SECTION')} ${sIndex + 1} ${t('UPDATE.COURSE_OUTLINE.DESCRIPTION_IS_REQUIRED')}`);
        return;
      }

      if (!section?.syllabus || section.syllabus.length === 0) {
        toast.error(`${t('UPDATE.COURSE_OUTLINE.SECTION')} ${sIndex + 1} ${t('UPDATE.COURSE_OUTLINE.ONE_LECTURE')}`);
        return;
      }

      for (let lIndex = 0; lIndex < section.syllabus.length; lIndex++) {
        const lecture = section.syllabus[lIndex];
        const lectureTitle = (lecture?.title || "").trim();
        const lectureDescText = getPlainTextFromHtml(lecture?.description || "");

        if (!lectureTitle) {
          toast.error(`${t('UPDATE.COURSE_OUTLINE.LECTURE')} ${lIndex + 1} ${t('UPDATE.COURSE_OUTLINE.TITLE_IS_REQUIRED_IN_SECTION')}`);
          return;
        }

        if (!lectureDescText) {
          toast.error(`${t('UPDATE.COURSE_OUTLINE.LECTURE')} ${lIndex + 1} ${t('UPDATE.COURSE_OUTLINE.DESCRIPTION_IS_REQUIRED_IN_SECTION')}`);
          return;
        }

        if (!lecture?.videoUrl) {
          toast.error(`${t('UPDATE.COURSE_OUTLINE.LECTURE')} ${lIndex + 1} ${t('UPDATE.COURSE_OUTLINE.VIDEO_IS_REQUIRED')}`);
          return;
        }
      }
    }

    try {
      setSaving(true);
      await updateCourseOutline();
      setEditingSection(null);
      setEditingLecture(null);
      toast.success(t('UPDATE.COURSE_OUTLINE.COURSE_OUTLINE_UPDATED'));
    } catch (error) {
      console.error(error);
      toast.error(t('UPDATE.COURSE_OUTLINE.FAILED_TO_SAVE'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        {t('UPDATE.COURSE_OUTLINE.HEADING')}
      </h4>

      {formData?.section?.map((section: any, sIndex: any) => (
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
                {t('UPDATE.COURSE_OUTLINE.SESSION')} {sIndex + 1}: {section.title}
              </h5>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingSection(editingSection === sIndex ? null : sIndex);
                }}
              >
                <svg
                  width="20"
                  height="21"
                  viewBox="0 0 20 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.7496 6.21183L14.2851 9.74739L6.03553 17.997H2.5V14.4614L10.7496 6.21183ZM11.9281 5.03333L13.6958 3.26556C14.0213 2.94013 14.5489 2.94013 14.8743 3.26556L17.2314 5.62258C17.5568 5.94802 17.5568 6.47566 17.2314 6.80109L15.4636 8.56886L11.9281 5.03333Z"
                    fill="#0F431F"
                  />
                </svg>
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
                    className="w-full border border-[#D6DCD8] rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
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
                      onClick={handleSave}
                      disabled={saving}
                    >
                      {saving ? t('UPDATE.COURSE_OUTLINE.SAVING') : t('UPDATE.COURSE_OUTLINE.SAVE')}
                    </button>
                    <button
                      className="border border-[#D6DCD8] rounded px-4 py-2 flex-1"
                      onClick={() => setEditingSection(null)}
                    >
                      {t('UPDATE.COURSE_OUTLINE.CANCEL')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mb-6">
                  {section.description ? (
                    <div
                      className="prose text-[#696E6A] text-sm"
                      dangerouslySetInnerHTML={{ __html: section.description }}
                    />
                  ) : (
                    <p className="text-[#696E6A] italic">
                      {t('UPDATE.COURSE_OUTLINE.NO_SECTION_DESCRIPTION')}
                    </p>
                  )}
                </div>
              )}

              {section.syllabus.map((lecture: any, lIndex: any) => (
                <div
                  key={lIndex}
                  className="border border-[#0F431F] rounded-[12px] p-4 mb-5"
                >
                  {/* Lecture Header */}
                  <div className="flex justify-between items-center mb-3">
                    <h6 className="text-md font-semibold text-[#111111]">
                      {lecture.title || `${t('UPDATE.COURSE_OUTLINE.SYLLABUS')} ${lIndex + 1}`}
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
                      <svg
                        width="20"
                        height="21"
                        viewBox="0 0 20 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10.7496 6.21183L14.2851 9.74739L6.03553 17.997H2.5V14.4614L10.7496 6.21183ZM11.9281 5.03333L13.6958 3.26556C14.0213 2.94013 14.5489 2.94013 14.8743 3.26556L17.2314 5.62258C17.5568 5.94802 17.5568 6.47566 17.2314 6.80109L15.4636 8.56886L11.9281 5.03333Z"
                          fill="#0F431F"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Video Thumbnail */}
                  {/* Video Upload / Thumbnail */}
                  <div className="mb-3">
                    {lecture.thumbnail ? (
                      <div className="relative">
                        <img
                          src={lecture.thumbnail}
                          alt="video thumbnail"
                          width={600}
                          height={200}
                          className="rounded-[12px] w-full h-[300px] object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center gap-3">
                          {/* Play button */}
                          {editingLecture?.sIndex === sIndex &&
                          editingLecture?.lIndex === lIndex ? (
                            <label className="cursor-pointer bg-[#0F431F] text-white px-3 py-2 rounded text-sm">
                              {t('UPDATE.COURSE_OUTLINE.CHANGE_VEDIO')}
                              <input
                                type="file"
                                accept="video/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(sIndex, lIndex, e)
                                }
                              />
                            </label>
                          ) : (
                            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                              ▶
                            </button>
                          )}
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
                        {t('UPDATE.COURSE_OUTLINE.UPLOAD_VEDIO')}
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
                        className="w-full border border-[#D6DCD8] rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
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
                          onClick={handleSave}
                          disabled={saving}
                        >
                          {saving ? t('UPDATE.COURSE_OUTLINE.SAVING') : t('UPDATE.COURSE_OUTLINE.SAVE')}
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
                      className="prose text-[#696E6A] text-sm"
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
