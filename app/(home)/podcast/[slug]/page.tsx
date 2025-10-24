import React from "react";
import { cookies } from "next/headers";

import PodcastDetailPage from "@/components/podcast/PodcastDetailPage";

const page = async ({ params }: any) => {
  const courseId = params.slug;
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;
  const language = cookieStore.get("lang")?.value === "Arabic" ? "ar" : "en";

  const headers = {
    token: token ? `${token}` : "",
    language: language,
    "Content-Type": "application/json",
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/home/podcastDetail/${courseId}`,
    {
      cache: "no-store",
      headers,
    }
  );
  const data = await response.json();
  return (
    <div>
      <PodcastDetailPage data={data?.data} token={token} />
    </div>
  );
};

export default page;
