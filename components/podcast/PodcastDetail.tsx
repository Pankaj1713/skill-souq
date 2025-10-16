"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";
import { toast } from "sonner"; // optional for notifications
import { updateCourseDetails, updatePodcastDetails } from "@/api/instructor/ApiService";
import useTranslation from "@/hooks/useTranslation";


const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const PodcastDetails = ({ formData, setFormData }: any) => {
    const { t } = useTranslation();

  const [isTitleEditing, setIsTitleEditing] = useState(false);
  const [isDescriptionEditing, setIsDescriptionEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const getPlainTextFromHtml = (html: string) => {
    if (!html) return "";
    const temp = typeof window !== "undefined" ? document.createElement("div") : null;
    if (!temp) return html;
    temp.innerHTML = html;
    return (temp.textContent || temp.innerText || "").replace(/\n/g, " ").trim();
  };

  // ✅ API call function
  const saveCourseDetails = async () => {
    try {
      const response = await updatePodcastDetails(formData);
      return response.data.data;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to save podcast details.");
    }
  };

  // ✅ Unified Save function
  const handleSave = async () => {
    const trimmedTitle = (formData?.title || "").trim();
    const descriptionText = getPlainTextFromHtml(formData?.description || "");

    if (!trimmedTitle) {
      toast.error(t("UPDATE.PODCAST_DETAILS.TITLE_TOAST_ERROR"));
      return;
    }

    if (!descriptionText) {
      toast.error(t("UPDATE.PODCAST_DETAILS.DESCRIPTION_TOAST_ERROR"));
      return;
    }

    try {
      setIsSaving(true);
      await saveCourseDetails();
      setIsTitleEditing(false);
      setIsDescriptionEditing(false);

      toast.success(t("UPDATE.PODCAST_DETAILS.PODCAST_SAVED_SUCCESSFULLY"));
    } catch (err) {
      console.error(err);
      toast.error(t("UPDATE.PODCAST_DETAILS.FAILED_TO_SAVE"));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        {t("UPDATE.PODCAST_DETAILS.TITLE")}
      </h4>

      {/* ==== Course Title Card ==== */}
      <div className="border border-[#0F431F] rounded-[12px] p-5">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold">{t("UPDATE.PODCAST_DETAILS.SUB_HEADING")}</h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsTitleEditing(!isTitleEditing)}
          >
            {isTitleEditing ? t("UPDATE.PODCAST_DETAILS.CANCEL") : t("UPDATE.PODCAST_DETAILS.EDIT")}
          </button>
        </div>

        {!isTitleEditing ? (
          <p className="text-[#696E6A] text-base mt-2">
            {formData.title}
          </p>
        ) : (
          <div className="mt-3">
            <input
              type="text"
              placeholder="Course Title"
              value={formData.title}
              onChange={(e) =>
                setFormData((prev: any) => ({ ...prev, title: e.target.value }))
              }
              className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-gray-300 rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? t("UPDATE.PODCAST_DETAILS.SAVING") : t("UPDATE.PODCAST_DETAILS.SAVE")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ==== Course Description Card ==== */}
      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold">
            {t("UPDATE.PODCAST_DETAILS.PODCAST_DESCRIPTION")}
          </h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsDescriptionEditing(!isDescriptionEditing)}
          >
            {isDescriptionEditing ? t("UPDATE.PODCAST_DETAILS.CANCEL") : t("UPDATE.PODCAST_DETAILS.EDIT")}
          </button>
        </div>

        {!isDescriptionEditing ? (
          <div
            className="mt-3 text-[#696E6A] text-base space-y-5"
            dangerouslySetInnerHTML={{ __html: formData.description }}
          />
        ) : (
          <div className="mt-3">
            <ReactQuill
              theme="snow"
              value={formData.description}
              onChange={(value) =>
                setFormData((prev: any) => ({ ...prev, description: value }))
              }
              style={{ height: "160px", marginBottom: "60px" }}
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? t("UPDATE.PODCAST_DETAILS.SAVING") : t("UPDATE.PODCAST_DETAILS.SAVE")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PodcastDetails;
