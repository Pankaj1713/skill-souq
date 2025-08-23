"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface CourseDetailsProps {
  courseDetails: {
    title: string;
    description: string;
  };
  onSave?: (updatedData: { title: string; description: string }) => void;
}

const CourseDetails = ({ courseDetails, onSave }: CourseDetailsProps) => {
  const [isTitleEditing, setIsTitleEditing] = useState(false);
  const [isDescriptionEditing, setIsDescriptionEditing] = useState(false);

  const [formData, setFormData] = useState({
    courseTitle: "",
    courseDescription: "",
  });

  useEffect(() => {
    setFormData({
      courseTitle: courseDetails?.title || "",
      courseDescription: courseDetails?.description || "",
    });
  }, [courseDetails]);

  // ✅ Save Title
  const handleSaveTitle = () => {
    setIsTitleEditing(false);
    if (onSave) {
      onSave({
        title: formData.courseTitle,
        description: formData.courseDescription,
      });
    }
  };

  // ✅ Save Description
  const handleSaveDescription = () => {
    setIsDescriptionEditing(false);
    if (onSave) {
      onSave({
        title: formData.courseTitle,
        description: formData.courseDescription,
      });
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        Course Details
      </h4>

      {/* ==== Course Title Card ==== */}
      <div className="border border-[#0F431F] rounded-[12px] p-5">
        <div>
          <div className="flex justify-between">
            <h5 className="text-lg text-[#111111] font-semibold">
              Course Title
            </h5>
            <button
              className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
              onClick={() => setIsTitleEditing(!isTitleEditing)}
            >
              {isTitleEditing ? "Cancel" : "Edit"}
            </button>
          </div>

          {!isTitleEditing ? (
            <p className="text-[#696E6A] text-base mt-2">
              {formData.courseTitle}
            </p>
          ) : (
            <div className="mt-3">
              <label className="block text-sm text-secondary mb-1">
                Course Title
              </label>
              <input
                type="text"
                placeholder="Course Title"
                value={formData.courseTitle}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    courseTitle: e.target.value,
                  }))
                }
                className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]"
              />
              <div className="mt-3">
                <button
                  className="primary-button w-full"
                  onClick={handleSaveTitle}
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==== Course Description Card ==== */}
      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold">
            Course Description
          </h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsDescriptionEditing(!isDescriptionEditing)}
          >
            {isDescriptionEditing ? "Cancel" : "Edit"}
          </button>
        </div>

        {!isDescriptionEditing ? (
          <div
            className="mt-3 text-[#696E6A] text-base space-y-5"
            dangerouslySetInnerHTML={{ __html: formData.courseDescription }}
          />
        ) : (
          <div className="mt-3">
            <label className="block text-sm text-secondary mb-1">
              Course Description
            </label>
            <ReactQuill
              theme="snow"
              value={formData.courseDescription}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, courseDescription: value }))
              }
              style={{ height: "160px", marginBottom: "60px" }}
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={handleSaveDescription}
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetails;
