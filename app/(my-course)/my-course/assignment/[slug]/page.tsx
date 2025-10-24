import React from "react";
import { cookies } from "next/headers";

import VideoSideBar from "@/components/my-courses/VideoSideBar";
import AssignmentQuestion from "@/components/my-courses/AssignmentQuestion";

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
    `${process.env.NEXT_PUBLIC_API_URL}/home/detail/{slug}?_id=${courseId}`,
    {
      cache: "no-store",
      headers,
    }
  );
  const data = await response.json();

  return (
    <div>
      <AssignmentQuestion data={data?.data} courseId={courseId} />
    </div>
  );
};

export default page;
