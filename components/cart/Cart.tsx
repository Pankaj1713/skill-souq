"use client";

import React, { useRef, useState } from "react";
import { FaWallet } from "react-icons/fa";
import { toast } from "sonner";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import useTranslation from "@/hooks/useTranslation";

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
    const { t } = useTranslation();

  const router = useRouter();
  const [cartLoading, setCartLoading] = useState(false);
  const [cartData, setCartData] = useState(data || []);
  const [useCoins, setUseCoins] = useState(false);
  const [coinsToUse, setCoinsToUse] = useState<number | "">("");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [showCardElement, setShowCardElement] = useState(false);
  const [clientSecret, setClientSecret] = useState("");

  const availableCoins = data?.usersCoins;
  const payable = data?.payable;

  const removeHandler = async (id: string) => {
    try {
      setCartLoading(true);
      const hasWindow = typeof window !== "undefined";
      const token = hasWindow ? localStorage.getItem("auth-token") : null;

      if (token) {
        await removeFromCart(id);
        toast.success(t('UPDATE.CART_CART_PAGE.COURSES_REMOVED'));
        await cartHandler();
      } else {
        // Guest flow: update localStorage and re-fetch guest cart
        const rawGuest = hasWindow ? localStorage.getItem("guest_cart") : null;
        const parsedGuest = rawGuest ? JSON.parse(rawGuest) : [];
        const updated = Array.isArray(parsedGuest)
          ? parsedGuest.filter((item: any) => item?.id !== id)
          : [];
        localStorage.setItem("guest_cart", JSON.stringify(updated));
        toast.success(t('UPDATE.CART_CART_PAGE.COURSES_REMOVED'));
        await cartHandler();
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t('UPDATE.CART_CART_PAGE.SOMETHING_WENT_WRONG'));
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
      if (discountDebounceRef.current)
        clearTimeout(discountDebounceRef.current);
      // Do not call API on empty; treat as 0 once user applies or toggles
      return;
    }

    // Parse and clamp
    const parsed = Math.max(0, Math.floor(Number(raw)) || 0);
    if (parsed > availableCoins) {
      toast.error(`t('UPDATE.CART_CART_PAGE.YOU_ONLY_HAVE')${availableCoins} t('UPDATE.CART_CART_PAGE.COINS')`);
      setCoinsToUse(availableCoins);
      if (discountDebounceRef.current)
        clearTimeout(discountDebounceRef.current);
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

      // If payable is 0 (fully paid with coins), skip Stripe
      if (payable === 0) {
        const response = await checkoutCartSingleCourse({
          coins: coinsToUse,
          payable: payable,
          couponCode: couponCode,
        });
        toast.success(t('UPDATE.CART_CART_PAGE.CHECKOUT_SUCCESSFULLY'));
        router.push("/my-courses");
        return;
      }

      // Call API to create payment intent
      const response = await checkoutCartSingleCourse({
        coins: coinsToUse,
        payable: payable,
        couponCode: couponCode,
      });

      // Check different possible response structures
      const paymentIntent =
        response.data?.data?.paymentIntent ||
        response.data?.paymentIntent ||
        response.data?.data?.data?.paymentIntent;

      if (!paymentIntent) {
        toast.error(t('UPDATE.CART_CART_PAGE.FAILED_TO_INITIATE_PAYMENT'));
        setLoading(false);
        return;
      }

      // Show payment modal
      setClientSecret(paymentIntent);
      setShowCardElement(true);
      setLoading(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t('UPDATE.CART_CART_PAGE.SOMETHING_WENT_WRONG'));
      setLoading(false);
    }
  };

  const handlePaymentConfirm = async () => {
    try {
      setLoading(true);

      if (!stripe || !elements) {
        throw new Error("Stripe has not loaded yet");
      }

      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        throw new Error("Card element not found");
      }

      // Confirm the payment with card details
      const { error, paymentIntent: confirmedPaymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
          },
        });

      if (error) {
        toast.error(error.message || t('UPDATE.CART_CART_PAGE.PAYMENT_FAILED'));
        setLoading(false);
      } else if (confirmedPaymentIntent?.status === "succeeded") {
        toast.success(t('UPDATE.CART_CART_PAGE.CHECKOUT_SUCCESSFULLY'));
        router.push("/my-courses");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t('UPDATE.CART_CART_PAGE.SOMETHING_WENT_WRONG'));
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

      const couponToUse =
        overrideCouponCode !== undefined ? overrideCouponCode : couponCode;
      if (token) {
        const coinsParamRaw =
          overrideCoins !== undefined ? overrideCoins : coinsToUse;
        const coinsParam =
          typeof coinsParamRaw === "number" ? coinsParamRaw : 0;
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
      toast.error(error?.response?.data?.message || t('UPDATE.CART_CART_PAGE.SOMETHING_WENT_WRONG'));
    }
  };

  const wishlistHandler = async (id: string) => {
    try {
      let response;
      response = await addToWishlist(id);
      toast.success(t('UPDATE.CART_CART_PAGE.COURSES_ADDED_TO'));
      cartHandler();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || t('UPDATE.CART_CART_PAGE.SOMETHING_WENT_WRONG'));
    }
  };

  return (
    <div className="my-24  container mx-auto px-4 md:px-6 xl:px-0">
      <h1 className="capitalize text-2xl font-semibold mb-6">{t('UPDATE.CART_CART_PAGE.SHOPPING_CART')}</h1>

      {/* Payment Modal/Popup */}
      {showCardElement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-fadeIn">
            {/* Close button */}
            <button
              onClick={() => !loading && setShowCardElement(false)}
              disabled={loading}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl disabled:opacity-50"
            >
              ×
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {t('UPDATE.CART_CART_PAGE.COMPLETE_PAYMENT')}
              </h3>
              <p className="text-gray-600 text-sm">
                {t('UPDATE.CART_CART_PAGE.SECURE_PAYMENT')}
              </p>
            </div>

            {/* Payment Amount */}
            <div className="bg-primary/10 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">{t('UPDATE.CART_CART_PAGE.TOTAL_AMOUNT')}</p>
              <p className="text-3xl font-bold text-primary">
                {t('UPDATE.CART_CART_PAGE.RS')} {cartData?.payable}
              </p>
            </div>

            {/* Card Element */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('UPDATE.CART_CART_PAGE.CARD_DETAILS')}
              </label>
              <div className="border-2 border-gray-300 rounded-lg p-4 focus-within:border-primary transition-colors">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#1f2937",
                        fontFamily: "system-ui, sans-serif",
                        "::placeholder": {
                          color: "#9ca3af",
                        },
                      },
                      invalid: {
                        color: "#ef4444",
                        iconColor: "#ef4444",
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handlePaymentConfirm}
                disabled={loading || !stripe}
                className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    {t('UPDATE.CART_CART_PAGE.PROCESSING')}
                  </>
                ) : (
                  `t('UPDATE.CART_CART_PAGE.PAY')${cartData?.payable}`
                )}
              </button>
              <button
                onClick={() => setShowCardElement(false)}
                disabled={loading}
                className="w-full bg-gray-100 text-gray-700 font-medium py-3 px-4 rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50"
              >
                {t('UPDATE.CART_CART_PAGE.CANCEL')}
              </button>
            </div>

            {/* Security Badge */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{t('UPDATE.CART_CART_PAGE.SECURED_BY_STRIPE')}</span>
            </div>
          </div>
        </div>
      )}

      {cartData.items?.length > 0 && (
        <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {cartLoading
              ? Array.from({
                  length:
                    cartData.items.length == 1 ? 1 : cartData.items.length - 1,
                }).map((_, i) => <CartLoader key={i} />)
              : cartData.items.map((item: any, index: any) => (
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
                        {t('UPDATE.CART_CART_PAGE.RS')} {item.course.price.toLocaleString()}
                      </p>
                      <div className="flex gap-4 text-sm font-medium mt-8 static sm:absolute bottom-4">
                        <button
                          className="text-primary underline"
                          onClick={() => removeHandler(item.course._id)}
                        >
                          {t('UPDATE.CART_CART_PAGE.REMOVE')}
                        </button>
                        {typeof window !== "undefined" &&
                          localStorage.getItem("auth-token") && (
                            <button
                              className="text-primary underline"
                              onClick={() => wishlistHandler(item.course._id)}
                            >
                              {t('UPDATE.CART_CART_PAGE.ADD_TO_WISHLIST')}
                            </button>
                          )}
                      </div>
                    </div>
                  </div>
                ))}
          </div>

          {/* Summary */}
          <div className="bg-primary text-white p-6 rounded-xl h-[500px]">
            {/* Total Section */}
            <p className="text-sm mb-2">{t('UPDATE.CART_CART_PAGE.TOTAL')}</p>
            <p className="text-2xl font-semibold mb-4">
              {t('UPDATE.CART_CART_PAGE.RS')} {data?.total?.toLocaleString()}
            </p>

            {/* Coins Checkbox */}
            <label className="flex items-start gap-2 mb-2 text-sm">
              <input
                type="checkbox"
                className="accent-white mt-1"
                checked={useCoins}
                disabled={
                  typeof window !== "undefined" &&
                  !localStorage.getItem("auth-token")
                }
                onChange={async () => {
                  const newValue = !useCoins;
                  setUseCoins(newValue);
                  if (newValue) {
                    // If user enables coins
                    if (availableCoins > 0) {
                      setCoinsToUse(availableCoins); // default all coins
                      await handleDiscount(availableCoins); // call API with explicit value
                    } else {
                      toast.error(t('UPDATE.CART_CART_PAGE.NO_COINS_AVAILABLE'));
                    }
                  } else {
                    // If user disables coins
                    setCoinsToUse("");
                    await handleDiscount(0); // call API again with 0 coins
                  }
                }}
              />
              <span>{t('UPDATE.CART_CART_PAGE.USE_COINS_FOR_DISCOUNT')}</span>
            </label>

            {/* Coin Input */}
            <input
              type="number"
              disabled={
                !useCoins ||
                (typeof window !== "undefined" &&
                  !localStorage.getItem("auth-token"))
              }
              value={
                useCoins ? (coinsToUse === "" ? "" : String(coinsToUse)) : ""
              }
              onChange={handleCoinInput}
              placeholder={t('UPDATE.CART_CART_PAGE.ENTER_COINS')}
              className={`w-full px-4 py-2 mb-4 rounded-md bg-green-800 text-white placeholder:text-green-200 outline-none ${
                !useCoins ||
                (typeof window !== "undefined" &&
                  !localStorage.getItem("auth-token"))
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            />

            {/* Available Balance */}
            <div className="flex items-center gap-2 text-sm mb-4">
              <FaWallet className="text-white text-base" />
              <span>
                {t('UPDATE.CART_CART_PAGE.AVAILABLE_BALANCE')}: <strong>{cartData?.usersCoins} {t('UPDATE.CART_CART_PAGE.COINS')}</strong>
              </span>
            </div>

            {/* Final Payable */}
            <p className="text-lg font-semibold mb-6">
              {t('UPDATE.CART_CART_PAGE.FINAL_PAYABLE')} {cartData?.payable}
            </p>

            {/* Checkout Button */}
            <button
              className="w-full bg-white text-green-900 font-semibold py-3 rounded-lg hover:bg-gray-100 transition mb-6"
              onClick={handleCheckout}
            >
              {loading ? t('UPDATE.CART_CART_PAGE.LOADING') : t('UPDATE.CART_CART_PAGE.PROCEED_TO_CHECKOUT')}
            </button>

            <hr className="border-white/20 mb-6" />

            {/* Promotions */}
            <h3 className="text-lg font-semibold mb-2 text-center">
              {t('UPDATE.CART_CART_PAGE.PROMOTIONS')}
            </h3>
            <div className="flex items-center bg-green-800 rounded-md overflow-hidden">
              <input
                type="text"
                placeholder={t('UPDATE.CART_CART_PAGE.ENTER_COUPON')}
                value={couponCode}
                className={`flex-1 px-4 py-2 bg-transparent text-white placeholder:text-green-200 outline-none ${
                  isCouponApplied ? "opacity-60 cursor-not-allowed" : ""
                }`}
                onChange={(e) => {
                  if (isCouponApplied) return;
                  setCouponCode(e.target.value);
                }}
              />
              {!isCouponApplied ? (
                <button
                  className={`px-4 py-2 text-white font-medium hover:underline ${
                    !couponCode?.trim() ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                  disabled={!couponCode?.trim()}
                  onClick={() => handleDiscount()}
                >
                  {t('UPDATE.CART_CART_PAGE.APPLY')}
                </button>
              ) : (
                <button
                  className="px-4 py-2 text-white font-medium hover:underline"
                  onClick={() => {
                    setCouponCode("");
                    setIsCouponApplied(false);
                    const coinsParam =
                      typeof coinsToUse === "number" ? coinsToUse : 0;
                    handleDiscount(coinsParam, "");
                  }}
                >
                  {t('UPDATE.CART_CART_PAGE.REMOVE')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {!cartLoading &&
        (cartData?.items?.length === 0 ||
          !cartData == null ||
          cartData?.length === 0) && (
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
