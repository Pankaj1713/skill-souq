"use client";

import React, { useEffect, useState } from "react";

import Image from "next/image";
import emptyImage from "@/app/assets/images/empty.svg";
import BackButtton from "@/components/auth/BackButtton";
import { getTransactionsApi } from "@/api/user/ApiService";
import { Transaction } from "@/types/common.types";
import useTranslation from "@/hooks/useTranslation";


const overview = () => {
  const { t } = useTranslation();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
  }, []);

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t('UPDATE.PROFILE_WALLET_PAGE.WALLET')}
      </h2>
      <BackButtton title="Wallet" />

      {/* coin card start */}

      {/* <div className="flex flex-col sm:flex-row items-start  sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5">
        <div className="flex-1 w-full md:w-auto text-center sm:text-left">
      <div className="flex flex-col sm:flex-row items-start  sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5">
        <div className="flex-1 w-full md:w-auto text-center sm:text-start">
          <h6 className="text-base text-[#696E6A] font-semibold">
            Available coins to gift:-
          </h6>
          <div className="flex items-center justify-center sm:justify-start space-x-2 rtl:space-x-reverse mt-1">
            <div>
              <Image src={coinIcon} alt="Coin Icon" />
            </div>
            <p className="text-2xl font-semibold text-[#111111]">100</p>
          </div>
        </div>

        <div className="w-full sm:w-auto">
          <button className="primary-button w-full sm:w-auto">
            Buy More Coins
          </button>
        </div>
      </div> */}
      {/* coin card end */}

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
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#696E6A]">
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F431F]"></div>
                      <span className="ml-2 text-[#696E6A]">
                        {t('UPDATE.PROFILE_WALLET_PAGE.LOADING_TRANSACTIONS')}
                      </span>
                    </div>
                  </td>
                </tr>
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
