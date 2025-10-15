"use client";

import React from "react";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import emptyImage from "@/app/assets/images/empty.svg";
import PodcastCardPage from "../card/PodcastCardPage";
import CardLoaderpage from "../loader/CardLoaderPage";

const MyPodcast = ({ data, loading }: any) => {
    const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? [1, 2, 3, 4].map((course) => <CardLoaderpage key={course} />)
          : data?.map((course: any) => (
              <PodcastCardPage
                podcast={course}
                key={course._id}
                link={`/instructor/podcast/${course._id}`}
              />
            ))}
      </div>
      {!loading && data?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t('UPDATE.MY_PODCAST.NO_DATA_FOUND')}
          </h1>
        </div>
      )}
    </>
  );
};

export default MyPodcast;
