import React from "react";
import { cookies } from "next/headers";

import SingleCart from "@/components/cart/SingleCart";

const page = async ({ params }: any) => {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;
  const courseId = params.slug;

  const headers = {
    token: token ? `${token}` : "",
    "Content-Type": "application/json",
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user/checkoutCart?courseId=${courseId}`,
    {
      cache: "no-store",
      headers,
    }
  );

  const data = await response.json();

  return (
    <div>
      <SingleCart data={data?.data} courseId={courseId}/>
    </div>
  );
};

export default page;
