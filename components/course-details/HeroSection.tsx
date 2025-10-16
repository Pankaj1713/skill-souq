"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  addToCart,
  addToMyCourse,
  addToWishlist,
  removeToWishlist,
} from "@/api/user/ApiService";
import { WishlistWithoutBg } from "@/app/assets/svg";
import { WishlistWithBg } from "@/app/assets/svg";
import { useLocalGetItem, useLocalSetItem } from "@/lib/localStorage";

const HeroSection = ({ data, token }: any) => {
  const router = useRouter();
  const [buyLoading, setBuyLoading] = useState(false);
  const [addCartLoading, setAddCartLoading] = useState(false);
  const [isWishlist, setIsWishlist] = useState(data?.isWishlisted);
  const setLocalItem = useLocalSetItem();
  const getLocalItem = useLocalGetItem();

  const cartHandler = async () => {
    if (token) {
      try {
        setAddCartLoading(true);
        const response = await addToCart(data?._id);
        toast.success("Course added to cart successfully!");
        setAddCartLoading(false);
      } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong");
        setAddCartLoading(false);
      }
    } else {
      // Guest flow: persist to localStorage
      setAddCartLoading(true);
      try {
        const existingCart = getLocalItem<any[]>("guest_cart") || [];
        const alreadyInCart = existingCart.some((item) => item?.id === data?._id);
        const coursePayload = {
          id: data?._id,
        };
        const updatedCart = alreadyInCart
          ? existingCart
          : [...existingCart, coursePayload];
        setLocalItem("guest_cart", updatedCart);
        toast.success(
          alreadyInCart
            ? "Course already in cart"
            : "Course added to cart"
        );
      } finally {
        setAddCartLoading(false);
      }
    }
  };

  const buyHandler = async () => {
    if (token) {
      try {
        setBuyLoading(true);
        const response = await addToCart(data?._id);
        router.push(`/cart/${data?._id}`);
      } catch (error: any) {
        router.push(`/cart/${data?._id}`);
        toast.error(error?.response?.data?.message || "Something went wrong");
        setBuyLoading(false);
      }
    } else {
      // Guest flow: save both single-buy and cart in localStorage
      setBuyLoading(true);
      try {
        const coursePayload = {
          id: data?._id,
        };
        const existingCart = getLocalItem<any[]>("guest_cart") || [];
        const updatedCart = existingCart.some((i) => i?.id === data?._id)
          ? existingCart
          : [...existingCart, coursePayload];
        setLocalItem("guest_cart", updatedCart);
        router.push(`/cart/${data?._id}`);
      } finally {
        router.push(`/cart/${data?._id}`);
        setBuyLoading(false);
      }
    }
  };

  const wishlistHandler = async () => {
    if (token) {
      try {
        let response;
        if (isWishlist) {
          response = await removeToWishlist(data?._id);
          toast.success("Course removed from wishlist successfully!");
        } else {
          response = await addToWishlist(data?._id);
          toast.success("Course added to wishlist successfully!");
        }
        setIsWishlist(!isWishlist);
      } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong");
      }
    } else {
      toast.error("Please login to add course to wishlist");
    }
  };

  const addToMyCourseHandler = async () => {
    if (token) {
      try {
        setAddCartLoading(true);
        const responseCart = await addToCart(data?._id);
        const response = await addToMyCourse({courseId: data?._id,payable:0});
        toast.success("Course added to my course successfully!");
        router.push(`/my-courses`);
      } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong");
        setAddCartLoading(false);
      }
    } else {
      toast.error("Please login to add course to my course");
    }
  };

  return (
    <div className="relative">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] xl:grid-cols-[50%_50%] ">
          {/* Left Content */}
          <div className="flex items-center lg:h-screen order-2 lg:order-1">
            <div className="pt-8 lg:pt-[80px]">
              <div className="flex items-center justify-between">
              <h2 className="capitalize text-xl md:text-2xl lg:text-4xl font-normal text-secondary dark:text-white mb-4 leading-tight font-pepi">
                {data?.title}
              </h2>
              <span onClick={wishlistHandler} className="cursor-pointer block md:hidden">
                  {isWishlist ? WishlistWithBg : WishlistWithoutBg}
                </span>
              </div>
              <div
                className="mt-3 text-[#696E6A] text-base space-y-4 line-clamp-4 w-[70%]"
                dangerouslySetInnerHTML={{ __html: data?.description }}
              />

              <div className="flex gap-4 justify-start items-center mt-6">
                {!data?.isTaken && data?.price > 0 && (
                  <Button
                    className="bg-primary px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => buyHandler()}
                  >
                    {buyLoading
                      ? "Buying..."
                      : `Buy at ${data?.currency} ${data?.price}`}
                  </Button>
                )}
                {!data?.isTaken && data?.price > 0 && (
                  <Button
                    className="bg-[#D3F98B] text-primary hover:bg-[#A2D25F] px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => cartHandler()}
                  >
                    {addCartLoading ? "Adding to Cart..." : "Add to Cart"}
                  </Button>
                )}
                {!data?.isTaken && data?.price == 0 && (
                  <Button
                    className="bg-primary text-white hover:bg-[#A2D25F] px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => addToMyCourseHandler()}
                  >
                    {addCartLoading
                      ? "Adding to my course..."
                      : "Add to my course"}
                  </Button>
                )}
                {data?.isTaken && (
                  <Button
                    className="bg-primary px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => router.push(`/my-course/${data?._id}`)}
                  >
                    View Course
                  </Button>
                )}
                <span onClick={wishlistHandler} className="cursor-pointer hidden md:block">
                  {isWishlist ? WishlistWithBg : WishlistWithoutBg}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-20">
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">Course Price</span>
                  <span>
                    {data?.price > 0
                      ? data?.currency + " " + data?.price
                      : "Free"}
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">Weekly Study</span>
                  <span>{data?.weeklyStudy} Hours</span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">Students Enrolled</span>
                  <span>{data?.enrolledStudent}</span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">Duration</span>
                  <span>{data?.courseDuration} Weeks</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-img-container lg:h-screen order-1 lg:order-2">
            <img
              src={data?.courseImages[0]}
              className="h-full w-full object-cover"
              alt="Hero Img"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
