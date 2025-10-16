"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import coinIcon from "../../../public/coin-icon.svg";
import emptyImage from "@/app/assets/images/empty.svg";
import BackButtton from "@/components/auth/BackButtton";
import { getTransactionsApi } from "@/api/user/ApiService";

const overview = () => {
  const { t } = useTranslation();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Example of how to use the new transactions API
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await getTransactionsApi({
        type: "course", // Filter by transaction type
        page: 1, // Current page
        limit: 10, // Items per page
      });
      setTransactions(response.data.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Uncomment to fetch real data
    fetchTransactions();
  }, []);

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t('UPDATE.PROFILE_ORDERS_PAGE.ORDERS')}
      </h2>
      <BackButtton title="Orders" />

      {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.SR_NO')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.ORDER_ID')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.DATE_AND_TIME')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.NO_OF_COURSES')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.TOTAL_AMOUNT')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.COINS_USED')}
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium pe-4 text-start whitespace-nowrap">
                  {t('UPDATE.PROFILE_ORDERS_PAGE.ACTION')}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#696E6A]">
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F431F]"></div>
                      <span className="ml-2 text-[#696E6A]">
                        {t('UPDATE.PROFILE_ORDERS_PAGE.LOADING_TRANSACTIONS')}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : transactions?.length === 0 ? (
                <tr className="w-full text-center">
                  <td
                    colSpan={7}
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
                      {t('UPDATE.PROFILE_ORDERS_PAGE.NO_DATA_FOUND')}
                    </h1>
                  </td>
                </tr>
              ) : (
                transactions?.map((transaction: any, index: number) => {
                  // Format date
                  const formatDate = (dateString: string) => {
                    const date = new Date(dateString);
                    return date.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    });
                  };

                  // Format amount with currency
                  const formatAmount = (amount: number, currency: string) => {
                    const currencySymbol = currency === "usd" ? "$" : "Rs.";
                    return `${currencySymbol} ${amount}`;
                  };

                  return (
                    <tr
                      key={transaction._id}
                      className={
                        index % 2 === 0
                          ? "hover:bg-gray-100"
                          : "bg-[#ECF0ED] hover:bg-gray-100"
                      }
                    >
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {index + 1}
                      </td>
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {transaction.transactionId ||
                          `#${transaction._id.slice(-4)}`}
                      </td>
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {formatDate(transaction.createdAt)}
                      </td>
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {transaction.courses ? transaction.courses.length : 0}
                      </td>
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {formatAmount(transaction.amount, transaction.currency)}
                      </td>
                      <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                        {transaction.coins || 0}
                      </td>
                      <td className="p-4">
                        <Image src={coinIcon} alt="Coin Icon" />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* table end */}
    </div>
  );
};

export default overview;
