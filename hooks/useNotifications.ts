import { useState, useEffect, useCallback } from 'react';
import { 
  getNotificationsApi, 
  deleteNotificationsApi, 
  readNotificationsApi 
} from '@/api/user/ApiService';
import { 
  Notification, 
  NotificationsResponse, 
  NotificationFilters 
} from '@/types/common.types';

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadNotifications: Notification[];
  readNotifications: Notification[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  filters: NotificationFilters;
  setFilters: (filters: Partial<NotificationFilters>) => void;
  fetchNotifications: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  deleteMultipleNotifications: (notificationIds: string[]) => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markMultipleAsRead: (notificationIds: string[]) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

export const useNotifications = (): UseNotificationsReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [filters, setFiltersState] = useState<NotificationFilters>({
    page: 1,
    limit: 10,
  });

  const unreadNotifications = Array.isArray(notifications) ? notifications.filter(notification => !notification.read) : [];
  const readNotifications = Array.isArray(notifications) ? notifications.filter(notification => notification.read) : [];

  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getNotificationsApi(filters);
      const data: NotificationsResponse = response.data.data;
      
      setNotifications(data.data || []);
      setTotalCount(data.totalCount);
      setCurrentPage(data.currentPage + 1); // Convert from 0-based to 1-based
      setTotalPages(data.totalPages);
      setHasNextPage(data.hasNextPage);
      setHasPrevPage(data.hasPrevPage);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch notifications');
      console.error('Error fetching notifications:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const deleteNotification = useCallback(async (notificationId: string) => {
    try {
      await deleteNotificationsApi({ _ids: [notificationId] });
      setNotifications(prev => prev.filter(notification => notification._id !== notificationId));
      setTotalCount(prev => prev - 1);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete notification');
      console.error('Error deleting notification:', err);
    }
  }, []);

  const deleteMultipleNotifications = useCallback(async (notificationIds: string[]) => {
    try {
      await deleteNotificationsApi({ _ids: notificationIds });
      setNotifications(prev => prev.filter(notification => !notificationIds.includes(notification._id)));
      setTotalCount(prev => prev - notificationIds.length);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete notifications');
      console.error('Error deleting notifications:', err);
    }
  }, []);

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await readNotificationsApi({ _ids: [notificationId] });
      setNotifications(prev => 
        prev.map(notification => 
          notification._id === notificationId 
            ? { ...notification, read: true }
            : notification
        )
      );
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark notification as read');
      console.error('Error marking notification as read:', err);
    }
  }, []);

  const markMultipleAsRead = useCallback(async (notificationIds: string[]) => {
    try {
      await readNotificationsApi({ _ids: notificationIds });
      setNotifications(prev => 
        prev.map(notification => 
          notificationIds.includes(notification._id)
            ? { ...notification, read: true }
            : notification
        )
      );
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to mark notifications as read');
      console.error('Error marking notifications as read:', err);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    const unreadIds = Array.isArray(unreadNotifications) ? unreadNotifications.map(notification => notification._id) : [];
    if (unreadIds.length > 0) {
      await markMultipleAsRead(unreadIds);
    }
  }, [unreadNotifications, markMultipleAsRead]);

  const clearAllNotifications = useCallback(async () => {
    const allIds = Array.isArray(notifications) ? notifications.map(notification => notification._id) : [];
    if (allIds.length > 0) {
      await deleteMultipleNotifications(allIds);
    }
  }, [notifications, deleteMultipleNotifications]);

  const refreshNotifications = useCallback(async () => {
    await fetchNotifications();
  }, [fetchNotifications]);

  const setFilters = useCallback((newFilters: Partial<NotificationFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return {
    notifications,
    unreadNotifications,
    readNotifications,
    loading,
    error,
    totalCount,
    currentPage,
    totalPages,
    hasNextPage,
    hasPrevPage,
    filters,
    setFilters,
    fetchNotifications,
    deleteNotification,
    deleteMultipleNotifications,
    markAsRead,
    markMultipleAsRead,
    markAllAsRead,
    clearAllNotifications,
    refreshNotifications,
  };
};
