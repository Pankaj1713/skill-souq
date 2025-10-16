"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import useTranslation from "@/hooks/useTranslation";


import LoginImage from "../../app/assets/images/login-image.svg";
import { login, socialLogin } from "@/api/auth/ApiService";
import { useLocalSetItem } from "@/lib/localStorage";
import { useAppDispatch } from "@/store/store";
import { setLoginModal } from "@/store/slice/authSlice";
import { signInWithGoogle } from "@/lib/firebaseAuth";
import { initializeSocketConnection } from "@/lib/socketUtils";
import closeEye from "@/app/assets/images/closeEye.svg";
import openEye from "@/app/assets/images/openEye.svg";

type FormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
    const { t } = useTranslation();

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(true);
  const setItem = useLocalSetItem();
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();


  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      const response = await login({
        email: data.email,
        password: data.password,
      });

      const userDetails = {
        id: response.data.data._id,
        name: response.data.data.name,
        email: response.data.data.email,
        image: response.data.data.image,
        profileComplete: response.data.data.profileComplete,
      };

      setItem("userDetails", userDetails);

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
        
        // Initialize socket after successful login
        initializeSocketConnection(response.data.data.token, response.data.data?._id);
        
        dispatch(setLoginModal(true));
      } else {
        setItem("token-form", response.data.data.token);
        router.push("/onboarding");
      }

      toast.success(t('UPDATE.LOGIN.TOAST_SUCCESS'));
    } catch (error: any) {
      const message = error?.response?.data?.message || t('UPDATE.LOGIN.TOAST_ERROR');
      toast.error(message);
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const user = await signInWithGoogle();
      const payload = {
        email: user.email,
        name: user.displayName,
        type: "google",
        loginId: user.uid,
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
        
        // Initialize socket after successful Google login
        initializeSocketConnection(response.data.data.token, response.data.data?._id);
        
        dispatch(setLoginModal(true));
      } else {
        setItem("token-form", response.data.data.token);
        router.push("/onboarding");
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 relative h-64 lg:h-full">
        <div className="absolute top-8 lg:top-32 left-1/2 transform -translate-x-1/2 z-10">
          <div className="md:flex items-center gap-2 hidden">
            <Image src="/logo.svg" alt="Logo" width={50} height={50} />
            <span className="text-2xl lg:text-6xl font-bold text-black">
              {t('UPDATE.LOGIN.SKILLSOUQ')}
            </span>
          </div>
        </div>
        <Image
          src={LoginImage}
          alt="Girl with Book"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center items-center px-6 md:px-12 py-12">
        <div className="w-full max-w-xl">
          <h2 className="capitalize text-2xl md:text-3xl lg:text-4xl mb-8 leading-snug text-center font-pepi">
            {t('UPDATE.LOGIN.HEADING_ONE')} <br /> {t('UPDATE.LOGIN.HEADING_TWO')}
          </h2>

          <form
            className="px-0 sm:px-4 md:px-16"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm text-secondary mb-1"
              >
                {t('UPDATE.LOGIN.EMAIL')}
              </label>
              <input
                type="email"
                placeholder={t('UPDATE.LOGIN.EMAIL_PLACEHOLDER')}
                className={`w-full border ${
                  errors.email ? "focus:outline-none focus:ring-2 focus:ring-primary" : "border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                } text-[#696E6A] rounded-md px-4 py-3 mb-1`}
                {...register("email", {
                  required: t('UPDATE.LOGIN.EMAIL_VALIDATION'),
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: t('UPDATE.LOGIN.EMAIL_INVALID_VAIDATION'),
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>

            <div className="mb-8">
              <label
                htmlFor="password"
                className="block text-sm text-secondary mb-1"
              >
                {t('UPDATE.LOGIN.PASSWORD')}
              </label>
              <div className="relative flex items-center">
                <input
                  type={!showPassword ? "text" : "password"}
                  placeholder="********"
                  className={`w-full border ${
                    errors.password ? "focus:outline-none focus:ring-2 focus:ring-primary" : "border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                  } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary mb-1`}
                  {...register("password", {
                    required: t('UPDATE.LOGIN.PASSWORD_VALIDATION'),
                    // minLength: {
                    //   value: 8,
                    //   message: "Password must be at least 8 characters",
                    // },
                    // pattern: {
                    //   value:
                    //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                    //   message:
                    //     "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
                    // },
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-3 px-8 rounded-md hover:bg-green-950 transition text-lg"
            >
              {isLoading ? t('UPDATE.LOGIN.LOGGING_IN') : t('UPDATE.LOGIN.LOG_IN')}
            </button>
          </form>

          <div className="flex items-center my-6 px-0 sm:px-8 md:px-16">
            <div className="flex-grow border-t border-[#E5E5E5]"></div>
            <span className="mx-4 text-[#424242] text-md">or</span>
            <div className="flex-grow border-t border-[#E5E5E5]"></div>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <button
              className="border border-[#EEEEEE] rounded-md p-3 hover:bg-gray-100 transition bg-[#FAFAFA]"
              onClick={handleGoogleLogin}
            >
              <FcGoogle className="text-2xl sm:text-3xl" />
            </button>
            <button className="border border-[#EEEEEE] rounded-md p-3 hover:bg-gray-100 transition bg-[#FAFAFA]">
              <FaApple className="text-2xl sm:text-3xl" />
            </button>
          </div>

          <p className="text-center text-base text-[#696E6A]">
            {t('UPDATE.LOGIN.OWN_AN_ACCOUNT')}{" "}
            <Link
              href="/signup"
              className="text-primary font-semibold hover:underline"
            >
              {t('UPDATE.LOGIN.SIGN_UP')}
            </Link>
          </p>

          <p className="font-semibold text-base text-primary pt-8 text-center">
            <Link href="/forgot-password">{t('UPDATE.LOGIN.FORGOT_PASSWORD')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
