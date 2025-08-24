"use client";

import React from "react";
import Image from "next/image";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { addToCart } from "@/api/user/ApiService";

const HeroSection = ({ data }: any) => {
  const cartHandler = async (id: string) => {
    try {
      const response = await addToCart(id);
      toast.success("Course added to cart successfully!");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="relative">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] xl:grid-cols-[50%_50%] ">
          {/* Left Content */}
          <div className="flex items-center lg:h-screen order-2 lg:order-1">
            <div className="pt-8 lg:pt-[80px]">
              <h2 className="text-xl md:text-2xl lg:text-4xl font-normal text-secondary dark:text-white mb-4 leading-tight font-pepi">
                {data?.title}
              </h2>
              <div
                className="mt-3 text-[#696E6A] text-base space-y-4 line-clamp-4 w-[70%]"
                dangerouslySetInnerHTML={{ __html: data?.description }}
              />

              <div className="flex gap-4 justify-start items-start mt-6">
                <Button className="bg-primary" variant="primary" size="lg">
                  Buy at {data?.currency} {data?.price}
                </Button>
                <Button
                  className="bg-[#D3F98B] text-primary hover:bg-[#A2D25F]"
                  variant="primary"
                  size="lg"
                  onClick={() => cartHandler(data?._id)}
                >
                  Add to Cart
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-20">
                <div className="flex flex-col items-start">
                  <span className="text-[#696E6A]">Course Price</span>
                  <span>
                    {data?.currency} {data?.price}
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
