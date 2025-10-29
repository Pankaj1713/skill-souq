"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import HeroImage from "../../app/assets/images/girl-image.svg";
import { Button } from "@/components/ui/button";
import HeaderImage from "../../app/assets/images/login-home.svg";
import { useLocalGetItem } from "@/lib/localStorage";
import { useAppSelector } from "@/store/store";
import GroupImage from "../../app/assets/images/hero-section-group.svg";
import useTranslation from "@/hooks/useTranslation";

const HeroSection = ({ tokenValue }: { tokenValue: string }) => {
  const [token, setToken] = useState(tokenValue);
  const getItem = useLocalGetItem();
  const [userName, setUserName] = useState(null);
  const { isLoggedInValue } = useAppSelector((state) => state.auth);
  const { t } = useTranslation();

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
        <section className="bg-backgroundColor h-screen flex items-end justify-center">
          <div className="dark:bg-gray-900 pt-10 flex flex-col lg:flex-row items-center justify-center md:justify-between container mx-auto px-4 md:px-6 xl:px-0">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-start mt-6 sm:mt-8 lg:mt-0 lg:pb-0 pb-12">
              <div className="text-4xl sm:text-3xl md:text-4xl lg:text-5xl dark:text-white mb-6 leading-tight">
                <div className="flex justify-center lg:justify-start items-center gap-2 flex-wrap text-3xl sm:text-3xl xl:text-5xl font-adieu text-[#111111] text-start">
                  {t('UPDATE.WHY_CHOOSE_SECTION.MASTER_YOUR_SKILLS')}
                  <span className="hidden md:block">
                    <Image
                      src={GroupImage}  
                      className="rounded-full w-[140px]"
                      alt="user"
                    />
                  </span>
                </div>
                <div className="font-adieu mt-2 text-3xl sm:text-3xl xl:text-5xl md:text-start text-center">
                  {t('UPDATE.WHY_CHOOSE_SECTION.ADVANCE_YOUR')} <div className="relative inline-block mt-2 text-start">
                  <span className="absolute inset-0 bg-[#D3F98B] dark:bg-[#A2D25F] -skew-y-6 rounded-sm" />
                  <span className="relative text-primary px-4">{t('UPDATE.WHY_CHOOSE_SECTION.CAREER')}</span>
                </div>
                </div>
                
              </div>

              <p className="mt-4 text-black dark:text-gray-300 text-md sm:text-base max-w-md sm:max-w-lg mx-auto lg:mx-0 leading-relaxed md:text-start text-center">
                {t('UPDATE.WHY_CHOOSE_SECTION.PARAGRAPH')}
              </p>
             <div className=" md:text-start text-center">
              <Link href="/login">
                <Button
                  className="mt-6 sm:mt-8 md:mt-10"
                  variant="primary"
                  size="lg"
                >
                  {t('UPDATE.WHY_CHOOSE_SECTION.BUTTON')}
                </Button>
              </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative flex flex-1 items-center justify-center">
              <Image
                src={HeroImage}
                alt="student girl"
                className="w-full h-full sm:w-72 sm:h-72 md:w-[22rem] md:h-[22rem] lg:w-full lg:h-full object-cover"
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
        </section>
      ) : (
        <section className="flex flex-col lg:flex-row bg-primary items-center md:items-center lg:items-stretch justify-center h-screen">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start px-6 sm:px-12 lg:pl-12 py-32 md:py-16 text-center lg:text-start">
            <div className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-normal text-white dark:text-white my-6 leading-tight">
              <div className="flex justify-center lg:justify-start items-center font-adieu gap-2 flex-wrap text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-normal">
                {t('UPDATE.WHY_CHOOSE_SECTION.WELCOME_BACK')},
                <span className="flex -space-x-3 text-[#5AC485] text-2xl sm:text-3xl md:text-4xl lg:text-6xl">
                  {userName}
                </span>
              </div>
              <div className="flex justify-center lg:justify-start flex-wrap">
                <div className="font-adieu mt-2">{t('UPDATE.WHY_CHOOSE_SECTION.ADVANCE_YOUR')}&nbsp;</div>
                <div className="relative inline-block mt-2">
                  <span className="absolute inset-0 bg-[#D3F98B] dark:bg-[#A2D25F] -skew-y-6 rounded-sm" />
                  <span className="relative text-primary px-4">{t('UPDATE.WHY_CHOOSE_SECTION.CAREER')}</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-white dark:text-gray-300 text-sm sm:text-base max-w-md sm:max-w-lg leading-relaxed text-start">
              {t('UPDATE.WHY_CHOOSE_SECTION.PARAGRAPH')}
            </p>

            <Link href="/courses">
              <Button
                className="mt-6 sm:mt-8 md:mt-10 bg-black hover:bg-[#D3F98B] hover:text-black"
                variant="primary"
                size="lg"
              >
                {t('UPDATE.WHY_CHOOSE_SECTION.BUTTON')}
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