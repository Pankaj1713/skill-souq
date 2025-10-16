"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import useTranslation from "@/hooks/useTranslation";


import Light from "../../app/assets/images/light.svg";

const Requirements = ({ data }: any) => {
    const { t } = useTranslation();

  return (
    <section className="flex flex-col md:flex-row gap-8 bg-white">
      {/* Left Content */}
      <div className="md:w-3/4">
        <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">
          {t('UPDATE.REQUIREMENTS.REQUIREMENTS')}
        </h2>

        <div className="mb-6">
          <div
            className="prose text-[#696E6A] text-sm"
            dangerouslySetInnerHTML={{
              __html: data?.requiredSkills || "",
            }}
          />
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="bg-[#F7F6F4] rounded-xl p-6 md:w-1/4 flex flex-col items-center text-center justify-center">
        <Image
          src={Light}
          alt="Light"
          width={60}
          height={60}
          className="object-contain"
        />

        <h3 className="text-lg font-semibold text-secondary mb-2">
          {t('UPDATE.REQUIREMENTS.HEADING')}
        </h3>
        <p className="text-sm text-paragraph mb-5 leading-relaxed">
          {t('UPDATE.REQUIREMENTS.SUB_HEADING')}
        </p>
        <Link
          href="/pricing"
          className="px-8 py-2 bg-secondary text-white rounded-md hover:bg-green-950 transition text-lg"
        >
          {t('UPDATE.REQUIREMENTS.BUTTON')}
        </Link>
      </div>
    </section>
  );
};

export default Requirements;
