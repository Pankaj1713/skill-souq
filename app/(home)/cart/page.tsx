"use client";

import React from "react";
import Image from "next/image";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import useTranslation from "@/hooks/useTranslation";

import emptyImage from "./../../assets/images/empty.svg";
import Cart from "@/components/cart/Cart";
import { getCartData, getMyLocalCart, syncCart } from "@/api/user/ApiService";
import ShoppingCartSkeleton from "@/components/loader/ShopingLoader";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const Page = () => {
    const { t } = useTranslation();

  const [cartData, setCartData] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string>("");

  React.useEffect(() => {
    let isMounted = true;

    const fetchCart = async () => {
      try {
        const hasWindow = typeof window !== "undefined";
        const token = hasWindow ? localStorage.getItem("auth-token") : null;

        if (token) {
          const rawGuest = hasWindow
            ? localStorage.getItem("guest_cart")
            : null;
          const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
          const courseIds: string[] = Array.isArray(parsedGuest)
            ? parsedGuest
                .map((item: any) => item?.id)
                .filter((id: any) => typeof id === "string")
            : [];

          if (courseIds.length > 0) {
            const re1 = await syncCart(courseIds);
            const res = await getCartData();
            if (!isMounted) return;
            setCartData(res?.data?.data ?? null);
          } else {
            const res = await getCartData();
            setCartData(res?.data?.data ?? null);
          }
        } else {
          const rawGuest = hasWindow
            ? localStorage.getItem("guest_cart")
            : null;
          const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
          const courseIds: string[] = Array.isArray(parsedGuest)
            ? parsedGuest
                .map((item: any) => item?.id)
                .filter((id: any) => typeof id === "string")
            : [];

          if (courseIds.length > 0) {
            const res = await getMyLocalCart(courseIds);
            setCartData(res?.data?.data ?? null);
          }
        }
      } catch (err: any) {
        if (!isMounted) return;
        setError(err?.response?.data?.message || "Failed to load cart.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchCart();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <Elements stripe={stripePromise}>
      {isLoading ?  <div className="my-24  container mx-auto px-4 md:px-6 xl:px-0"><ShoppingCartSkeleton /></div> : <Cart data={cartData} />}
      {!!error &&    <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            {t('UPDATE.CART_PAGE.NO_DATA_FOUND')}
          </h1>
        </div>}
        </Elements>
    </div>
  );
};

export default Page;
