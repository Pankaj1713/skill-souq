"use client";

import React, { useRef, useState } from "react";
import { FaWallet } from "react-icons/fa";
import { toast } from "sonner";
import Image from "next/image";
import { useRouter } from "next/navigation";

import CartLoader from "../loader/CartLoader";
import {
  addToWishlist,
  checkoutCartSingleCourse,
  getCartData,
  getCheckoutApi,
  getMyLocalCart,
  removeFromCart,
} from "@/api/user/ApiService";
import emptyImage from "@/app/assets/images/empty.svg";

const ShoppingCart = ({ data }: any) => {
  const router = useRouter();
  const [cartLoading, setCartLoading] = useState(false);
  const [cartData, setCartData] = useState(data || []);
  const [useCoins, setUseCoins] = useState(false);
  const [coinsToUse, setCoinsToUse] = useState<number | "">("");
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  const availableCoins = data?.usersCoins;
  const payable = data?.payable;

  const removeHandler = async (id: string) => {
    try {
      setCartLoading(true);
      const hasWindow = typeof window !== "undefined";
      const token = hasWindow ? localStorage.getItem("auth-token") : null;

      if (token) {
        await removeFromCart(id);
        toast.success("Course removed from cart successfully!");
        await cartHandler();
      } else {
        // Guest flow: update localStorage and re-fetch guest cart
        const rawGuest = hasWindow ? localStorage.getItem("guest_cart") : null;
        const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
        const updated = Array.isArray(parsedGuest)
          ? parsedGuest.filter((item: any) => item?.id !== id)
          : [];
        localStorage.setItem("guest_cart", JSON.stringify(updated));
        toast.success("Course removed from cart successfully!");
        await cartHandler();
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setCartLoading(false);
    }
  };

  const cartHandler = async () => {
    try {
      setCartLoading(true);
      const hasWindow = typeof window !== "undefined";
      const token = hasWindow ? localStorage.getItem("auth-token") : null;

      if (token) {
        const response = await getCheckoutApi({
          coins: coinsToUse,
          couponCode: couponCode,
        });
        setCartData(response.data.data);
      } else {
        // Guest flow: read guest_cart ids and fetch local cart details
        const rawGuest = hasWindow ? localStorage.getItem("guest_cart") : null;
        const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
        const courseIds: string[] = Array.isArray(parsedGuest)
          ? parsedGuest
              .map((item: any) => item?.id)
              .filter((cid: any) => typeof cid === "string")
          : [];
        if (courseIds.length > 0) {
          const res = await getMyLocalCart(courseIds, couponCode || undefined);
          setCartData(res?.data?.data ?? null);
        } else {
          setCartData({ items: [] });
        }
      }
    } catch (error: any) {
      console.error(error);
    } finally {
      setCartLoading(false);
    }
  };

  const discountDebounceRef = useRef<any>(null);

  // ✅ Handle coin input
  const handleCoinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;

    // Allow clearing the input without forcing 0
    if (raw === "") {
      setCoinsToUse("");
      if (discountDebounceRef.current) clearTimeout(discountDebounceRef.current);
      // Do not call API on empty; treat as 0 once user applies or toggles
      return;
    }

    // Parse and clamp
    const parsed = Math.max(0, Math.floor(Number(raw)) || 0);
    if (parsed > availableCoins) {
      toast.error(`You only have ${availableCoins} coins`);
      setCoinsToUse(availableCoins);
      if (discountDebounceRef.current) clearTimeout(discountDebounceRef.current);
      if (useCoins) {
        discountDebounceRef.current = setTimeout(() => {
          handleDiscount(availableCoins);
        }, 300);
      }
      return;
    }

    setCoinsToUse(parsed);

    // Debounce API while typing
    if (discountDebounceRef.current) clearTimeout(discountDebounceRef.current);
    if (useCoins) {
      discountDebounceRef.current = setTimeout(() => {
        handleDiscount(parsed);
      }, 300);
    }
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const response = await checkoutCartSingleCourse({
        coins: coinsToUse,
        payable: payable,
        couponCode: couponCode,
      });
      toast.success("Checkout successful!");
      router.push("/my-courses");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  const handleDiscount = async (
    overrideCoins?: number | "",
    overrideCouponCode?: string
  ) => {
    try {
      const hasWindow = typeof window !== "undefined";
      const token = hasWindow ? localStorage.getItem("auth-token") : null;

      const couponToUse = overrideCouponCode !== undefined ? overrideCouponCode : couponCode;
      if (token) {
        const coinsParamRaw = overrideCoins !== undefined ? overrideCoins : coinsToUse;
        const coinsParam = typeof coinsParamRaw === "number" ? coinsParamRaw : 0;
        console.log("apply discount =>", coinsParam, couponToUse);
        const response = await getCheckoutApi({
          coins: coinsParam,
          couponCode: couponToUse,
        });
        setCartData(response.data.data);
        setIsCouponApplied(Boolean(couponToUse));
      } else {
        // Guest: validate coupon using local cart endpoint
        const rawGuest = hasWindow ? localStorage.getItem("guest_cart") : null;
        const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
        const courseIds: string[] = Array.isArray(parsedGuest)
          ? parsedGuest
              .map((item: any) => item?.id)
              .filter((cid: any) => typeof cid === "string")
          : [];

        if (courseIds.length > 0) {
          const res = await getMyLocalCart(
            courseIds,
            couponToUse || undefined,
            token || undefined
          );
          setCartData(res?.data?.data ?? null);
          setIsCouponApplied(Boolean(couponToUse));
        } else {
          setCartData({ items: [] });
          setIsCouponApplied(false);
        }
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const wishlistHandler = async (id: string) => {
    try {
      let response;
      response = await addToWishlist(id);
      toast.success("Course added to wishlist successfully!");
      cartHandler();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  console.log(cartData,"gfhjk")

  return (
    <div className="my-24  container mx-auto px-4 md:px-6 xl:px-0">
      <h1 className="capitalize text-2xl font-semibold mb-6">Shopping Cart</h1>

      {cartData.items?.length > 0 && (
        <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {cartLoading
              ? Array.from({
                  length:
                    cartData.items.length == 1 ? 1 : cartData.items.length - 1,
                }).map((_, i) => <CartLoader key={i} />)
              : cartData.items.map((item: any,index:any) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row gap-4 border rounded-lg items-start relative"
                  >
                    <img
                      src={item?.course?.courseImages[0]}
                      alt={item?.course?.title}
                      className="w-full sm:w-52 h-44 object-cover rounded-md"
                    />
                    <div className="mt-0 sm:mt-4 px-6 sm:px-0 pb-6">
                      <h2 className="capitalize text-lg font-medium text-gray-900">
                        {item.course.title}
                      </h2>
                      <p className="text-sm text-gray-600 mb-2">
                        {item.author}
                      </p>
                      <p className="text-primary font-semibold mb-2">
                        Rs {item.course.price.toLocaleString()}
                      </p>
                      <div className="flex gap-4 text-sm font-medium mt-8 static sm:absolute bottom-4">
                        <button
                          className="text-primary underline"
                          onClick={() => removeHandler(item.course._id)}
                        >
                          Remove
                        </button>
                        {(typeof window !== "undefined" && localStorage.getItem("auth-token")) &&<button
                          className="text-primary underline"
                          onClick={() => wishlistHandler(item.course._id)}
                        >
                          Add to wishlist
                        </button>}
                      </div>
                    </div>
                  </div>
                ))}
          </div>

          {/* Summary */}
          <div className="bg-primary text-white p-6 rounded-xl h-[500px]">
            {/* Total Section */}
            <p className="text-sm mb-2">Total</p>
            <p className="text-2xl font-semibold mb-4">
              Rs {data?.total?.toLocaleString()}
            </p>

            {/* Coins Checkbox */}
            <label className="flex items-start gap-2 mb-2 text-sm">
              <input
                type="checkbox"
                className="accent-white mt-1"
                checked={useCoins}
                disabled={typeof window !== "undefined" && !localStorage.getItem("auth-token")}
                onChange={async () => {
                  const newValue = !useCoins;
                  setUseCoins(newValue);
                  if (newValue) {
                    // If user enables coins
                    if (availableCoins > 0) {
                      setCoinsToUse(availableCoins); // default all coins
                      await handleDiscount(availableCoins); // call API with explicit value
                    } else {
                      toast.error("No coins available");
                    }
                  } else {
                    // If user disables coins
                    setCoinsToUse("");
                    await handleDiscount(0); // call API again with 0 coins
                  }
                }}
              />
              <span>Use coins for discount</span>
            </label>

            {/* Coin Input */}
            <input
              type="number"
              disabled={
                !useCoins || (typeof window !== "undefined" && !localStorage.getItem("auth-token"))
              }
              value={useCoins ? (coinsToUse === "" ? "" : String(coinsToUse)) : ""}
              onChange={handleCoinInput}
              placeholder="Enter coins"
              className={`w-full px-4 py-2 mb-4 rounded-md bg-green-800 text-white placeholder:text-green-200 outline-none ${
                !useCoins || (typeof window !== "undefined" && !localStorage.getItem("auth-token"))
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            />

            {/* Available Balance */}
            <div className="flex items-center gap-2 text-sm mb-4">
              <FaWallet className="text-white text-base" />
              <span>
                Available balance: <strong>{cartData?.usersCoins} coins</strong>
              </span>
            </div>

            {/* Final Payable */}
            <p className="text-lg font-semibold mb-6">
              Final Payable: Rs {cartData?.payable}
            </p>

            {/* Checkout Button */}
            <button
              className="w-full bg-white text-green-900 font-semibold py-3 rounded-lg hover:bg-gray-100 transition mb-6"
              onClick={handleCheckout}
            >
              {loading ? "Loading..." : "Proceed to Checkout →"}
            </button>

            <hr className="border-white/20 mb-6" />

            {/* Promotions */}
            <h3 className="text-lg font-semibold mb-2 text-center">
              Promotions
            </h3>
            <div className="flex items-center bg-green-800 rounded-md overflow-hidden">
              <input
                type="text"
                placeholder="Enter coupon"
                value={couponCode}
                className={`flex-1 px-4 py-2 bg-transparent text-white placeholder:text-green-200 outline-none ${isCouponApplied ? "opacity-60 cursor-not-allowed" : ""}`}
                onChange={(e) => {
                  if (isCouponApplied) return;
                  setCouponCode(e.target.value);
                }}
              />
              {!isCouponApplied ? (
                <button
                  className={`px-4 py-2 text-white font-medium hover:underline ${!couponCode?.trim() ? "opacity-60 cursor-not-allowed" : ""}`}
                  disabled={!couponCode?.trim()}
                  onClick={() => handleDiscount()}
                >
                  Apply
                </button>
              ) : (
                <button
                  className="px-4 py-2 text-white font-medium hover:underline"
                  onClick={() => {
                    setCouponCode("");
                    setIsCouponApplied(false);
                    const coinsParam = typeof coinsToUse === "number" ? coinsToUse : 0;
                    handleDiscount(coinsParam, "");
                  }}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {!cartLoading && (cartData?.items?.length === 0 || !cartData == null || cartData?.length === 0) && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
            No Data Found
          </h1>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;
