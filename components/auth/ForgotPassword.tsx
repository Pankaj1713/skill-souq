// pages/onboarding-step-1.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import axios from "axios";

import SmileEmoji from "../../app/assets/images/smile-emoji.svg";
import Helix from "../../app/assets/images/helix.svg";
import Star from "../../app/assets/images/star.svg";
import Lines from "../../app/assets/images/lines.svg";
import LoginSuccessful from "../../app/assets/images/loginSuccessful.svg";
import closeEye from "../../app/assets/images/closeEye.svg";
import openEye from "../../app/assets/images/openEye.svg";
import {
  forgotPassword,
  resendEmail,
  verifyEmail,
} from "@/api/auth/ApiService";
import { toast } from "sonner";

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
}

export default function ForgotPassword() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [otp, setOtp] = useState<string[]>(new Array(4).fill(""));
  const inputRefs = useRef<HTMLInputElement[]>([]);
  const [loading, setLoading] = useState(false);
  const [counter, setCounter] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [showNewPassword, setShowNewPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  // Persist state on refresh
  useEffect(() => {
    const savedStep = localStorage.getItem("forgot_step");
    const savedForm = localStorage.getItem("forgot_form");
    const savedOtp = localStorage.getItem("forgot_otp");
    if (savedStep) setStep(parseInt(savedStep));
    if (savedForm) reset(JSON.parse(savedForm));
    if (savedOtp) setOtp(JSON.parse(savedOtp));
  }, [reset]);

  useEffect(() => {
    localStorage.setItem("forgot_step", step.toString());
    localStorage.setItem("forgot_form", JSON.stringify(getValues()));
    localStorage.setItem("forgot_otp", JSON.stringify(otp));
  }, [step, getValues, otp]);

  // OTP handlers
  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);
    if (!pasteData) return;
    const newOtp = [...otp];
    for (let i = 0; i < 4; i++) newOtp[i] = pasteData[i] || "";
    setOtp(newOtp);
    const nextIndex = pasteData.length >= 4 ? 3 : pasteData.length;
    inputRefs.current[nextIndex]?.focus();
  };

  // Step submit handlers
  const onEmailSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const response = await forgotPassword({
        email: data.email,
      });
      setStep(2);
      localStorage.setItem("forgot_id", response.data.data._id);
      setLoading(false);
      toast.success("Otp sent successfully");
    } catch (error: any) {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
      setLoading(false);
    }
  };

  const onOtpSubmit = async () => {
    if (otp.join("").length < 4) {
      setError("email", { type: "manual", message: "Enter all 4 digits" });
      return;
    }
    setLoading(true);
    try {
      const response = await verifyEmail({
        id: localStorage.getItem("forgot_id"),
        code: otp.join(""),
      });
      localStorage.setItem("forgot_token", response.data.data.token);
      toast.success("Otp verified successfully");
      setStep(3);
      setLoading(false);
    } catch (error: any) {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
      setLoading(false);
    }
  };

  const onPasswordSubmit = async (data: FormData) => {
    if (data.password !== data.confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match",
      });
      return;
    }
    const payload = {
      newPassword: data.password,
    };
    setLoading(true);
    const token: any = localStorage.getItem("forgot_token");
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}user/resetPassword`,
        payload,
        {
          headers: {
            token: `${token.replace(/"/g, "")}`,
          },
        }
      );
      setStep(4);
      setLoading(false);
      toast.success("Password reset successfully");
    } catch (error: any) {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
      setLoading(false);
    }
  };

  useEffect(() => {
    let timer: any;
    if (counter > 0) {
      timer = setTimeout(() => setCounter(counter - 1), 1000);
    } else {
      setIsResendDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [counter]);

  const handleResend = () => {
    if (!isResendDisabled) {
      try {
        resendEmail({
          email: JSON.parse(localStorage.getItem("forgot_form") || "").email,
        });
        setCounter(30);
        setIsResendDisabled(true);
        toast.success("Otp resent successfully!");
      } catch {
        console.log("error");
      }
    }
  };

  const handleSuccessful = () => {
    localStorage.removeItem("forgot_step");
    localStorage.removeItem("forgot_form");
    localStorage.removeItem("forgot_otp");
    localStorage.removeItem("forgot_id");
    localStorage.removeItem("forgot_token");
    router.push("/login");
  };

  return (
    <div className="flex">
      <div className="w-full flex flex-col justify-center bg-white relative">
        <div className="flex justify-between items-center mb-4 px-6 md:px-12 pt-6 md:pt-12 pb-2">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="SkillSouq Logo"
              width={30}
              height={30}
            />
            <h1 className="capitalize font-semibold text-xl">SkillSouq</h1>
          </div>
        </div>
        <div className="w-full h-[2px] bg-[#D6DCD8] relative mb-8"></div>

        {/* Step 1: Email */}
        {step === 1 && (
          <div className="w-full md:w-2/3 lg:w-1/3 mx-auto mt-8 px-6 md:px-0">
            <h2 className="capitalize text-3xl mb-2 font-medium text-secondary text-center">
              Forgot Password
            </h2>
            <p className="text-blacks text-md max-w-xl text-center mx-auto mb-12">
              Enter your email for the verification process, we will send 4
              digit code to your email. Its very easy and simple
            </p>
            <form onSubmit={handleSubmit(onEmailSubmit)}>
              <label className="block text-sm text-secondary mb-1">
                Email Address
              </label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Email is invalid",
                  },
                })}
                type="email"
                placeholder="Example@gmail.com"
                className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary mb-1"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
              <button
                type="submit"
                className="px-8 py-3 bg-primary text-white rounded w-full mt-6"
              >
                {loading ? "Sending..." : "Continue"}
              </button>
            </form>
          </div>
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <div className="w-full md:w-2/3 lg:w-1/3 mx-auto mt-8 px-6 md:px-0">
            <h2 className="capitalize text-3xl mb-2 font-medium text-secondary text-center">
              Verification
            </h2>
            <p className="text-blacks text-md max-w-xl text-center mx-auto mb-12">
              Enter 4 digits code that you received on your email.
            </p>
            <div className="flex justify-between mt-12 mb-4">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onPaste={handlePaste}
                  ref={(el) => {
                    if (el) inputRefs.current[idx] = el;
                  }}
                  className="w-16 h-16 md:w-20 md:h-14 text-2xl text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              ))}
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mb-2">
                {errors.email.message}
              </p>
            )}
            <button
              onClick={onOtpSubmit}
              className="px-8 py-3 bg-primary text-white rounded w-full mt-6"
            >
              {loading ? "Sending..." : "Continue"}
            </button>
            <div className="flex justify-between items-center mt-4 text-sm">
              <span className="text-black font-medium">
                00:{counter.toString().padStart(2, "0")}
              </span>
              <span className="text-paragraph">
                If you didn’t received the code.{" "}
                <button
                  onClick={handleResend}
                  className={`font-semibold ${
                    isResendDisabled
                      ? "text-paragraph cursor-not-allowed"
                      : "text-primary"
                  }`}
                  disabled={isResendDisabled}
                >
                  Resend
                </button>
              </span>
            </div>
          </div>
        )}

        {/* Step 3: New Password */}
        {step === 3 && (
          <div className="w-full md:w-2/3 lg:w-1/3 mx-auto mt-8 px-6 md:px-0">
            <h2 className="capitalize text-3xl mb-2 font-medium text-secondary text-center">
              New Password
            </h2>
            <p className="text-blacks text-md max-w-xl text-center mx-auto mb-12">
              Set the new password for your account so you can login and access
              all features
            </p>
            <form onSubmit={handleSubmit(onPasswordSubmit)}>
              <div className="mt-12 relative">
                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Enter New Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 8,
                          message: "At least 8 characters",
                        },
                        pattern: {
                          value:
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                          message:
                            "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
                        },
                      })}
                      type={!showNewPassword ? "text" : "password"}
                      placeholder="Enter New Password"
                      className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary mb-1"
                    />
                    <button
                      type="button"
                      className="absolute right-3 text-gray-600"
                    >
                      {showNewPassword ? (
                        <Image
                          src={closeEye}
                          alt={`close`}
                          width={24}
                          height={24}
                          priority
                          onClick={() => setShowNewPassword(false)}
                        />
                      ) : (
                        <Image
                          src={openEye}
                          alt={`close`}
                          width={24}
                          height={24}
                          priority
                          onClick={() => setShowNewPassword(true)}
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
                <div className="mb-4">
                  <label className="block text-sm text-secondary mb-1">
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      {...register("confirmPassword", {
                        required: "Confirm your password",
                      })}
                      type={!showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary mb-1"
                    />
                    <button
                      type="button"
                      className="absolute right-3 text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <Image
                          src={closeEye}
                          alt={`close`}
                          width={24}
                          height={24}
                          priority
                          onClick={() => setShowConfirmPassword(false)}
                        />
                      ) : (
                        <Image
                          src={openEye}
                          alt={`close`}
                          width={24}
                          height={24}
                          priority
                          onClick={() => setShowConfirmPassword(true)}
                        />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-xs">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 bg-primary text-white rounded w-full mt-4"
                >
                  {loading ? "Loading..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="w-full md:w-2/3 lg:w-1/3 mx-auto mt-8 px-6 md:px-0">
            <h2 className="capitalize text-3xl mb-2 font-medium text-secondary text-center">
              Successful!
            </h2>
            <p className="text-blacks text-md max-w-xl text-center mx-auto mb-12">
              Your password has been reset successfully.
            </p>
            <div className="flex justify-center items-center">
              <Image
                src={LoginSuccessful}
                alt="Login Successful"
                width={300}
                height={300}
                className=""
              />
            </div>
            <button
              className="mt-4 px-8 py-3 bg-primary text-white rounded w-full"
              onClick={handleSuccessful}
            >
              Login
            </button>
          </div>
        )}

        {/* Decorative Images */}
        {step === 1 && (
          <Image
            src={SmileEmoji}
            alt="Smile"
            width={80}
            height={80}
            className="absolute top-50 right-20 hidden md:block"
          />
        )}
        {step === 1 && (
          <Image
            src={Helix}
            alt="Squiggle"
            width={80}
            height={80}
            className="absolute bottom-10 left-20 hidden md:block"
          />
        )}
        {step === 2 && (
          <Image
            src={Lines}
            alt="Lines"
            width={80}
            height={80}
            className="absolute bottom-52 right-20 hidden md:block"
          />
        )}
        {step === 2 && (
          <Image
            src={Star}
            alt="Star"
            width={40}
            height={40}
            className="absolute top-50 left-32 hidden md:block"
          />
        )}
      </div>
    </div>
  );
}
