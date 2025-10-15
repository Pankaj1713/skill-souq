"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js"
import useTranslation from "@/hooks/useTranslation";

import SingleCart from "@/components/cart/SingleCart";
import { getCheckoutApi, getMyLocalCart } from "@/api/user/ApiService";
import emptyImage from "./../../../assets/images/empty.svg";
import ShoppingCartSingleSkeleton from "@/components/loader/ShopingSingleLoader";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const Page = () => {
    const { t } = useTranslation();

  const params = useParams();
  const courseId = (params?.slug as string) || "";

  const [cartData, setCartData] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string>("");

  React.useEffect(() => {
    if (!courseId) return;
    let isMounted = true;

    const fetchCheckout = async () => {
      try {
        const hasWindow = typeof window !== "undefined";
        const token = hasWindow ? localStorage.getItem("auth-token") : null;

        if (token) {
            const res = await getCheckoutApi({ courseId });
            if (!isMounted) return;
            setCartData(res?.data?.data ?? null);
        } else {
            const res = await getMyLocalCart([courseId]);
            if (!isMounted) return;
            setCartData(res?.data?.data ?? null);
        }
      } catch (err: any) {
        if (!isMounted) return;
        setError(err?.response?.data?.message || "Failed to load cart.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };  

    fetchCheckout();
    return () => {
      isMounted = false;
    };
  }, [courseId]);

  return (
    <div>
      <Elements stripe={stripePromise}>
      {isLoading ? <div className="my-24  container mx-auto px-4 md:px-6 xl:px-0"><ShoppingCartSingleSkeleton /></div> : (
        <SingleCart data={cartData} courseId={courseId} />
      )}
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
