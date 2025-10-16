"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import moment from "moment";
import useTranslation from "@/hooks/useTranslation";

import { getWatchHistoryApi, deleteWatchHistoryApi } from "@/api/user/ApiService";
import BackButtton from "@/components/auth/BackButtton";
import emptyImage from "@/app/assets/images/empty.svg";

interface WatchHistoryItem {
  _id: string;
  course: {
    _id: string;
    title: string;
    courseImages: string[];
    instructor: {
      name: string;
      image?: string;
    };
    section: Array<{
      title: string;
      syllabus: Array<{
        title: string;
        duration: number;
        thumbnail: string;
        videoUrl: string;
      }>;
    }>;
    slug: string;
  };
  sectionIndex: number;
  syllabusIndex: number;
  watchPercentage: number;
  watchedDuration: number;
  completedAt: string;
  createdAt: string;
  updatedAt: string;
}

const WatchedHistoryPage = () => {
  const { t } = useTranslation();

  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [watchHistory, setWatchHistory] = useState<WatchHistoryItem[]>([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchWatchHistory = async () => {
    try {
      setLoading(true);
      const response = await getWatchHistoryApi();
      setWatchHistory(response.data.data || []);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t("UPDATE.PROFILE_WATCHED_HISTORY_PAGE.FAILED_TO_FETCH_WATCH_HISTORY"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchHistory();
  }, []);

  const handleSelectItem = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === watchHistory.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(watchHistory.map(item => item._id));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedItems.length === 0) {
      toast.error(t("UPDATE.PROFILE_WATCHED_HISTORY_PAGE.PLEASE_SELECT_AN_ITEM"));
      return;
    }

    try {
      setIsDeleting(true);
      await deleteWatchHistoryApi({ _ids: selectedItems });
      toast.success(t("UPDATE.PROFILE_WATCHED_HISTORY_PAGE.WATCH_HISTORY_DELETED_SUCCESSFULLY"));
      setSelectedItems([]);
      setIsSelectionMode(false);
      await fetchWatchHistory();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t("UPDATE.PROFILE_WATCHED_HISTORY_PAGE.FAILED_TO_DELETE_WATCH_HISTORY"));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleContinueVideo = (item: WatchHistoryItem) => {
    router.push(`/my-course/${item.course._id}`);
  };

  const getLastWatchedVideo = (item: WatchHistoryItem) => {
    const section = item.course.section[item.sectionIndex];
    if (section && section.syllabus[item.syllabusIndex]) {
      return section.syllabus[item.syllabusIndex];
    }
    return null;
  };

  const formatDuration = (duration: number) => {
    if (duration < 60) {
      return `${Math.round(duration)} seconds`;
    }
    return `${Math.round(duration / 60)} minutes`;
  };

  const formatProgress = (percentage: number) => {
    return `${Math.round(percentage)}%`;
  };

  if (loading) {
    return (
      <div>
        <div className="w-full hidden sm:block flex flex-row justify-between items-center mb-6 mt-4">
          <h2 className="capitalize text-2xl text-[#111111] font-medium font-pep">
            {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.WATCHED_HISTORY')}
          </h2>
        </div>
        <BackButtton title="Watched History" />
        <div className="space-y-4">
          {Array(3).fill(null).map((_, i) => (
            <div key={i} className="border border-[#D6DCD8] rounded-[10px] p-4 animate-pulse">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full h-[200px] sm:w-[87px] sm:h-[87px] bg-gray-200 rounded-[10px]"></div>
                <div className="sm:flex-1">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header with parallel Select button */}
      <div className="w-full flex flex-row justify-between items-center mb-6 mt-4">
        <h2 className="capitalize text-2xl text-[#111111] font-medium font-pep">
          {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.WATCHED_HISTORY')}
        </h2>
        {!isSelectionMode && (
          <button
            onClick={() => setIsSelectionMode(true)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.SELECT')}
          </button>
        )}
      </div>
      <BackButtton title="Watched History" />

      {/* Action Bar - Only show when in selection mode */}
      {isSelectionMode && (
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-[#696E6A]">
            {selectedItems.length} {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.SELECTED')}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSelectAll}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              {selectedItems.length === watchHistory.length ? t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.DESELECT_ALL') : t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.SELECT_ALL')}
            </button>
            <button
              onClick={handleDeleteSelected}
              disabled={selectedItems.length === 0 || isDeleting}
              className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDeleting ? t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.DELETING') : t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.DELETE')}
            </button>
            <button
              onClick={() => {
                setIsSelectionMode(false);
                setSelectedItems([]);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.CANCEEL')}
            </button>
          </div>
        </div>
      )}

      {/* Watch History List */}
      <div className="space-y-2">
        {watchHistory.map((item) => {
          const lastVideo = getLastWatchedVideo(item);
          const isSelected = selectedItems.includes(item._id);

          return (
            <div
              key={item._id}
              className={`border rounded-[10px] p-4 ${
                isSelected ? "border-[#0F431F] bg-[#ECF0ED]" : "border-[#D6DCD8]"
              }`}
            >
              <div className="flex relative">
                <div className="flex flex-1 flex-col sm:flex-row gap-4">
                  <div>
                    <img
                      className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]"
                      src={item.course.courseImages[0] || "/hero-image.png"}
                      alt={item.course.title}
                      width={87}
                      height={87}
                    />
                  </div>
                  <div className="sm:flex-1">
                    <div>
                      <h5 className="text-[18px] text-[#111111] font-semibold">
                        {item.course.title}
                      </h5>
                      <p className="text-sm text-[#696E6A] mt-2">
                        {item.course.instructor.name}
                      </p>
                    </div>
                    <p className="text-sm text-[#696E6A] mt-3">
                      {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.COURSE')} • {formatProgress(item.watchPercentage)} {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.COMPLETED')}
                    </p>
                  </div>
                </div>
                {isSelectionMode && (
                  <div className="absolute top-4 right-4 sm:static z-10">
                    <div className="pr-4">
                      <label className="custom-check">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectItem(item._id)}
                        />
                        <span className="checkmark"></span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {!isSelectionMode && lastVideo && (
                <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="text-center sm:text-start">
                      <h5 className="text-[18px] text-[#111111] font-medium">
                        {lastVideo.title}
                      </h5>
                      <p className="text-sm text-[#696E6A] mt-1">
                        Video ({formatDuration(lastVideo.duration)})
                      </p>
                    </div>
                    <button
                      onClick={() => handleContinueVideo(item)}
                      className="primary-button w-full md:w-auto"
                    >
                      {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.CONTINUE_VIDEO')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {!loading && watchHistory.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t('UPDATE.PROFILE_WATCHED_HISTORY_PAGE.NO_DATA_FOUND')}
          </h1>
        </div>
      )}
    </div>
  );
};

export default WatchedHistoryPage;
