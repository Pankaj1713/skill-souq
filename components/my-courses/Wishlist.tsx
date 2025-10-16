"use client";
import { toast } from "sonner";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";


import {
  addToCart,
  getWishList,
  removeToWishlist,
} from "@/api/user/ApiService";
import { CourseCardSkeleton } from "../loader/MyCourseCardSkeleton";
import emptyImage from "@/app/assets/images/empty.svg";

const Wishlist = () => {
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [wishListData, setWishList] = useState([]);

  const WishlistHandler = async () => {
    try {
      setLoading(true);
      const response = await getWishList();
      setWishList(response.data.data);
      setLoading(false);
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const cartHandler = async (id: string) => {
    try {
      setLoading(true);
      const response = await addToCart(id);
      toast.success("Course added to cart successfully!");
      WishlistHandler();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  const wishlistHandlerRemove = async (id: any) => {
    try {
      setLoading(true);
      let response = await removeToWishlist(id);
      toast.success("Course removed from wishlist successfully!");
      WishlistHandler();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  useEffect(() => {
    WishlistHandler();
  }, []);

  return (
    <div>
      {loading
        ? Array(3)
            .fill(null)
            .map((_, i) => <CourseCardSkeleton key={i} />)
        : wishListData?.map((course: any) => (
            <div
              className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5"
              key={course._id}
            >
              <img
                src={course?.courseId?.courseImages[0]}
                alt="Artificial Intelligence in Project Management"
                className="w-full h-[200px] object-cover border-r rounded-md"
              />
              <div className="p-4 h-[200px] flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg">
                    {course?.courseId?.title}
                  </h3>
                  <p className="text-textGray text-sm mt-2">
                    {course?.courseId?.instructor?.name}
                  </p>
                  <p className="text-primary text-lg font-semibold mt-2">
                    {course?.courseId?.currency} {course?.courseId?.price}
                  </p>
                </div>
                <div className="flex space-x-6">
                  <div>
                    <button
                      className="font-bold text-[#0F431F] underline"
                      onClick={() => wishlistHandlerRemove(course.courseId._id)}
                    >
                      {t('UPDATE.MY_COURSES_WISHLIST.REMOVE')}
                    </button>
                  </div>
                  <div>
                    <button
                      className="font-bold text-[#0F431F] underline"
                      onClick={() => cartHandler(course.courseId._id)}
                    >
                      {t('UPDATE.MY_COURSES_WISHLIST.ADD_TO_CART')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
      {!loading && wishListData?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t('UPDATE.MY_COURSES_WISHLIST.NO_DATA_FOUND')}
          </h1>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
