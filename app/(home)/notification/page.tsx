"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import deleteIcon from "../../../public/delete-icon.svg";
import useTranslation from "@/hooks/useTranslation";
import { useNotifications } from "@/hooks/useNotifications";
import emptyImage from "@/app/assets/images/empty.svg";
import NotificationSkeleton from "@/components/loader/NotificationSkeleton";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

const page = () => {
  const { t } = useTranslation();
  const {
    notifications,
    unreadNotifications,
    readNotifications,
    loading,
    error,
    filters,
    setFilters,
    deleteNotification,
    markAsRead,
    markAllAsRead,
    clearAllNotifications,
    refreshNotifications,
  } = useNotifications();

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filter notifications based on active filter
  const getFilteredNotifications = () => {
    let filtered = notifications;

    if (activeFilter === "unread") {
      filtered = unreadNotifications;
    } else if (activeFilter === "read") {
      filtered = readNotifications;
    } else if (activeFilter === "coins") {
      filtered = Array.isArray(notifications)
        ? notifications.filter((n) => n.type === "coins_earned")
        : [];
    }

    if (searchQuery) {
      filtered = Array.isArray(filtered)
        ? filtered.filter(
            (notification) =>
              notification.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              notification.message
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
          )
        : [];
    }

    return filtered;
  };

  const filteredNotifications = getFilteredNotifications();

  // Handle filter change
  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    if (filter === "unread") {
      setFilters({ type: "unread" });
    } else if (filter === "read") {
      setFilters({ type: "read" });
    } else {
      setFilters({ type: undefined });
    }
  };

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilters({ search: query });
  };

  // Handle delete notification
  const handleDeleteNotification = async (notificationId: string) => {
    await deleteNotification(notificationId);
  };

  // Handle mark as read
  const handleMarkAsRead = async (notificationId: string) => {
    await markAsRead(notificationId);
  };

  // Handle mark all as read
  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
  };

  // Handle clear all notifications
  const handleClearAll = async () => {
    await clearAllNotifications();
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Get notification type display name
  const getNotificationTypeDisplay = (type: string) => {
    const typeMap: { [key: string]: string } = {
      coins_earned: "💰 Coins Earned",
      like: t("UPDATE.NOTIFICATION_PAGE.LIKES"),
      review: t("UPDATE.NOTIFICATION_PAGE.REVIEWS"),
      course_published: t("UPDATE.NOTIFICATION_PAGE.COURSE_PUBLISHED"),
      course_purchased: t("UPDATE.NOTIFICATION_PAGE.COURSE_PURCHASED"),
      other: "Other",
    };
    return typeMap[type] || "Other";
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20 lg:my-24 lg:w-[650px] min-h-[80vh]">
      {/* Header */}
      <div className="flex space-x-3">
        <div className="flex-1">
          <h4 className="text-[24px] font-medium">
            {t("UPDATE.NOTIFICATION_PAGE.NOTIFICATION")}
          </h4>
        </div>
        <div>
          <button
            onClick={handleClearAll}
            className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black"
          >
            {t("UPDATE.NOTIFICATION_PAGE.CLEAR_ALL")}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {/* <div className="mt-4">
        <input
          type="text"
          placeholder="Search notifications..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent"
        />
      </div> */}

      {/* Filter Buttons */}
      <div className="overflow-x-auto">
        <div className="mt-4 space-x-2 rtl:space-x-reverse w-[600px]">
          <button
            onClick={() => handleFilterChange("all")}
            className={`rounded border px-4 py-0.5 font-semibold transition-colors duration-300 ${
              activeFilter === "all"
                ? "border-[#0F431F] bg-[#0F431F] text-white hover:bg-primary/90"
                : "border-[#0F431F] text-[#0F431F] hover:border-black hover:text-black"
            }`}
          >
            {t("UPDATE.NOTIFICATION_PAGE.ALL")}
          </button>
          <button
            onClick={() => handleFilterChange("unread")}
            className={`rounded border px-4 py-0.5 font-semibold transition-colors duration-300 ${
              activeFilter === "unread"
                ? "border-[#0F431F] bg-[#0F431F] text-white hover:bg-primary/90"
                : "border-[#0F431F] text-[#0F431F] hover:border-black hover:text-black"
            }`}
          >
            Unread ({unreadNotifications.length})
          </button>
          <button
            onClick={() => handleFilterChange("read")}
            className={`rounded border px-4 py-0.5 font-semibold transition-colors duration-300 ${
              activeFilter === "read"
                ? "border-[#0F431F] bg-[#0F431F] text-white hover:bg-primary/90"
                : "border-[#0F431F] text-[#0F431F] hover:border-black hover:text-black"
            }`}
          >
            Read ({readNotifications.length})
          </button>
          {/* <button 
            onClick={() => handleFilterChange('coins')}
            className={`rounded border px-4 py-0.5 font-semibold transition-colors duration-300 ${
              activeFilter === 'coins' 
                ? 'border-[#0F431F] bg-[#0F431F] text-white hover:bg-primary/90' 
                : 'border-[#0F431F] text-[#0F431F] hover:border-black hover:text-black'
            }`}
          >
            Coins ({Array.isArray(notifications) ? notifications.filter(n => n.type === 'coins_earned').length : 0})
          </button> */}
        </div>
      </div>

      {/* Loading State */}
      {loading && <NotificationSkeleton count={5} />}

      {/* Unread Notifications Section */}
      {unreadNotifications.length > 0 && activeFilter !== "read" && (
        <>
          <div className="flex space-x-3 mt-6">
            <div className="flex-1">
              <h4 className="text-lg font-bold mb-4">
                {t("UPDATE.NOTIFICATION_PAGE.UNREAD_NOTIFICATION")} (
                {unreadNotifications.length})
              </h4>
            </div>
            <div>
              <button
                onClick={handleMarkAllAsRead}
                className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black"
              >
                {t("UPDATE.NOTIFICATION_PAGE.MARK_ALL_AS_READ")}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {unreadNotifications.map((notification) => (
              <div
                key={notification._id}
                className="flex border rounded-[12px] p-[20px] items-center gap-3 bg-blue-50 border-blue-200"
              >
                <div className="flex-1 space-y-2">
                  <h6 className="text-base text-[#111111] font-semibold">
                    {notification.title}
                  </h6>
                  <p className="text-sm text-[#696E6A] font-semibold">
                    {notification.message}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-[#696E6A]">
                      {formatDate(notification.createdAt)}
                    </span>
                    <span className="text-[12px] text-[#0F431F] bg-[#0F431F]/10 px-2 py-1 rounded capitalize">
                      {notification.type}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {/* <button 
                    onClick={() => handleMarkAsRead(notification._id)}
                    className="w-8 h-8 rounded-full inline-flex justify-center items-center transition-colors duration-300 hover:bg-green-200 text-green-600"
                    title="Mark as read"
                  >
                    ✓
                  </button> */}
                  <button
                    onClick={() => handleDeleteNotification(notification._id)}
                    className="w-8 h-8 rounded-full inline-flex justify-center items-center transition-colors duration-300 hover:bg-red-200"
                    title="Delete notification"
                  >
                    <Image src={deleteIcon} alt="Delete Icon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Read Notifications Section */}
      {readNotifications.length > 0 && activeFilter !== "unread" && (
        <>
          <div className="flex space-x-3 mb-3 mt-6">
            <div className="flex-1">
              <h4 className="text-lg font-bold mb-1">
                {t("UPDATE.NOTIFICATION_PAGE.PREVIOUS_NOTIFICATION")} (
                {readNotifications.length})
              </h4>
            </div>
          </div>

          <div className="space-y-4">
            {readNotifications.map((notification) => (
              <div
                key={notification._id}
                className="flex border rounded-[12px] p-[20px] items-center gap-3 opacity-75"
              >
                <div className="flex-1 space-y-2">
                  <h6 className="text-base text-[#111111] font-semibold">
                    {notification.title}
                  </h6>
                  <p className="text-sm text-[#696E6A] font-semibold">
                    {notification.message}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-[#696E6A]">
                      {formatDate(notification.createdAt)}
                    </span>
                    <span className="text-[12px] text-[#696E6A] bg-gray-100 px-2 py-1 rounded">
                      {getNotificationTypeDisplay(notification.type)}
                    </span>
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => handleDeleteNotification(notification._id)}
                    className="w-8 h-8 rounded-full inline-flex justify-center items-center transition-colors duration-300 hover:bg-red-200"
                    title="Delete notification"
                  >
                    <Image src={deleteIcon} alt="Delete Icon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {!loading && filteredNotifications.length === 0 && (
           <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
           <Image src={emptyImage} alt="empty" width={164} height={160} />
           <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
             {t('UPDATE.MY_COURSES_MY_COURSES.NO_DATA_FOUND')}
           </h1>
         </div>
      )}
      </div>
    </ProtectedRoute>
  );
};

export default page;
