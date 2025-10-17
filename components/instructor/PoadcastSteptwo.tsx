"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Hls from "hls.js";
import useTranslation from "@/hooks/useTranslation";


const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "quill/dist/quill.snow.css";

import videoBtn2 from "../../public/video-btn-2.svg";
import {
  createPodcast,
  createVideo,
  uploadWithProgress,
} from "@/api/instructor/ApiService";



const PoadcastSteptwo = ({ setStep }: any) => {
    const { t } = useTranslation();
    const STORAGE_KEY = "podcast-step-two";

const stripHtmlToText = (html: string) =>
  html.replace(/<(.|\n)*?>/g, "").trim();

const schema = yup.object({
  title: yup.string().trim().required(t('UPDATE.PODCAST_STEP_TWO.TITLE_IS_REQUIRED')),
  description: yup
    .string()
    .transform((value) => stripHtmlToText(value || ""))
    .test(t('UPDATE.PODCAST_STEP_TWO.NON_EMPTY'), t('UPDATE.PODCAST_STEP_TWO.DESCRIPTION_IS_REQUIRED'), (value) => {
      return typeof value === "string" && value.trim().length > 0;
    }),
  thumbnail: yup.string().optional(),
  videoId: yup.string().optional(),
  file: yup
    .object({
      url: yup.string().trim().required(t('UPDATE.PODCAST_STEP_TWO.PLEASE_UPLOAD_AUDIO_VIDEO')),
      type: yup.string().oneOf(["video", "audio"]).required(),
    })
    .required(),
});

type PodcastFormValues = yup.InferType<typeof schema>;

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formReady, setFormReady] = useState(false);
  const [uploading, setUploading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeSection, setActiveSection] = useState("podcast-title");
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<PodcastFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      thumbnail: "",
      videoId: "",
      file: { url: "", type: "" as any },
    },
  });

  const watched = watch();

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.steptwoData) {
        reset({
          title: parsed.steptwoData.title || "",
          description: parsed.steptwoData.description || "",
          thumbnail: parsed.steptwoData.thumbnail || "",
          videoId: parsed.steptwoData.videoId || "",
          file: parsed.steptwoData.file || { url: "", type: "" },
        });
      }
    }
  }, [reset]);

  // Save to localStorage on every change
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    const updated = {
      ...parsed,
      steptwoData: watched,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [watched]);

  const handleSaveAndGo = handleSubmit(async (data) => {
    const stepOneRaw = localStorage.getItem("podcast-step-one");
    const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

    const payload = {
      title: data.title || "",
      description: data.description || "",
      category: stepOne?.category || "",
      thumbnail:
        data.file.type === "video"
          ? data.thumbnail
          : "https://skillsouqb.s3.me-central-1.amazonaws.com/skillsouq/5974743-james-mckinven-kDKXL4fnvI4-unsplash.jpg",
      videoId: data.videoId,
      file: {
        url: data.file.url,
        type: data.file.type,
      },
      status: "pending",
    };

    try {
      setLoading(true);
      await createPodcast(payload);
      toast.success("Podcast created successfully!");
      localStorage.removeItem("podcast-step-two");
      localStorage.removeItem("podcast-step-one");
      router.push("/instructor/podcasts");
    } catch (error: any) {
      console.log(error);
      toast.error(error?.response?.data?.message || t('UPDATE.PODCAST_STEP_TWO.SOMETHING_WENT_WRONG'));
      setLoading(false);
    }
  });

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

      setValue(
        "file",
        {
          url: hlsUrl,
          type: file.type.startsWith("video/") ? "video" : "audio",
        },
        { shouldValidate: true, shouldDirty: true }
      );
      setValue("videoId", videoId, { shouldDirty: true });
      setValue("thumbnail", readyThumbnail, { shouldDirty: true });

      toast.success(t('UPDATE.PODCAST_STEP_TWO.FILE_UPLPOADED_SUCCESSFULLY'));
      // Attempt autoplay for audio immediately after successful upload
      if (!file.type.startsWith("video/") && audioRef.current) {
        // Give the audio element a moment to receive the new src
        setTimeout(() => {
          audioRef.current?.play().catch(() => {});
        }, 200);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error(t('UPDATE.PODCAST_STEP_TWO.UPLOAD_FAILED'));
    } finally {
      e.target.value = "";
      setUploading(false);
    }
  };

  useEffect(() => {
    setFormReady(true);
  }, []);

  // Initialize HLS for audio playback when using HLS playlist URLs
  useEffect(() => {
    const file = watch("file");
    const url = file?.url as string | undefined;
    const type = file?.type as string | undefined;

    if (!audioRef.current || !url || type !== "audio") return;

    let hlsInstance: Hls | null = null;

    // Clear any previous src to avoid double-loading
    audioRef.current.src = "";

    if (Hls.isSupported()) {
      hlsInstance = new Hls({ enableWorker: true });
      hlsInstance.attachMedia(audioRef.current);
      hlsInstance.on(Hls.Events.MEDIA_ATTACHED, () => {
        hlsInstance?.loadSource(url);
      });
      hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
        audioRef.current?.play().catch(() => {});
      });
    } else if (audioRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari: native HLS support
      audioRef.current.src = url;
      audioRef.current.play().catch(() => {});
    } else {
      // Fallback: try setting src directly
      audioRef.current.src = url;
      audioRef.current.play().catch(() => {});
    }

    return () => {
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watch("file")]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
  };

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
              {t('UPDATE.PODCAST_STEP_TWO.PUBLISH_PODCAST')}
            </h4>
            <div className="text-[#DCE3DD] border-s border-s-[#DCE3DD] ps-2 mt-3 space-y-2">
              <button
                className={`text-sm block text-start ${
                  activeSection === "podcast-title"
                    ? "text-[#0F431F] font-bold"
                    : "text-[#696E6A]"
                }`}
                onClick={() => scrollToSection("podcast-title")}
              >
                {t('UPDATE.PODCAST_STEP_TWO.PODCAST_TITLE')}
              </button>
              <button
                className={`text-sm block text-start ${
                  activeSection === "podcast-description"
                    ? "text-[#0F431F] font-bold"
                    : "text-[#696E6A]"
                }`}
                onClick={() => scrollToSection("podcast-description")}
              >
                {t('UPDATE.PODCAST_STEP_TWO.PODCAST_DESCRIPTION')}
              </button>
              <button
                className={`text-sm block text-start ${
                  activeSection === "upload-audio-video"
                    ? "text-[#0F431F] font-bold"
                    : "text-[#696E6A]"
                }`}
                onClick={() => scrollToSection("upload-audio-video")}
              >
                {t('UPDATE.PODCAST_STEP_TWO.UPLOAD_AUDIO')}
              </button>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div>
          <section id="podcast-header">
            <div className="mb-6">
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                {t('UPDATE.PODCAST_STEP_TWO.ADD_NEW_PODCAST')}
              </h3>
            </div>
          </section>

          <section id="podcast-title">
            <div>
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                {t('UPDATE.PODCAST_STEP_TWO.PODCAST_TITLE')}
              </label>
              <input
                type="text"
                placeholder={t('UPDATE.PODCAST_STEP_TWO.ENTER_TITLE_HERE')}
                className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary text-[#111111]"
                {...register("title")}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.title.message as string}
                </p>
              )}
            </div>
          </section>

          <section id="podcast-description">
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                {t('UPDATE.PODCAST_STEP_TWO.PODCAST_DESCRIPTION')}
              </label>
              {formReady && (
                <ReactQuill
                  theme="snow"
                  value={watch("description")}
                  onChange={(value) =>
                    setValue("description", value, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                  style={{ height: "160px", marginBottom: "60px" }}
                />
              )}
              {errors.description && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.description.message as string}
                </p>
              )}
            </div>
          </section>

          <section id="upload-audio-video">
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">
                {t('UPDATE.PODCAST_STEP_TWO.PODCAST_AUDIO_VIDEO')}
              </label>
              <div
                className="bg-[#F7F6F4] rounded-[10px] p-4 min-h-[200px] flex flex-col items-center justify-center mt-1"
                style={{
                  backgroundImage: watch("thumbnail")
                    ? `url(${watch("thumbnail")})`
                    : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Image src={videoBtn2} alt="Upload Btn" />
                <label className="outline-secondary-button bg-white cursor-pointer px-4 py-2 rounded-md mt-3">
                  {uploading ? t('UPDATE.PODCAST_STEP_TWO.UPLOADING') : t('UPDATE.PODCAST_STEP_TWO.UPLOAD_AUDIO')}
                  <input
                    type="file"
                    accept="video/*,audio/*"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>
                {errors.file?.url && (
                  <p className="mt-2 text-xs text-red-600 text-center">
                    {errors.file.url.message as string}
                  </p>
                )}

                {/* Preview */}
                {watch("file")?.url && (
                  <div className="mt-4 w-full text-center">
                    {watch("file")?.type === "audio" && (
                      <audio
                        ref={audioRef}
                        controls
                        autoPlay
                        playsInline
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
              {t('UPDATE.PODCAST_STEP_TWO.BACK')}
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={handleSaveAndGo}
            >
              {loading ? t('UPDATE.PODCAST_STEP_TWO.LOADING') : t('UPDATE.PODCAST_STEP_TWO.DONE')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoadcastSteptwo;
