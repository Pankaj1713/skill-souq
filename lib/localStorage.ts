"use client";

export const useLocalSetItem = () => {
  const setItem = <T>(key: string, value: T) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // console.error(`Error setting item "${key}" in localStorage:`, error);
    }
  };
  return setItem;
};

export const useLocalGetItem = () => {
  const getItem = <T>(key: string): T | null => {
    if (typeof window === "undefined") return null;
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch (error) {
      // console.error(`Error getting item "${key}" from localStorage:`, error);
      return null;
    }
  };
  return getItem;
};

export const useLocalRemoveItem = () => {
  const removeItem = (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      // console.error(`Error removing item "${key}" from localStorage:`, error);
    }
  };
  return removeItem;
};
