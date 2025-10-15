"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";

import SignupImage from "../../app/assets/images/signup-image.svg";
import { signUp, socialLogin } from "@/api/auth/ApiService";
import { useLocalSetItem } from "@/lib/localStorage";
import { signInWithGoogle } from "@/lib/firebaseAuth";
import { setLoginModal } from "@/store/slice/authSlice";
import { useAppDispatch } from "@/store/store";
import useTranslation from "@/hooks/useTranslation";

import closeEye from "@/app/assets/images/closeEye.svg";
import openEye from "@/app/assets/images/openEye.svg";

type FormData = {
  email: string;
  password: string;
  terms: boolean;
  referralCode?: string;
  hasInviteCode?: boolean;
};

export default function SignupPage() {
    const { t } = useTranslation();

  const router = useRouter();
  const dispatch = useAppDispatch();
  const setItem = useLocalSetItem();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasInviteCode, setHasInviteCode] = useState(false);
  const [inviteCodeFromUrl, setInviteCodeFromUrl] = useState("");
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  // Check for invite code in URL parameters
  useEffect(() => {
    const inviteCode = searchParams.get('Invitecode');
    if (inviteCode) {
      setInviteCodeFromUrl(inviteCode);
      setHasInviteCode(true);
      setValue('referralCode', inviteCode);
      setValue('hasInviteCode', true);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      const response = await signUp({
        email: data.email,
        password: data.password,
        referralCode: data.referralCode || "",
      });
      toast.success(t('UPDATE.SIGN_UP.TOAST_SUCCESS_SIGN'));
      // setItem("userDetails", {
      //   id: response.data.data._id,
      //   email: response.data.data.email,
      //   profileComplete: response.data.data.profileComplete,
      // });
      // setItem("token-form", response.data.data.token);
      router.push("/login");
    } catch (error: any) {
      const message = error?.response?.data?.message || t('UPDATE.SIGN_UP.TOAST_SIGNUP_FAILED');
      toast.error(message);
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      const user = await signInWithGoogle();
      console.log("User Info:", user);
      const payload = {
        email: user.email,
        type: "google",
        loginId: user.uid,
        name: user.displayName,
        image: user.photoURL,
      };
      const response = await socialLogin(payload);

      setItem("userDetails", {
        id: response.data.data?._id,
        name: response.data.data?.name,
        email: response.data.data?.email,
        profileComplete: response.data.data?.profileComplete,
      });

      if (response.data.data.profileComplete) {
        router.push("/");
        Cookies.set("token", response.data.data.token, {
          expires: 360,
          path: "/",
          sameSite: "Lax",
          secure: true,
        });
        setItem("auth-token", response.data.data.token);
        setItem("loggedIn", true);
        dispatch(setLoginModal(true));
      } else {
        setItem("token-form", response.data.data.token);
      }
    } catch (error) {
      console.log("Login failed", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-auto min-h-screen">
      {/* Left Section */}
      <div className="w-full md:w-1/2 relative h-64 lg:h-[100vh]">
        <div className="absolute top-8 lg:top-32 left-1/2 transform -translate-x-1/2 z-10">
          <div className="md:flex items-center gap-2 hidden">
            <Image src="/logo.svg" alt="Logo" width={50} height={50} />
            <span className="text-2xl lg:text-6xl font-bold text-black">
              {t('UPDATE.SIGN_UP.SKILLSOUQ')}
            </span>
          </div>
        </div>
        <Image
          src={SignupImage}
          alt="Girl with Book"
          className="w-full h-full object-cover hidden md:block"
        />
        <Image
          src={SignupImage}
          alt="Girl with Book"
          className="w-full h-64 object-cover md:hidden"
        />
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center items-center px-6 md:px-12 py-12 md:py-0">
        <div className="max-w-xl w-full">
          <h2 className="capitalize text-2xl md:text-4xl mb-8 leading-snug text-center font-pepi">
            {t('UPDATE.SIGN_UP.HEADING_ONE')} <br /> {t('UPDATE.SIGN_UP.HEADING_TWO')}
          </h2>

          <form
            className="px-0 sm:px-4 md:px-16"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {/* Email */}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm text-secondary mb-1"
              >
                {t('UPDATE.SIGN_UP.EMAIL')}
              </label>
              <input
                type="email"
                placeholder={t('UPDATE.SIGN_UP.EMAIL_PLACEHOLDER')}
                className={`w-full border ${
                  errors.email ? "focus:outline-none focus:ring-2 focus:ring-primary" : "border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary mb-1`}
                {...register("email", {
                  required: t('UPDATE.SIGN_UP.EMAIL_VALIDATION'),
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: t('UPDATE.SIGN_UP.EMAIL_INVALID_VAIDATION'),
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm text-secondary mb-1"
              >
                {t('UPDATE.SIGN_UP.PASSWORD')}
              </label>
              <div className="relative flex items-center">
                <input
                  type={!showPassword ? "text" : "password"}
                  placeholder="********"
                  className={`w-full border ${
                    errors.password ? "focus:outline-none focus:ring-2 focus:ring-primary" : "border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary mb-1`}
                  {...register("password", {
                    required: t('UPDATE.SIGN_UP.PASSWORD_VALIDATION'),
                    minLength: {
                      value: 8,
                      message: t('UPDATE.SIGN_UP.PASSWORD_LENGTH_VALIDATION'),
                    },
                    pattern: {
                      value:
                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                      message:
                        t('UPDATE.SIGN_UP.PASSWORD_UNIQUE_VALIDATION'),
                    },
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 text-gray-600"
                >
                  {showPassword ? (
                    <Image
                      src={closeEye}
                      alt={`close`}
                      width={24}
                      height={24}
                      priority
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <Image
                      src={openEye}
                      alt={`close`}
                      width={24}
                      height={24}
                      priority
                      onClick={() => setShowPassword(true)}
                    />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Invite Code Checkbox */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  id="hasInviteCode"
                  className="accent-[#D3F98B] w-5 h-5"
                  checked={hasInviteCode}
                  onChange={(e) => {
                    setHasInviteCode(e.target.checked);
                    setValue('hasInviteCode', e.target.checked);
                    if (!e.target.checked) {
                      setValue('referralCode', '');
                    }
                  }}
                />
                <label htmlFor="hasInviteCode" className="text-gray-600 text-sm">
                    {t('UPDATE.SIGN_UP.INVITATION')}
                </label>
              </div>
            </div>

            {/* Invite Code Input - Only show when checkbox is checked */}
            {hasInviteCode && (
              <div className="mb-4">
                <label
                  htmlFor="referralCode"
                  className="block text-sm text-secondary mb-1"
                >
                  {t('UPDATE.SIGN_UP.CODE')}
                </label>
                <input
                  type="text"
                  placeholder="Enter invitation code"
                  className={`w-full border ${
                    errors.referralCode ? "focus:outline-none focus:ring-2 focus:ring-primary" : "border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary mb-1`}
                  {...register("referralCode", {
                    required: hasInviteCode ? t('UPDATE.SIGN_UP.INVITATION_REQUIRED') : false,
                    minLength: {
                      value: 3,
                      message: t('UPDATE.SIGN_UP.INVITATION_CHARACTER'),
                    },
                  })}
                />
                {errors.referralCode && (
                  <p className="text-red-500 text-xs">{errors.referralCode.message}</p>
                )}
              </div>
            )}

            {/* Terms */}
            <div className="text-sm gap-2 mt-2 mb-8">
              <div className="flex items-center gap-2 mb-1">
                <input
                  type="checkbox"
                  id="terms"
                  className="accent-[#D3F98B] w-5 h-5"
                  {...register("terms", {
                    required: t('UPDATE.SIGN_UP.ACCEPT'),
                  })}
                />
                <label htmlFor="terms" className="text-gray-600 text-sm">
                  {t('UPDATE.SIGN_UP.TERMS_AND_CONDITIONS')}
                </label>
              </div>
              {errors.terms && (
                <p className="text-red-500 text-xs">{errors.terms.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-4 px-8 rounded-md hover:bg-green-950 transition text-lg"
            >
              {isLoading ? t('UPDATE.SIGN_UP.SIGNING_UP') : t('UPDATE.SIGN_UP.SIGN_UP')}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6 px-2 md:px-16">
            <div className="flex-grow border-t border-[#E5E5E5]"></div>
            <span className="mx-4 text-[#424242] text-md">or</span>
            <div className="flex-grow border-t border-[#E5E5E5]"></div>
          </div>

          {/* Social Buttons */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              className="border border-[#EEEEEE] rounded-md p-3 hover:bg-gray-100 transition bg-[#FAFAFA]"
              onClick={handleGoogleLogin}
            >
              <FcGoogle className="text-3xl" />
            </button>
            <button className="border border-[#EEEEEE] rounded-md p-3 hover:bg-gray-100 transition bg-[#FAFAFA]">
              <FaApple className="text-3xl" />
            </button>
          </div>

          {/* Bottom Link */}
          <p className="text-center text-base text-[#696E6A]">
            {t('UPDATE.SIGN_UP.NO_ACCOUNT')}{" "}
            <Link
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              {t('UPDATE.SIGN_UP.LOGIN')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
