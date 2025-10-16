"use client";

import React, { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { FaTimes, FaCreditCard } from "react-icons/fa";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";

import { purchaseGiftCardApi } from "@/api/user/ApiService";

interface GiftCard {
  _id: string;
  title: string;
  message: string;
  coins: number;
  amount: number;
  image: string;
}

interface GiftCardPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  giftCard: GiftCard | null;
  onPurchaseSuccess: () => void;
}

const GiftCardPurchaseModal: React.FC<GiftCardPurchaseModalProps> = ({
  isOpen,
  onClose,
  giftCard,
  onPurchaseSuccess,
}) => {
  const [purchasing, setPurchasing] = useState(false);
  const [showCardElement, setShowCardElement] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentData, setPaymentData] = useState<any>(null);
  
  const stripe = useStripe();
  const elements = useElements();

  const handlePurchase = async () => {
    if (!giftCard) return;

    try {
      setPurchasing(true);

      // Get payment intent from API
      const response = await purchaseGiftCardApi(giftCard._id);
      const paymentIntent = response.data?.paymentIntent || response.data?.data?.paymentIntent;

      if (!paymentIntent) {
        toast.error("Failed to initialize payment");
        setPurchasing(false);
        return;
      }

      // Store payment data and show card element
      setPaymentData(response.data);
      setClientSecret(paymentIntent);
      setShowCardElement(true);
      setPurchasing(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to initialize payment");
      setPurchasing(false);
    }
  };

  const handlePaymentConfirm = async () => {
    try {
      setPurchasing(true);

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
        setPurchasing(false);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
      setPurchasing(false);
    }
  };


  if (!isOpen || !giftCard) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">Purchase Gift Card</h3>
          <button
            onClick={onClose}
            disabled={purchasing}
            className="text-gray-400 hover:text-gray-600 text-xl sm:text-2xl disabled:opacity-50"
          >
            <FaTimes />
          </button>
        </div>

        {/* Gift Card Preview */}
        <div className="p-4 sm:p-6">
          <div className="relative h-40 sm:h-48 bg-gradient-to-br from-green-500 to-green-600 rounded-lg overflow-hidden mb-4 sm:mb-6">
            <img
              src={giftCard.image}
              alt={giftCard.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-20" />
            <div className="absolute top-4 left-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                <div className="flex items-center gap-1">
                  <FaCreditCard className="text-green-500 text-sm" />
                  <span className="text-sm font-semibold text-gray-800">
                    Gift Card
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                <span className="text-lg font-bold text-green-600">
                  ${giftCard.amount}
                </span>
              </div>
            </div>
          </div>

          {/* Gift Card Details */}
          <div className="mb-4 sm:mb-6">
            <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
              {giftCard.title}
            </h4>
            <p className="text-gray-600 text-xs sm:text-sm">
              {giftCard.message}
            </p>
          </div>


          {/* Payment Information */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <FaCreditCard className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-gray-600">Payment Required</p>
                <p className="text-2xl font-bold text-blue-600">${giftCard.amount}</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              You will be redirected to a secure payment page to complete your purchase.
            </p>
          </div>

          {/* Purchase Summary */}
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mt-4 sm:mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs sm:text-sm text-gray-600">Gift Card Value:</span>
              <span className="text-sm sm:text-base font-semibold">${giftCard.amount}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs sm:text-sm text-gray-600">Payment Method:</span>
              <span className="text-sm sm:text-base font-semibold">Credit/Debit Card</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between items-center">
              <span className="text-sm sm:text-base font-bold text-gray-900">Total Cost:</span>
              <span className="text-sm sm:text-base font-bold text-green-600">
                ${giftCard.amount}
              </span>
            </div>
          </div>
        </div>

        {/* Stripe Payment Modal */}
        {showCardElement && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-fadeIn">
              {/* Close button */}
              <button
                onClick={() => !purchasing && setShowCardElement(false)}
                disabled={purchasing}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl disabled:opacity-50"
              >
                ×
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

              {/* Payment Amount */}
              <div className="bg-primary/10 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Gift Card Amount</p>
                <p className="text-3xl font-bold text-primary">
                  ${giftCard?.amount}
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
                  disabled={purchasing || !stripe}
                  className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {purchasing ? (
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
                    `Pay $${giftCard?.amount}`
                  )}
                </button>
                <button
                  onClick={() => setShowCardElement(false)}
                  disabled={purchasing}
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

        {/* Action Buttons */}
        <div className="p-4 sm:p-6 border-t bg-gray-50">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={onClose}
              disabled={purchasing}
              className="flex-1 bg-gray-200 text-gray-700 font-medium py-2.5 sm:py-3 px-4 rounded-lg hover:bg-gray-300 transition-all disabled:opacity-50 text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              onClick={handlePurchase}
              disabled={purchasing}
              className="flex-1 py-2.5 sm:py-3 px-4 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base bg-green-600 hover:bg-green-700 text-white"
            >
              {purchasing ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs sm:text-sm">Processing...</span>
                </div>
              ) : (
                "Purchase Gift Card"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftCardPurchaseModal;
