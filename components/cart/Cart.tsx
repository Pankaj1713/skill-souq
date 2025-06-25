"use client";

import Image from "next/image";
import React, { useState } from "react";
import { FaWallet } from "react-icons/fa";

import HeaderImage from "../../app/assets/images/course-detail.svg";

const cartItems = [
  {
    id: 1,
    title: "Artificial Intelligence in Project Management",
    author: "Daniel Bourke",
    price: 2685,
    image: "/images/course1.jpg",
  },
  {
    id: 2,
    title: "100 Days of Code: Complete Python Program...",
    author: "Daniel Bourke",
    price: 2685,
    image: "/images/course2.jpg",
  },
  {
    id: 3,
    title: "100 Days of Code: Complete Python Program...",
    author: "Daniel Bourke",
    price: 2685,
    image: "/images/course3.jpg",
  },
  {
    id: 4,
    title: "100 Days of Code: Complete Python Program...",
    author: "Daniel Bourke",
    price: 2685,
    image: "/images/course3.jpg",
  },
];

const ShoppingCart = () => {
  const [useCoins, setUseCoins] = useState(true);
  const totalAmount = 8055;
  const discount = 55;
  const finalAmount = totalAmount - discount;
  const availableCoins = 20;

  return (
    <div className="px-12 my-24 w-full">
      <h1 className="text-2xl font-semibold mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-[3fr_1fr] gap-8">
        {/* Cart Items - 75% */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4  border rounded-lg items-start"
            >
              <Image
                src={HeaderImage}
                alt={item.title}
                className="w-52 h-40 object-cover rounded-md"
              />
              <div className="mt-4">
                <h2 className="text-lg font-medium text-gray-900">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{item.author}</p>
                <p className="text-primary font-semibold mb-2">
                  Rs {item.price.toLocaleString()}
                </p>
                <div className="flex gap-4 text-sm font-medium mt-8">
                  <button className="text-primary underline">Remove</button>
                  <button className="text-primary underline">
                    Add to wishlist
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card - 25% */}
        <div className="bg-primary text-white p-6 rounded-xl h-[450px]">
          {/* Total Section */}
          <p className="text-sm mb-2">Total</p>
          <p className="text-2xl font-semibold mb-4">
            Rs {totalAmount.toLocaleString()}
          </p>

          {/* Coins Checkbox */}
          <label className="flex items-start gap-2 mb-4 text-sm">
            <input
              type="checkbox"
              className="accent-white mt-1"
              checked={useCoins}
              onChange={() => setUseCoins(!useCoins)}
            />
            <span>
              Use <strong>{availableCoins} coins</strong> and pay{" "}
              <strong>Rs {finalAmount.toLocaleString()}</strong>
            </span>
          </label>

          {/* Coin Input */}
          <input
            type="text"
            disabled={!useCoins}
            placeholder="Enter no of coins you want to use"
            className={`w-full px-4 py-2 mb-4 rounded-md bg-green-800 text-white placeholder:text-green-200 outline-none ${
              !useCoins ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />

          {/* Available Balance */}
          <div className="flex items-center gap-2 text-sm mb-6">
            <FaWallet className="text-white text-base" />
            <span>
              Available balance: <strong>{availableCoins} coins</strong>
            </span>
          </div>

          {/* Checkout Button */}
          <button className="w-full bg-white text-green-900 font-semibold py-3 rounded-lg hover:bg-gray-100 transition mb-6">
            Proceed to Checkout →
          </button>

          <hr className="border-white/20 mb-6" />

          {/* Promotions */}
          <h3 className="text-lg font-semibold mb-2 text-center">Promotions</h3>
          <div className="flex items-center bg-green-800 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Enter coupon"
              className="flex-1 px-4 py-2 bg-transparent text-white placeholder:text-green-200 outline-none"
            />
            <button className="px-4 py-2 text-white font-medium hover:underline">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
