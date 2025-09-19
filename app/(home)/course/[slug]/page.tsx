import React from "react";
import { cookies } from "next/headers";

import CourseDetails from "@/components/course-details";

const page = async ({ params }: any) => {
  const courseId = params.slug;
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  const headers = {
    token: token ? `${token}` : "",
    "Content-Type": "application/json",
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/home/detail/${courseId}`,
    {
      cache: "no-store",
      headers,
    }
  );
  const data = await response.json();

  console.log(data);

  return (
    <div>
      <CourseDetails data={data?.data} token={token}/>
    </div>
  );
};

export default page;
