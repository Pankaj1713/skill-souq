"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

import LoginImage from "../../app/assets/images/login-image.svg";
import { login, socialLogin } from "@/api/auth/ApiService";
import { useLocalSetItem } from "@/lib/localStorage";
import { useAppDispatch } from "@/store/store";
import { setLoginModal } from "@/store/slice/authSlice";
import { signInWithGoogle } from "@/lib/firebaseAuth";

type FormData = {
  email: string;
  password: string;
  terms: boolean;
};

export default function LoginPage() {
  const router = useRouter();
  const setItem = useLocalSetItem();
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const response = await login({
        email: data.email,
        password: data.password,
      });

      setItem("userDetails", {
        id: response.data.data._id,
        name: response.data.data.name,
        email: response.data.data.email,
        profileComplete: response.data.data.profileComplete,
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
        window.location.reload();
      } else {
        setItem("token-form", response.data.data.token);
        router.push("/onboarding");
      }

      toast.success("Logged in successfully!");
    } catch (error: any) {
      const message = error?.response?.data?.message || "Login failed!";
      toast.error(message);
    }
  };

  const handleGoogleLogin = async () => {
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
        dispatch(setLoginModal(true));

      } else {

        setItem("token-form", response.data.data.token);
        router.push("/onboarding");
      }
    } catch (error) {
      console.log("Login failed", error);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 relative h-64 lg:h-full">
        <div className="absolute top-8 lg:top-32 left-1/2 transform -translate-x-1/2 z-10">
          <div className="md:flex items-center gap-2 hidden">
            <Image src="/logo.svg" alt="Logo" width={30} height={30} />
            <span className="text-2xl lg:text-4xl font-bold text-black">
              SkillSouq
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
          <h2 className="text-2xl md:text-3xl lg:text-4xl mb-8 leading-snug text-center font-pepi">
            Hey, Welcome back <br /> to the SkillSouq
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
                Email
              </label>
              <input
                type="email"
                placeholder="Example@gmail.com"
                className={`w-full border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600 mb-1`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm text-secondary mb-1"
              >
                Password
              </label>
              <input
                type="password"
                placeholder="********"
                className={`w-full border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } text-[#696E6A] rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600 mb-1`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="text-sm gap-2 mt-2 mb-8">
              <div className="flex items-center gap-2 mb-1">
                <input
                  type="checkbox"
                  id="terms"
                  className="accent-[#D3F98B] w-5 h-5"
                  {...register("terms", {
                    required: "You must accept the terms",
                  })}
                />
                <label htmlFor="terms" className="text-gray-600">
                  I accept the terms & Condition
                </label>
              </div>
              {errors.terms && (
                <p className="text-red-500 text-xs">{errors.terms.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white py-3 px-8 rounded-md hover:bg-green-950 transition text-lg"
            >
              {isSubmitting ? "Logging in..." : "Log In"}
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
            Own an Account?{" "}
            <Link
              href="/signup"
              className="text-primary font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>

          <p className="font-semibold text-base text-primary pt-8 text-center">
            <Link href="/forgot-password">Forgot Password</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
