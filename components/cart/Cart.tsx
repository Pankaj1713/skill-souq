"use client";

import React, { useState } from "react";
import { FaWallet } from "react-icons/fa";
import { toast } from "sonner";
import Image from "next/image";
import { useRouter } from "next/navigation";

import CartLoader from "../loader/CartLoader";
import {
  checkoutCartSingleCourse,
  getCartData,
  removeFromCart,
} from "@/api/user/ApiService";
import emptyImage from "@/app/assets/images/empty.svg";

const ShoppingCart = ({ data }: any) => {
  const router = useRouter();
  const [cartLoading, setCartLoading] = useState(false);
  const [cartData, setCartData] = useState(data || []);
  const [useCoins, setUseCoins] = useState(false);
  const [coinsToUse, setCoinsToUse] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);

  const availableCoins = 20;

  // ✅ Calculate totals dynamically
  const totalAmount = cartData.reduce(
    (sum: number, item: any) => sum + (item.course?.price || 0),
    0
  );

  const discount = useCoins
    ? Math.min(coinsToUse, availableCoins, totalAmount)
    : 0;
  const finalAmount = totalAmount - discount;

  const removeHandler = async (id: string) => {
    setCartLoading(true);
    try {
      const response = await removeFromCart(id);
      toast.success("Course removed from cart successfully!");
      cartHandler(); // Refresh cart
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setCartLoading(false);
    }
  };

  const cartHandler = async () => {
    setCartLoading(true);
    try {
      const response = await getCartData();
      setCartData(response.data.data);
    } catch (error: any) {
      console.error(error);
    } finally {
      setCartLoading(false);
    }
  };

  // ✅ Handle coin input
  const handleCoinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);

    if (isNaN(value) || value < 0) {
      setCoinsToUse(0);
      return;
    }

    if (value > availableCoins) {
      toast.error(`You only have ${availableCoins} coins.`);
      setCoinsToUse(availableCoins);
      return;
    }

    if (value > totalAmount) {
      toast.error(`You cannot use more coins than the total amount.`);
      setCoinsToUse(totalAmount);
      return;
    }

    setCoinsToUse(value);
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await checkoutCartSingleCourse({
        coins: coinsToUse,
        payable: totalAmount,
        couponCode: couponCode,
      });
      toast.success("Checkout successful!");
      router.push("/my-courses");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="px-12 my-24 w-full">
      <h1 className="text-2xl font-semibold mb-6">Shopping Cart</h1>

      {cartData?.length > 0 && (
        <div className="grid grid-cols-[3fr_1fr] gap-8">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartLoading
              ? Array.from({
                  length: cartData.length == 1 ? 1 : cartData.length - 1,
                }).map((_, i) => <CartLoader key={i} />)
              : cartData.map((item: any) => (
                  <div
                    key={item._id}
                    className="flex gap-4 border rounded-lg items-start"
                  >
                    <img
                      src={item.course.courseImages[0]}
                      alt={item.course.title}
                      className="w-52 h-40 object-cover rounded-md"
                    />
                    <div className="mt-4">
                      <h2 className="text-lg font-medium text-gray-900">
                        {item.course.title}
                      </h2>
                      <p className="text-sm text-gray-600 mb-2">
                        {item.author}
                      </p>
                      <p className="text-primary font-semibold mb-2">
                        Rs {item.course.price.toLocaleString()}
                      </p>
                      <div className="flex gap-4 text-sm font-medium mt-8">
                        <button
                          className="text-primary underline"
                          onClick={() => removeHandler(item.course._id)}
                        >
                          Remove
                        </button>
                        <button className="text-primary underline">
                          Add to wishlist
                        </button>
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
              Rs {totalAmount.toLocaleString()}
            </p>

            {/* Coins Checkbox */}
            <label className="flex items-start gap-2 mb-2 text-sm">
              <input
                type="checkbox"
                className="accent-white mt-1"
                checked={useCoins}
                onChange={() => {
                  setUseCoins(!useCoins);
                  if (!useCoins) {
                    setCoinsToUse(availableCoins); // default all coins
                  } else {
                    setCoinsToUse(0);
                  }
                }}
              />
              <span>Use coins for discount</span>
            </label>

            {/* Coin Input */}
            <input
              type="number"
              disabled={!useCoins}
              value={coinsToUse}
              onChange={handleCoinInput}
              placeholder="Enter coins"
              className={`w-full px-4 py-2 mb-4 rounded-md bg-green-800 text-white placeholder:text-green-200 outline-none ${
                !useCoins ? "opacity-50 cursor-not-allowed" : ""
              }`}
            />

            {/* Available Balance */}
            <div className="flex items-center gap-2 text-sm mb-4">
              <FaWallet className="text-white text-base" />
              <span>
                Available balance: <strong>{availableCoins} coins</strong>
              </span>
            </div>

            {/* Final Payable */}
            <p className="text-lg font-semibold mb-6">
              Final Payable: Rs {finalAmount.toLocaleString()}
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
                className="flex-1 px-4 py-2 bg-transparent text-white placeholder:text-green-200 outline-none"
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button className="px-4 py-2 text-white font-medium hover:underline">
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
      {!cartLoading && cartData?.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto ">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="mx-auto text-3xl font-bold text-secondary">
            No Data Found
          </h1>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;
