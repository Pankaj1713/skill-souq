import React from "react";
import { cookies } from "next/headers";

import Cart from "@/components/cart/Cart";

const page = async () => {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  const headers = {
    token: token ? `${token}` : "",
    "Content-Type": "application/json",
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/user/checkoutCart`,
    {
      cache: "no-store",
      headers,
    }
  );

  const data = await response.json();

  return (
    <div>
      <Cart data={data?.data} />
    </div>
  );
};

export default page;
