"use client";

import React, { useEffect } from "react";
import Image from "next/image";

import patternBg from "../../public/pattern-bg.svg";
import logoDark from "../../public/logo-dark.svg";
import award from "../../public/award.svg";
import { useLocalGetItem } from "@/lib/localStorage";
import useTranslation from "@/hooks/useTranslation";


const page = () => {
  const { t } = useTranslation();

  const getItem = useLocalGetItem();
  const [name, setName] = React.useState("");

  useEffect(() => {
    const userDetails = (getItem("userDetails") as {
      id: string;
      name: string;
    }) || { id: "", name: "" };
    setName(userDetails?.name);
  }, []);

  return (
    <div>
      <div className="bg-[#FAFAFA] pt-[60px] pb-[60px]">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex justify-between flex-col md:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-[32px] font-pepi text-[#111111] font-medium">
                {t('UPDATE.CERTIFICATE_PAGE.CERTIFICATE')}
              </h3>
            </div>
            <div className="flex gap-3">
              <button className="primary-button">{t('UPDATE.CERTIFICATE_PAGE.DOWNLOAD')}</button>
              <button className="outline-secondary-button">{t('UPDATE.CERTIFICATE_PAGE.SHARE')}</button>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex gap-12">
          <div className="flex-1 pt-12">
            <Image src={logoDark} alt="Logo" />
            <h3 className="sorts-mill-goudy-regular text-[30px] xl:text-[45px] text-[#111111] mb-0 leading-tight mt-10  sm:mt-36">
              {t('UPDATE.CERTIFICATE_PAGE.CERTIFICATE_OF_EXECELLENCE_TO')}
            </h3>
            <div className="border-2 border-[#0F431F] max-w-[433px]"></div>
            <h4 className="niconne-regular text-[50px] lg:text-[100px] text-[#0F431F] mt-8">
              {name ? name : "User"}
            </h4>
            <p className="text-[20px] text-[#696E6A] max-w-[720px] mt-4">
              {t('UPDATE.CERTIFICATE_PAGE.PARA')}
            </p>

            <div className="flex flex-col  sm:flex-row justify-between items-center mt-16">
              {/* <div className="text-center mb-6">
                <p className="sorts-mill-goudy-regular text-[20px] text-[#111111] px-10">27/May/2025</p>
                <div className="border-t border-t-[#424242] my-2"></div>
                <p className="text-base text-[#111111]">Date</p>
              </div> */}
              <div className="mb-6">
                <Image src={award} alt="Award" />
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <Image src={patternBg} alt="Pattern Bg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
