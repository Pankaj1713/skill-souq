"use client";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";
import { toast } from "sonner";
import { updateCourseDetails } from "@/api/instructor/ApiService";
import useTranslation from "@/hooks/useTranslation";


const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const CourseRequirements = ({ formData, setFormData }: any) => {
    const { t } = useTranslation();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const getPlainTextFromHtml = (html: string) => {
    if (!html) return "";
    const temp = typeof window !== "undefined" ? document.createElement("div") : null;
    if (!temp) return html;
    temp.innerHTML = html;
    return (temp.textContent || temp.innerText || "").replace(/\n/g, " ").trim();
  };

  const saveCourseDetails = async () => {
    try {
      const response = await updateCourseDetails(formData);
      return response.data.data;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to save course details.");
    }
  };

  const handleSave = async () => {
    const requiredSkillsText = getPlainTextFromHtml(formData?.requiredSkills || "");
    if (!requiredSkillsText) {
      toast.error(t('UPDATE.COURSE_REQUIREMENTS.TOAST_ERROR'));
      return;
    }
    try {
      setIsSaving(true);
      await saveCourseDetails();
      setIsEditing(false);

      toast.success(t('UPDATE.COURSE_REQUIREMENTS.TOAST_SUCCESS'));
    } catch (err) {
      console.error(err);
      toast.error(t('UPDATE.COURSE_REQUIREMENTS.FAILED'));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        {t('UPDATE.COURSE_REQUIREMENTS.HEADING')}
      </h4>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold"> {t('UPDATE.COURSE_REQUIREMENTS.HEADING')}</h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? t('UPDATE.COURSE_REQUIREMENTS.CANCEL') : t('UPDATE.COURSE_REQUIREMENTS.EDIT')}
          </button>
        </div>

        {!isEditing ? (
          <div
            className="mt-3 text-[#696E6A] text-base space-y-4"
            dangerouslySetInnerHTML={{ __html: formData.requiredSkills }}
          />
        ) : (
          <div className="mt-3">
            <ReactQuill
              theme="snow"
              value={formData.requiredSkills}
              onChange={(value) =>
                setFormData((prev: any) => ({ ...prev, requiredSkills: value }))
              }
              style={{ height: "200px", marginBottom: "60px" }}
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? t('UPDATE.COURSE_REQUIREMENTS.SAVING') : t('UPDATE.COURSE_REQUIREMENTS.SAVE')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseRequirements;
