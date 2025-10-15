"use client";

import { useState, useEffect, useCallback } from "react";
import { getFaqsApi } from "@/api/user/ApiService";
import { FAQ, FAQsResponse } from "@/types/common.types";
import useTranslation from "@/hooks/useTranslation";


interface DynamicFAQProps {
  className?: string;
}

const DynamicFAQ: React.FC<DynamicFAQProps> = ({ className = "" }) => {
    const { t } = useTranslation();

  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});
  const [availableTypes, setAvailableTypes] = useState<string[]>([]);

  const limit = 10;

  // Debounced search function
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (search: string) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setSearchTerm(search);
          setCurrentPage(1);
        }, 500);
      };
    })(),
    []
  );

  const fetchFAQs = async (page: number = 1, search: string = "", type: string = "") => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getFaqsApi({
        page,
        limit,
        search: search || undefined,
        type: type || undefined,
      });

      const data: FAQsResponse = response.data;
      setFaqs(data.data);
      setTotalPages(data.totalPages);
      
      // Extract unique types from the data
      const types = [...new Set(data.data.map(faq => faq.category))];
      setAvailableTypes(types);
    } catch (err) {
      setError("Failed to load FAQs. Please try again.");
      console.error("Error fetching FAQs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFAQs(currentPage, searchTerm, selectedType);
  }, [currentPage, searchTerm, selectedType]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 mx-1 rounded-lg text-sm font-medium transition-colors ${
            i === currentPage
              ? "bg-primary text-white"
              : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
          }`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex justify-center items-center mt-8 space-x-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t('UPDATE.DYNAMIC_FAQ.PREVIOUS')}
        </button>
        {pages}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t('UPDATE.DYNAMIC_FAQ.NEXT')}
        </button>
      </div>
    );
  };

  if (loading && faqs.length === 0) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">{error}</div>
        <button
          onClick={() => fetchFAQs(currentPage, searchTerm, selectedType)}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          {t('UPDATE.DYNAMIC_FAQ.TRY_AGAIN')}
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Search and Filter Section */}
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            placeholder={t('UPDATE.DYNAMIC_FAQ.SEARCH_FOR_SOLUTION')}
            onChange={handleSearchChange}
            className="w-full h-[50px] px-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:border-primary text-[#111111]"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Type Filter */}
        {availableTypes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleTypeChange("")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedType === ""
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
              }`}
            >
              {t('UPDATE.DYNAMIC_FAQ.ALL_TYPES')}
            </button>
            {/* {availableTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedType === type
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
                }`}
              >
                {type}
              </button>
            ))} */}
          </div>
        )}
      </div>

      {/* FAQ Items */}
      <div className="space-y-3">
        {faqs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">{t('UPDATE.DYNAMIC_FAQ.NO_FAQS')}</div>
            <div className="text-gray-400 text-sm mt-2">
              {t('UPDATE.DYNAMIC_FAQ.TRY_ADJUSTING')}
            </div>
          </div>
        ) : (
          faqs.map((faq) => (
            <div
              key={faq._id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-lg transition-colors"
                onClick={() => toggleItem(faq._id)}
              >
                <div className="flex-1 pr-4">
                  <div className="text-lg font-medium text-gray-900 mb-1">
                    {faq.ques}
                  </div>
                  <div className="text-sm text-gray-500 capitalize">
                    {faq.category}
                  </div>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                    openItems[faq._id] ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItems[faq._id] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-4 text-gray-600 leading-relaxed border-t border-gray-100">
                  {faq.ans}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {renderPagination()}

      {/* Loading indicator for pagination */}
      {loading && faqs.length > 0 && (
        <div className="flex justify-center items-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
        </div>
      )}
    </div>
  );
};

export default DynamicFAQ;
