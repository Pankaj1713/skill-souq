import React from "react";
import { cookies } from "next/headers";

import Podcast from "@/components/podcast/Podcast";

const page = async ({ searchParams }: any) => {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  const headers = {
    token: token ? `${token}` : "",
    "Content-Type": "application/json",
  };
  const { page = "1" } = searchParams;
  const pageNumber = typeof page === "string" ? parseInt(page) : 1;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/home/podcasts?limit=12&page=${
      pageNumber - 1
    }`,
    {
      cache: "no-store",
      headers,
    }
  );
  const data = await response.json();

  const category = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}home/catgories`,
    {
      cache: "no-store",
      headers,
    }
  );
  const categoryData = await category.json();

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
