"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import HeaderImage from "../../app/assets/images/login-home.svg";
import { useLocalGetItem } from "@/lib/localStorage";
import { useAppSelector } from "@/store/store";
import GroupImage from "../../app/assets/images/hero-section-group.svg";

const HeroSection = ({ tokenValue }: { tokenValue: string }) => {
  const [token, setToken] = useState(tokenValue);
  const getItem = useLocalGetItem();
  const [userName, setUserName] = useState(null);
  const { isLoggedInValue } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (tokenValue) {
      setToken(tokenValue);
    } else {
      const token: any = localStorage.getItem("auth-token");
      setToken(token);
    }
  }, [isLoggedInValue]);

  useEffect(() => {
    const userDetails: any = getItem("userDetails");
    if (userDetails) {
      setUserName(userDetails.name);
    }
  }, []);

  return (
    <>
      {!token ? (
         <section className="bg-backgroundColor dark:bg-gray-900 pt-10 px-4 sm:px-6 md:px-10 lg:px-12">
          <div className="container mx-auto px-4 md:px-6 xl:px-0">
            <div className="flex flex-col-reverse lg:flex-row items-center justify-between lg:min-h-screen md:min-h-full">
              {/* Left Content */}
              <div className="w-full lg:w-1/2 text-center lg:text-left mt-6 sm:mt-8 lg:mt-0 lg:pb-0 pb-12">
                <div className="text-xl sm:text-3xl md:text-4xl lg:text-6xl font-normal text-black dark:text-white mb-6 leading-tight">
                  <div className="flex justify-center lg:justify-start items-center gap-2 flex-wrap text-xl sm:text-3xl md:text-4xl lg:text-6xl font-normal font-adieu">
                    Master New Skills
                    <span className="">
                      <Image
                        src={GroupImage}
                        width={160}
                        height={160}
                        className="rounded-full"
                        alt="user"
                      />
                    </span>
                  </div>
                  <div className="font-adieu mt-2">Advance Your</div>
                  <div className="relative inline-block mt-2">
                    <span className="absolute inset-0 bg-[#D3F98B] dark:bg-[#A2D25F] -skew-y-6 rounded-sm" />
                    <span className="relative text-primary px-4">Career</span>
                  </div>
                </div>

                <p className="mt-4 text-black dark:text-gray-300 text-sm sm:text-base max-w-md sm:max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Join thousands leveling up their skills at SkillSouq. First
                  lesson's on us. Whether it’s a passion project or a career
                  pivot—SkillSouq is your space to grow.
                </p>

                <Link href="/start">
                  <Button
                    className="mt-6 sm:mt-8 md:mt-10"
                    variant="primary"
                    size="lg"
                  >
                    Start Learning Today
                  </Button>
                </Link>
              </div>

              {/* Right Image */}
              <div className="w-full lg:w-1/2 relative flex items-center justify-center mb-6 sm:mb-8 lg:mb-0">
                <Image
                  src="/heroSection/heroImage.png"
                  width={500}
                  height={500}
                  alt="student girl"
                  className="w-52 h-52 sm:w-72 sm:h-72 md:w-[22rem] md:h-[22rem] lg:w-full lg:h-[48rem] object-contain"
                />
                <Image
                  src="/heroSection/smile.svg"
                  width={50}
                  height={50}
                  alt="smile"
                  className="absolute top-16 left-4 sm:top-24 sm:left-10 md:top-36 md:left-14"
                />
                <Image
                  src="/heroSection/bulb.svg"
                  width={50}
                  height={50}
                  alt="bulb"
                  className="absolute top-4 right-4 sm:top-10 sm:right-10 md:top-20 md:right-12"
                />
              </div>
            </div>
            </div>
        </section>
      ) : (
        <section className="flex flex-col lg:flex-row bg-primary h-full lg:min-h-screen">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start px-6 sm:px-12 lg:px-24 py-32 md:py-16 text-center lg:text-left">
            <div className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-normal text-white dark:text-white mb-6 leading-tight">
              <div className="flex justify-center lg:justify-start items-center font-adieu gap-2 flex-wrap text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-normal">
                Welcome Back,
                <span className="flex -space-x-3 text-[#5AC485] text-2xl sm:text-3xl md:text-4xl lg:text-6xl">
                  {userName}
                </span>
              </div>
              <div className="flex justify-center lg:justify-start flex-wrap">
                <div className="font-adieu mt-2">Advance Your&nbsp;</div>
                <div className="relative inline-block mt-2">
                  <span className="absolute inset-0 bg-[#D3F98B] dark:bg-[#A2D25F] -skew-y-6 rounded-sm" />
                  <span className="relative text-primary px-4">Career</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-white dark:text-gray-300 text-sm sm:text-base max-w-md sm:max-w-lg leading-relaxed">
              Join thousands leveling up their skills at SkillSouq. First
              lesson's on us. Whether it’s a passion project or a career
              pivot—SkillSouq is your space to grow.
            </p>

            <Link href="/start">
              <Button
                className="mt-6 sm:mt-8 md:mt-10 bg-black"
                variant="primary"
                size="lg"
              >
                Start Learning Today
              </Button>
            </Link>
          </div>

          {/* Right Image - hidden on small screens */}
          <div className="hidden lg:flex w-full lg:w-1/2 relative justify-center items-end">
            <Image
              src={HeaderImage}
              alt="student girl"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}
    </>
  );
};

export default HeroSection;
