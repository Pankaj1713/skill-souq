"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import useTranslation from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import {
  addToCart,
  addToMyCourse,
  addToWishlist,
  removeToWishlist,
  addFreeCourse,
} from "@/api/user/ApiService";
import { WishlistWithoutBg } from "@/app/assets/svg";
import { WishlistWithBg } from "@/app/assets/svg";
import { useLocalGetItem, useLocalSetItem } from "@/lib/localStorage";
import { RootState } from "@/store/store";

const HeroSection = ({ data, token }: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.profile.profile);
  const [buyLoading, setBuyLoading] = useState(false);
  const [addCartLoading, setAddCartLoading] = useState(false);
  const [isWishlist, setIsWishlist] = useState(data?.isWishlisted);
  const [isInCart, setIsInCart] = useState(data?.isInCart);
  const setLocalItem = useLocalSetItem();
  const getLocalItem = useLocalGetItem();

  // Check if user has active prime subscription
  const hasPrimeSubscription = profile?.subscription && 
    profile.subscription.subscriptionId?.type === "prime" && 
    !profile.subscription.expire;
    
    console.log(data, "data");

  const isOwnCourse = profile?._id && data?.instructor?._id && profile._id === data.instructor?._id;


  const cartHandler = async () => {
    // If item is already in cart, navigate to bag/cart page
    if (isInCart) {
      router.push('/cart');
      return;
    }

    // If item is not in cart, add it to cart
    if (token) {
      try {
        setAddCartLoading(true);
        const response = await addToCart(data?._id);
        toast.success("Course added to cart successfully!");
        setIsInCart(true); // Update state to reflect item is now in cart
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
        setIsInCart(true); // Update state to reflect item is now in cart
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
        // setBuyLoading(false);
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
        const response = await addFreeCourse(data?._id);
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

              {!isOwnCourse && (<div className="flex gap-4 justify-start items-center mt-6">
                {/* Show buy button for paid courses (subscription-based or not) when user doesn't have prime subscription */}
                {!data?.isTaken && data?.price > 0 && (!data?.subscriptionToggle || !hasPrimeSubscription) && (
                  <Button
                    className="bg-primary px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => buyHandler()}
                  >
                    {buyLoading
                      ? t('UPDATE.HERO_SECTION.BUYING')
                      : `${t('UPDATE.HERO_SECTION.BUY_AT')} ${data?.currency} ${data?.price}`}
                  </Button>
                )}
                {/* Show add to cart button for paid courses (subscription-based or not) when user doesn't have prime subscription */}
                {!data?.isTaken && data?.price > 0 && (!data?.subscriptionToggle || !hasPrimeSubscription) && (
                  <Button
                    className="bg-[#D3F98B] text-primary hover:bg-[#A2D25F] px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => cartHandler()}
                  >
                    {addCartLoading 
                      ? t('UPDATE.HERO_SECTION.ADDING') 
                      : isInCart 
                        ? 'Go to Bag' 
                        : t('UPDATE.HERO_SECTION.ADD_TO_CART')
                    }
                  </Button>
                )}
                {/* Show add to course button for free courses or subscription-based courses with prime subscription */}
                {!data?.isTaken && (data?.price == 0 || (data?.subscriptionToggle && hasPrimeSubscription)) && (
                  <Button
                    className="bg-primary text-white hover:bg-[#A2D25F] px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => addToMyCourseHandler()}
                  >
                    {addCartLoading
                      ? t('UPDATE.HERO_SECTION.ADDING_COURSE')
                      : t('UPDATE.HERO_SECTION.ADD_TO_COURSE')}
                  </Button>
                )}
                {data?.isTaken && (
                  <Button
                    className="bg-primary px-4 md:px-8 w-40"
                    variant="primary"
                    size="lg"
                    onClick={() => router.push(`/my-course/${data?._id}`)}
                  >
                    {t('UPDATE.HERO_SECTION.VIEW_COURSE')}
                  </Button>
                )}
                <span onClick={wishlistHandler} className="cursor-pointer hidden md:block">
                  {isWishlist ? WishlistWithBg : WishlistWithoutBg}
                </span>
              </div>)}

              <div className="grid grid-cols-2 gap-8 mt-20">
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">{t('UPDATE.HERO_SECTION.COURSE_PRICE')}</span>
                  <span>
                    {data?.price > 0
                      ? data?.currency + " " + data?.price
                      : "Free"}
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">{t('UPDATE.HERO_SECTION.WEEKLY_STUDY')}</span>
                  <span>{data?.weeklyStudy} {t('UPDATE.HERO_SECTION.HOURS')}</span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">{t('UPDATE.HERO_SECTION.STUDENTS_ENROLLED')}</span>
                  <span>{data?.enrolledStudent}</span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">{t('UPDATE.HERO_SECTION.DURATION')}</span>
                  <span>{data?.courseDuration} {t('UPDATE.HERO_SECTION.WEEKS')}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-img-container lg:h-screen order-1 lg:order-2 relative">
            <img
              src={data?.courseImages[0]}
              className="h-full w-full object-cover"
              alt="Hero Img"
            />
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
