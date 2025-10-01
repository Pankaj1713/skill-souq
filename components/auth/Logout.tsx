"use client";

import { logoutApi } from "@/api/auth/ApiService";
import React from "react";

const Logout = () => {
  const logout = async () => {
    try {
      const response = await logoutApi();
      if (response.status === 200) {
        clearStorageAndCookies();
        window.location.href = "/";
      } else {
        clearStorageAndCookies();
        window.location.href = "/";
      }
    } catch (error: any) {
      clearStorageAndCookies();
      window.location.href = "/";
    }
  };

  const clearStorageAndCookies = () => {
    // Clear localStorage
    localStorage.clear();

    // Clear cookies
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, `=;expires=${new Date(0).toUTCString()};path=/`);
    });
  };
  return (
    <button
      className="bg-[#0F431F] text-sm text-white p-[15px] w-full"
      onClick={logout}
    >
      Logout
    </button>
  );
};

export default Logout;
