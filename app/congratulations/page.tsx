"use client";

import Link from "next/link";
import React from "react";
import useTranslation from "@/hooks/useTranslation";


const page = () => {
    const { t } = useTranslation();

  return (
    <div className="max-w-[730px] mx-auto px-4 md:px-6 xl:px-0 flex items-center h-screen">
      <div className="text-center space-y-6">
        <h4 className="text-3xl text-[#111111] font-medium font-pepi">
          🎉 {t('UPDATE.CONGRATULATIONS_PAGE.CONGRATULATIONS')} 
        </h4>
        <p className="text-[#696E6A] text-base">
          {t('UPDATE.CONGRATULATIONS_PAGE.PARA')}
        </p>

        <div className="flex justify-center flex-col md:flex-row  gap-3">
          <Link className="primary-button min-w-[240px]" href="/certificate">
            {t('UPDATE.CONGRATULATIONS_PAGE.VIEW_CERTIFICATE')}
          </Link>
          {/* <button className="outline-secondary-button min-w-[240px]">
          Add Review & Rating
        </button> */}
        </div>
      </div>
    </div>
  );
};

export default page;
