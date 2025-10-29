"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import useTranslation from "@/hooks/useTranslation";

import { useLocalGetItem } from "@/lib/localStorage";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setProfileUpdate, setSidebarOpen } from "@/store/slice/authSlice";

const ProfileCard = () => {
    const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [email, setEmail] = useState("");
  const getItem = useLocalGetItem();

  const { profileUpdate } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const loggedIn: any = getItem("loggedIn") || false;
    if (loggedIn || profileUpdate) {
      const userDetails = (getItem("userDetails") as {
        name: string;
        email: string;
        image: string;
      }) || { name: "", email: "", image: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
      setEmail(userDetails.email);
      dispatch(setProfileUpdate(false));
    }
  }, [profileUpdate]);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="text-center border-b border-[#E5E5E5] p-4">
      <div>
        <div className="flex justify-center items-center">
          {image ? (
            <img
              src={image}
              alt="User Profile"
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-semibold">
              {getInitial(fullName)}
            </div>
          )}
        </div>
        <h4 className="text-18px text-[#111111] font-medium mt-2">
          {fullName}
        </h4>
        <p className="text-[13px] text-[#111111] mt-1">{email}</p>
      </div>
      <div className="mt-4">
        <Link
          href="/edit-profile"
          className="border border-[#0F431F] p-[10px] text-[#0F431F] text-sm font-bold rounded-[5px] block w-full  hover:border-black hover:text-black transition-colors duration-300"
          onClick={() => dispatch(setSidebarOpen(false))}
        >
          {t('UPDATE.AUTH_PROFILE_CARD.EDIT_PROFILE')}
        </Link>
      </div>
      <div className="w-full block lg:hidden mt-4">
        <button className="bg-[#0F431F] hidden lg:block text-sm text-white p-[15px] w-full">
          {t('UPDATE.AUTH_PROFILE_CARD.LOGOUT')}
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
