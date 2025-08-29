"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";

import videoBtn2 from "../../public/video-btn-2.svg";
import {
  createPodcast,
  createVideo,
  uploadWithProgress,
} from "@/api/instructor/ApiService";

const STORAGE_KEY = "podcast-step-two";

const PoadcastSteptwo = ({ setStep }: any) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formReady, setFormReady] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    thumbnail: "",
    videoId: "",
    file: {
      url: "",
      type: "",
    },
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.steptwoData) {
        setFormData((prev) => ({
          ...prev,
          ...parsed.steptwoData,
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
      steptwoData: formData,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [formData]);

  const handleChange = (field: any) => (e: any) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSaveAndGo = async () => {
    const { title, description, file } = formData;
    const cleanRequirement = description.replace(/<(.|\n)*?>/g, "").trim();

    if (!title.trim() || !cleanRequirement || !file.url.trim()) {
      toast.error("Please fill all required fields before proceeding.");
      return;
    }

    const stepOneRaw = localStorage.getItem("podcast-step-one");
    const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

    const stepTwoRaw = localStorage.getItem("podcast-step-two");
    const stepTwo = stepTwoRaw ? JSON.parse(stepTwoRaw).steptwoData : {};

    const payload = {
      title: stepTwo?.title || "",
      description: stepTwo?.description || "",
      category: stepOne?.category || "",
      thumbnail:
        stepTwo?.file.type === "video"
          ? stepTwo?.thumbnail
          : "https://skillsouqb.s3.me-central-1.amazonaws.com/skillsouq/5974743-james-mckinven-kDKXL4fnvI4-unsplash.jpg",
      videoId: stepTwo?.videoId,
      file: {
        url: stepTwo?.file.url,
        type: stepTwo?.file.type,
      },
    };

    try {
      setLoading(true);
      const response = await createPodcast(payload);
      toast.success("Podcast created successfully!");
      localStorage.removeItem("podcast-step-two");
      localStorage.removeItem("podcast-step-one");
      router.push("/instructor/podcasts");
    } catch (error: any) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  const waitForThumbnail = async (url: string, retries = 10, delay = 2000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url;
      } catch {
        console.log("Thumbnail not ready yet, retrying...");
      }
      await new Promise((r) => setTimeout(r, delay));
    }
    throw new Error("Thumbnail not generated in time");
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);

      // Create asset in Bunny (works for both video & audio)
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;

      await uploadWithProgress(file, uploadUrl, (percent: any) => {
        console.log("Upload progress:", percent);
      });

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;

      let readyThumbnail = "";

      if (file.type.startsWith("video/")) {
        // Wait for thumbnail only for video
        readyThumbnail = await waitForThumbnail(thumbnailUrl);
      }

      setFormData((prev) => ({
        ...prev,
        file: {
          url: hlsUrl,
          type: file.type.startsWith("video/") ? "video" : "audio",
        },
        videoId,
        thumbnail: readyThumbnail,
      }));

      toast.success("File uploaded successfully!");
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Upload failed. Please try again.");
    } finally {
      e.target.value = "";
      setUploading(false);
    }
  };

  useEffect(() => {
    setFormReady(true);
  }, []);

  const handleBack = () => {
    setStep((prev: number) => prev - 1);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* Sidebar */}
        <div>
          <div className="hidden md:block">
            <h4 className="text-sm text-[#696E6A] font-semibold">
              Publish Podcast
            </h4>
            <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
              <button
                className="text-sm text-[#0F431F] font-bold block text-left"
                onClick={() =>
                  document
                    .getElementById("podcast-title")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Podcast Title
              </button>
              <button
                className="text-sm text-[#696E6A] block text-left"
                onClick={() =>
                  document
                    .getElementById("podcast-description")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Podcast Description
              </button>
              <button
                className="text-sm text-[#696E6A] block text-left"
                onClick={() =>
                  document
                    .getElementById("upload-audio-video")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Upload Audio/Video
              </button>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div>
          <section id="podcast-title">
            <div className="mb-6">
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                Add New Podcast
              </h3>
            </div>
          </section>

          <section id="podcast-title">
            <div>
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                Podcast Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={handleChange("title")}
                placeholder="Enter title here"
                className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:border-primary text-[#111111]"
              />
            </div>
          </section>

          <section id="podcast-description">
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                Podcast Description
              </label>
              {formReady && (
                <ReactQuill
                  theme="snow"
                  value={formData.description}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, description: value }))
                  }
                  style={{ height: "160px", marginBottom: "60px" }}
                />
              )}
            </div>
          </section>

          <section id="upload-audio-video">
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                Podcast Audio/Video
              </label>
              <div
                className="bg-[#F7F6F4] rounded-[10px] p-4 min-h-[200px] flex flex-col items-center justify-center mt-1"
                style={{
                  backgroundImage: formData.thumbnail
                    ? `url(${formData.thumbnail})`
                    : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Image src={videoBtn2} alt="Upload Btn" />
                <label className="outline-secondary-button bg-white cursor-pointer px-4 py-2 rounded-md mt-3">
                  {uploading ? "Uploading..." : "Upload Video/Audio"}
                  <input
                    type="file"
                    accept="video/*,audio/*"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>

                {/* Preview */}
                {formData.file.url && (
                  <div className="mt-4 w-full text-center">
                    {formData.file.type === "audio" && (
                      <audio
                        src={formData.file.url}
                        controls
                        className="w-full"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Navigation */}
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
              onClick={handleSaveAndGo}
            >
              {loading ? "Loading..." : "Done"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoadcastSteptwo;
