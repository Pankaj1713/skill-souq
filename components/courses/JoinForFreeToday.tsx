"use client";

import React from "react";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import Pencil from "../../app/assets/images/pencil.svg";
import { Button } from "../ui/button";

const JoinForFreeToday = () => {
    const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 px-4 md:px-16 lg:px-24 bg-[#D3F98B] dark:bg-gray-900">
      <Image
        src={Pencil}
        alt="Join for Free Today"
        width={200}
        height={200}
        className=" object-contain"
      />
      <h2 className="capitalize text-3xl font-medium text-center text-secondary dark:text-white">
        {t('UPDATE.JOIN_FOR_FREE_TODAY.HEADING')}
      </h2>
      <p className="text-center text-secondary dark:text-gray-300 max-w-xl text-sm">
        {t('UPDATE.JOIN_FOR_FREE_TODAY.SUB_HEADING')}
      </p>
      <Button className="mt-4 px-8 py-3 bg-secondary text-white rounded-md hover:bg-green-950 transition text-lg">
        {t('UPDATE.JOIN_FOR_FREE_TODAY.BUTTON')}
      </Button>
    </div>
  );
};

export default JoinForFreeToday;
