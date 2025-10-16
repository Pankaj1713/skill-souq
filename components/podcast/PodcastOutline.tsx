"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Hls from "hls.js";
import { toast } from "sonner";
import videoBtn2 from "../../public/video-btn-2.svg";
import useTranslation from "@/hooks/useTranslation";

import {
  createVideo,
  uploadWithProgress,
  updatePodcastDetails,
} from "@/api/instructor/ApiService";

type PodcastOutlineProps = {
  formData: any;
  setFormData: (updater: any) => void;
};

const PodcastOutline = ({ formData, setFormData }: PodcastOutlineProps) => {
  const { t } = useTranslation();

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isEditingMedia, setIsEditingMedia] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const waitForThumbnail = async (url: string, retries = 10, delay = 2000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url;
      } catch {}
      await new Promise((r) => setTimeout(r, delay));
    }
    return "";
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos/${videoId}`;
      await uploadWithProgress(file, uploadUrl, () => {});

      const hlsUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${process.env.NEXT_PUBLIC_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg?thumb=0`;
      let readyThumbnail = "";
      if (file.type.startsWith("video/")) {
        readyThumbnail = await waitForThumbnail(thumbnailUrl);
      }

      setFormData((prev: any) => ({
        ...prev,
        videoId,
        thumbnail: file.type.startsWith("video/")
          ? readyThumbnail
          : prev.thumbnail,
        file: {
          url: hlsUrl,
          type: file.type.startsWith("video/") ? "video" : "audio",
        },
      }));

      toast.success(t("UPDATE.PODCAST_OUTLINE.FILE_UPLPOADED_SUCCESSFULLY"));
    } catch (err) {
      console.error(err);
      toast.error(t("UPDATE.PODCAST_OUTLINE.FAILED_UPLOAD"));
    } finally {
      e.target.value = "";
      setUploading(false);
    }
  };

  // Setup audio HLS playback when file is audio
  useEffect(() => {
    const isAudio = formData?.file?.type === "audio";
    const url = formData?.file?.url as string | undefined;
    if (!audioRef.current || !isAudio || !url) return;

    let hlsInstance: Hls | null = null;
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
      audioRef.current.src = url;
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.src = url;
      audioRef.current.play().catch(() => {});
    }

    return () => {
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }
    };
  }, [formData?.file?.url, formData?.file?.type]);

  const handleSave = async () => {
    if (!formData?.podcastId) {
      toast.error(t("UPDATE.PODCAST_OUTLINE.MISSING_PODCAST_ID"));
      return;
    }
    if (!formData?.file?.url || !formData?.file?.type) {
      toast.error(t("UPDATE.PODCAST_OUTLINE.PLEASE_UPLOAD_AUDIO_VIDEO_FIRST"));
      return;
    }
    try {
      setSaving(true);
      await updatePodcastDetails(formData);
      toast.success(t("UPDATE.PODCAST_OUTLINE.PODCAST_MEDIA_UPDATED"));
      setIsEditingMedia(false);
    } catch (err) {
      console.error(err);
      toast.error(t("UPDATE.PODCAST_OUTLINE.FAILED_TO_SAVE"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        {t("UPDATE.PODCAST_OUTLINE.PODCAST_OUTLINE")}
      </h4>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <div>
            <h5 className="text-lg text-[#111111] font-semibold">
              {t("UPDATE.PODCAST_OUTLINE.PODCAST_VEDIO")}
            </h5>
          </div>
          <div>
            <button
              type="button"
              className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
              onClick={() => setIsEditingMedia((prev) => !prev)}
              disabled={uploading || saving}
            >
              {isEditingMedia ? t("UPDATE.PODCAST_OUTLINE.CANCEL") : t("UPDATE.PODCAST_OUTLINE.EDIT")}
            </button>
          </div>
        </div>

        <div className="mt-5">
          <label className="text-sm font-bold text-[#111111] mb-2 block">
            {t("UPDATE.PODCAST_OUTLINE.PODCAST_AUDIO_VIDEO")}
          </label>
          <div
            className="bg-[#F7F6F4] rounded-[10px] p-4 min-h-[200px] flex flex-col items-center justify-center mt-1"
            style={{
              backgroundImage: formData?.thumbnail
                ? `url(${formData.thumbnail})`
                : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {isEditingMedia && <Image src={videoBtn2} alt="Upload Btn" />}
            {isEditingMedia && (
              <label className="outline-secondary-button bg-white cursor-pointer px-4 py-2 rounded-md mt-3">
                {uploading ? t("UPDATE.PODCAST_OUTLINE.UPLOADING") : t("UPDATE.PODCAST_OUTLINE.UPLOAD_VEDIO_AUDIO")}
                <input
                  type="file"
                  accept="video/*,audio/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>
            )}

            {formData?.file?.url && formData?.file?.type === "audio" && (
              <div className="mt-4 w-full text-center">
                <audio
                  ref={audioRef}
                  controls
                  autoPlay
                  playsInline
                  className="w-full"
                />
              </div>
            )}
          </div>
          {isEditingMedia && (
            <div className="mt-3">
              <button
                type="button"
                className="primary-button w-full"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? t("UPDATE.PODCAST_OUTLINE.SAVING") : t("UPDATE.PODCAST_OUTLINE.SAVE")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PodcastOutline;
