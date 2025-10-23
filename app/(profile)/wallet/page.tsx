"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import coinIcon from "../../../public/coin-icon.svg";
import emptyImage from "@/app/assets/images/empty.svg";
import BackButtton from "@/components/auth/BackButtton";
import TableSkeletonLoader from "@/components/loader/TableSkeletonLoader";
import WalletCardSkeleton from "@/components/loader/WalletCardSkeleton";
import { getTransactionsApi, redeemGiftCardApi, getProfileApi } from "@/api/user/ApiService";
import { Transaction } from "@/types/common.types";
import { useAppSelector, useAppDispatch } from "@/store/store";
import { setProfile, updateWalletBalance } from "@/store/slice/profileSlice";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";

const overview = () => {
  const { t } = useTranslation();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [redeemCode, setRedeemCode] = useState("");
  const [redeemLoading, setRedeemLoading] = useState(false);
  
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.profile);

  // Fetch transactions from API
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTransactionsApi({
        type: "coins", // Filter by transaction type
        page: 1, // Current page
        limit: 10, // Items per page
      });
      setTransactions(response.data.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setError("Failed to load transactions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle gift card redemption
  const handleRedeem = async () => {
    if (!redeemCode.trim()) {
      toast.error("Please enter a gift card code");
      return;
    }

    try {
      setRedeemLoading(true);
      
      const response = await redeemGiftCardApi(redeemCode.trim());
      
      // Update profile with new wallet balance
      if (response.data?.data?.wallet !== undefined) {
        dispatch(updateWalletBalance(response.data.data.wallet));
      }
      
      // Refresh profile data
      const profileResponse = await getProfileApi();
      dispatch(setProfile(profileResponse.data.data));
      
      toast.success(`Successfully redeemed! You received ${response.data?.data?.coinsAdded || 0} coins.`);
      setRedeemCode("");
      
      // Refresh transactions
      fetchTransactions();
      
    } catch (error: any) {
      console.error("Error redeeming gift card:", error);
      toast.error(error.response?.data?.message || "Failed to redeem gift card. Please try again.");
    } finally {
      setRedeemLoading(false);
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Get transaction description based on type and transaction type
  const getTransactionDescription = (transaction: Transaction) => {
    if (transaction.transactionType === "credit") {
      return "Credited";
    } else {
      return "Debited";
    }
  };

  // Get transaction source/description
  const getTransactionSource = (transaction: Transaction) => {
    if (transaction.transactionType === "credit") {
      return "Gifted";
    } else {
      return "Course purchase";
    }
  };

  useEffect(() => {
    fetchTransactions();
    // Fetch profile to ensure coins are up to date
    const fetchProfile = async () => {
      try {
        const response = await getProfileApi();
        dispatch(setProfile(response.data.data));
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, [dispatch]);

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t('UPDATE.PROFILE_WALLET_PAGE.WALLET')}
      </h2>
      <BackButtton title="Wallet" />

      {/* coin card start */}
      {loading ? (
        <WalletCardSkeleton />
      ) : (
        <div className="flex flex-col sm:flex-row items-start  sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5">
          <div className="flex-1 w-full md:w-auto text-center sm:text-start">
            <h6 className="text-base text-[#696E6A] font-semibold">
              Available coins
            </h6>
            <div className="flex items-center justify-center sm:justify-start space-x-2 rtl:space-x-reverse mt-1">
              <div>
                <Image src={coinIcon} alt="Coin Icon" />
              </div>
              <p className="text-2xl font-semibold text-[#111111]">{profile?.wallet || 0}</p>
            </div>
          </div>
        </div>
      )}
      {/* coin card end */}

      {/* Redeem Gift Card Section */}
      <div className="mt-6">
        <h4 className="text-lg text-[#111111] font-semibold mb-3">
          Redeem Gift Card
        </h4>
        
        <div className="">
          {loading ? (
            <div className="flex flex-col sm:flex-row gap-3 animate-pulse">
              <div className="flex-1">
                <div className="h-12 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="h-12 bg-gray-200 rounded-lg w-24"></div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter gift card code"
                  value={redeemCode}
                  onChange={(e) => setRedeemCode(e.target.value)}
                  className="w-full px-4 py-3 border border-[#D6DCD8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent"
                  disabled={redeemLoading}
                />
              </div>
              <button
                onClick={handleRedeem}
                disabled={redeemLoading || !redeemCode.trim()}
                className="px-6 py-3 bg-[#0F431F] text-white rounded-lg font-semibold hover:bg-[#0a2e15] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {redeemLoading ? "Redeeming..." : "Redeem"}
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Redeem Gift Card Section end */}

      {/* table start */}
      <div className="mt-8">
        <h4 className="text-lg text-[#111111] font-semibold mb-3">
          {t('UPDATE.PROFILE_WALLET_PAGE.TRANSACTION_HISTORY')}
        </h4>

        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_WALLET_PAGE.SR_NO')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_WALLET_PAGE.DATE')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_WALLET_PAGE.STATUS')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_WALLET_PAGE.CREDITED_BY')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_WALLET_PAGE.COINS')}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <TableSkeletonLoader rows={5} columns={5} />
              ) : transactions.length === 0 ? (
                <tr className="w-full text-center">
                  <td
                    colSpan={5}
                    className="w-full gap-8 mt-8 h-[40vh] text-center"
                  >
                    <Image
                      src={emptyImage}
                      alt="empty"
                      width={164}
                      height={160}
                      className="mx-auto text-center mb-4"
                    />
                    <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
                      {t('UPDATE.PROFILE_WALLET_PAGE.NO_DATA_FOUND')}
                    </h1>
                  </td>
                </tr>
              ) : (
                transactions.map((transaction, index) => (
                  <tr
                    key={transaction._id}
                    className={`${
                      index % 2 === 1 ? "bg-[#ECF0ED]" : ""
                    } hover:bg-gray-100`}
                  >
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {index + 1}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {formatDate(transaction.createdAt)}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded text-sm font-medium tracking-wide text-white whitespace-nowrap ${
                          transaction.transactionType === "credit"
                            ? "bg-[#0F431F]"
                            : "bg-[#FF4242]"
                        }`}
                      >
                        {getTransactionDescription(transaction)}
                      </span>
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {getTransactionSource(transaction)}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {transaction.coins}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default overview;
