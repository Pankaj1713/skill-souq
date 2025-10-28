"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { FaCreditCard, FaTimes } from "react-icons/fa";
import { Elements, useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import BackButtton from "@/components/auth/BackButtton";
import { getGiftCardsApi, purchaseGiftCardApi } from "@/api/user/ApiService";
import { LoadingSpinner } from "@/lib/LoadingSpinner";
import BuyGiftCardSkeleton from "@/components/loader/BuyGiftCardSkeleton";
import { MyGiftCardSvg } from "@/app/assets/svg";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface GiftCard {
  _id: string;
  title: string;
  message: string;
  coins: number;
  amount: number;
  image: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface GiftCardResponse {
  data: GiftCard[];
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  message: string;
  statusCode: number;
  error: boolean;
}

const BuyGiftCardContent = () => {
  const router = useRouter();
  const [giftCards, setGiftCards] = useState<GiftCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGiftCard, setSelectedGiftCard] = useState<GiftCard | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [purchasingCardId, setPurchasingCardId] = useState<string | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentData, setPaymentData] = useState<any>(null);
  
  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    fetchGiftCards();
  }, []);

  const fetchGiftCards = async () => {
    try {
      setLoading(true);
      const response = await getGiftCardsApi();
      const data: GiftCardResponse = response.data;
      setGiftCards(data.data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load gift cards");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseClick = async (giftCard: GiftCard) => {
    try {
      setPurchasingCardId(giftCard._id);
      setSelectedGiftCard(giftCard);

      // Call API directly to get payment intent
      const response = await purchaseGiftCardApi(giftCard._id);
      const paymentIntent = response.data?.paymentIntent || response.data?.data?.paymentIntent;

      if (!paymentIntent) {
        toast.error("Failed to initialize payment");
        setPurchasingCardId(null);
        return;
      }

      // Store payment data and show payment modal
      setPaymentData(response.data);
      setClientSecret(paymentIntent);
      setShowPaymentModal(true);
      // Keep purchasing state true during payment flow
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to initialize payment");
      setPurchasingCardId(null);
    }
  };

  const handlePaymentConfirm = async () => {
    try {
      setIsProcessingPayment(true);
      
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
        toast.error(error.message || "Payment failed");
        setIsProcessingPayment(false);
      } else if (confirmedPaymentIntent?.status === "succeeded") {
        toast.success("Gift card purchased successfully!");
        setShowPaymentModal(false);
        setSelectedGiftCard(null);
        setPurchasingCardId(null);
        setIsProcessingPayment(false);
        // Optionally redirect or refresh
        router.push("/my-gift-cards");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setIsProcessingPayment(false);
    }
  };

  const handleClosePayment = () => {
    setShowPaymentModal(false);
    setSelectedGiftCard(null);
    setClientSecret("");
    setPaymentData(null);
    setPurchasingCardId(null);
    setIsProcessingPayment(false);
  };

  if (loading) {
    return (
      <div className="">
        <div className="container mx-auto px-4 py-6">
          <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
            Buy a Gift Card
          </h2>
          <BackButtton title="Buy a Gift Card" />
          <BuyGiftCardSkeleton count={6} />
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <div className="container mx-auto px-4 py-6">
        <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
          Buy a Gift Card
        </h2>
        <BackButtton title="Buy a Gift Card" />

        {/* Gift Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {giftCards.map((giftCard) => (
            <div key={giftCard._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Gift Card Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary to-primary/80">
                <img
                  src={giftCard.image}
                  alt={giftCard.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20" />

                {/* Coins Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-[#D3F98B] text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {giftCard.coins} coins
                  </div>
                </div>
              </div>

              {/* Gift Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {giftCard.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {giftCard.message}
                </p>
                
                {/* Value Display */}
                <div className="text-center mb-6">
                  <p className="text-sm text-gray-500 mb-1">Gift Card Value</p>
                  <p className="text-3xl font-bold text-primary">
                    ${giftCard.amount}
                  </p>
                </div>

                {/* Purchase Button */}
                <button
                  onClick={() => handlePurchaseClick(giftCard)}
                  disabled={purchasingCardId === giftCard._id}
                  className="w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 bg-primary hover:bg-primary/90 text-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {purchasingCardId === giftCard._id ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    "Buy Now"
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {giftCards.length === 0 && (
          <div className="text-center py-12">
               <div className="w-60 h-60 mx-auto mb-4 flex items-center justify-center">
              {MyGiftCardSvg}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Gift Cards Available
            </h3>
            <p className="text-gray-600">
              Check back later for new gift card options.
            </p>
          </div>
        )}

        {/* Stripe Payment Modal */}
        {showPaymentModal && selectedGiftCard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-fadeIn">
              {/* Close button */}
              <button
                onClick={handleClosePayment}
                disabled={isProcessingPayment}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl disabled:opacity-50"
              >
                <FaTimes />
              </button>

              {/* Modal Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Complete Payment
                </h3>
                <p className="text-gray-600 text-sm">
                  Secure payment powered by Stripe
                </p>
              </div>

              {/* Gift Card Preview */}
              <div className="mb-6">
                <div className="relative h-32 bg-gradient-to-br from-primary to-primary/80 rounded-lg overflow-hidden">
                  <img
                    src={selectedGiftCard.image}
                    alt={selectedGiftCard.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20" />
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-lg font-bold text-primary">
                        ${selectedGiftCard.amount}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h4 className="font-semibold text-gray-900">{selectedGiftCard.title}</h4>
                  <p className="text-sm text-gray-600">{selectedGiftCard.message}</p>
                </div>
              </div>

              {/* Payment Amount */}
              <div className="bg-primary/10 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Gift Card Amount</p>
                <p className="text-3xl font-bold text-primary">
                  ${selectedGiftCard.amount}
                </p>
              </div>

              {/* Card Element */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Details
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
                  disabled={isProcessingPayment || !stripe}
                  className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessingPayment ? (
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
                      Processing...
                    </>
                  ) : (
                    `Pay $${selectedGiftCard.amount}`
                  )}
                </button>
                <button
                  onClick={handleClosePayment}
                  disabled={isProcessingPayment}
                  className="w-full bg-gray-100 text-gray-700 font-medium py-3 px-4 rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50"
                >
                  Cancel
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
                <span>Secured by Stripe</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const BuyGiftCard = () => {
  return (
    <Elements stripe={stripePromise}>
      <BuyGiftCardContent />
    </Elements>
  );
};

export default BuyGiftCard;