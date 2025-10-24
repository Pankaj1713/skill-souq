import React from "react";
import { cookies } from "next/headers";

import Podcast from "@/components/podcast/Podcast";

const page = async ({ searchParams }: any) => {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;
  const language = cookieStore.get("lang")?.value === "Arabic" ? "ar" : "en";

  const headers = {
    token: token ? `${token}` : "",
    language: language,
    "Content-Type": "application/json",
  };
  const { page = "1", category, duration, type, search } = searchParams;
  const pageNumber = typeof page === "string" ? parseInt(page) : 1;

  // Build query parameters
  const queryParams = new URLSearchParams();
  queryParams.append('limit', '12');
  queryParams.append('page', (pageNumber - 1).toString());
  
  if (category) {
    queryParams.append('category', category);
  }
  
  if (duration) {
    queryParams.append('duration', duration);
  }
  
  if (type) {
    queryParams.append('type', type);
  }
  
  if (search) {
    queryParams.append('search', search);
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/home/podcasts?${queryParams.toString()}`,
    {
      cache: "no-store",
      headers,
    }
  );
  const data = await response.json();

  const categoryResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}home/catgories`,
    {
      cache: "no-store",
      headers,
    }
  );
  const categoryData = await categoryResponse.json();

  return (
    <div>
      <Podcast
        data={data.data}
        totalCount={data?.totalRecords}
        pageNumber={page}
        category={categoryData.data}
        callApi={false}
      />
    </div>
  );
};

export default page;
