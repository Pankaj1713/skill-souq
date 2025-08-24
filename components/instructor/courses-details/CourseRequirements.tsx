"use client";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const CourseRequirements = ({ courseDetails }: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    requiredSkills: "",
  });

  useEffect(() => {
    setFormData({
      requiredSkills: courseDetails?.requiredSkills || "",
    });
  }, [courseDetails]);

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        Requirements
      </h4>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold">Requirements</h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit"}
          </button>
        </div>

        {!isEditing ? (
          <div
            className="mt-3 text-[#696E6A] text-base space-y-4"
            dangerouslySetInnerHTML={{ __html: formData.requiredSkills }}
          />
        ) : (
          <div className="mt-3">
            <label className="block text-sm text-secondary mb-1">
              Requirements
            </label>
            <ReactQuill
              theme="snow"
              value={formData.requiredSkills}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, requiredSkills: value }))
              }
              style={{ height: "200px", marginBottom: "60px" }}
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={() => setIsEditing(false)} // here you can call API to save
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

export default CourseRequirements;
