"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { FaCopy } from "react-icons/fa";

import BackButtton from "@/components/auth/BackButtton";
import { getMyGiftCardsApi } from "@/api/user/ApiService";
import { LoadingSpinner } from "@/lib/LoadingSpinner";
import GiftCardSkeleton from "@/components/loader/GiftCardSkeleton";

interface CardId {
  title: string;
  message: string;
  _id: string;
  image: string;
}

interface MyGiftCard {
  _id: string;
  user: string;
  cardId: CardId;
  amount: number;
  coins: number;
  code: string;
  redeemed: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface MyGiftCardResponse {
  data: MyGiftCard[];
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  message: string;
  statusCode: number;
  error: boolean;
}

const MyGiftCard = () => {
  const router = useRouter();
  const [giftCards, setGiftCards] = useState<MyGiftCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGiftCards();
  }, []);

  const fetchGiftCards = async () => {
    try {
      setLoading(true);
      const response = await getMyGiftCardsApi();
      const data: MyGiftCardResponse = response.data;
      setGiftCards(data.data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load gift cards");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Gift card code copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy code");
    }
  };

  if (loading) {
    return (
      <div className="">
        <div className="container mx-auto px-4 py-6">
          <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
            My Gift Cards
          </h2>
          <BackButtton title="My Gift Cards" />
          <GiftCardSkeleton count={6} />
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <div className="container mx-auto px-4 py-6">
        <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
          My Gift Cards
        </h2>
        <BackButtton title="My Gift Cards" />

        {/* Gift Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {giftCards.map((giftCard) => (
            <div key={giftCard._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Gift Card Header */}
              <div className="relative h-48 bg-gradient-to-br from-primary to-primary/80">
                <img
                  src={giftCard.cardId.image}
                  alt={giftCard.cardId.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20" />

                {/* Coins Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {giftCard.coins} coins
                  </div>
                </div>
              </div>

              {/* Gift Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {giftCard.cardId.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {giftCard.cardId.message}
                </p>
                
                {/* Value and Code Section */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {giftCard.coins} coins
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      ${giftCard.amount}
                    </div>
                  </div>
                </div>

                {/* Gift Card Code */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Gift Card Code</p>
                      <p className="text-lg font-mono font-bold text-gray-900">
                        {giftCard.code}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(giftCard.code)}
                      className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                    >
                      <FaCopy className="text-sm" />
                      <span className="text-sm font-medium">Tap to copy</span>
                    </button>
                  </div>
                </div>

                {/* Status */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${giftCard.redeemed ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    <span className="text-sm text-gray-600">
                      {giftCard.redeemed ? 'Redeemed' : 'Available'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(giftCard.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {giftCards.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <FaCopy className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Gift Cards Found
            </h3>
            <p className="text-gray-600 mb-6">
              You haven't purchased any gift cards yet.
            </p>
            <button
              onClick={() => router.push('/buy-gift-card')}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Buy Gift Cards
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyGiftCard;
