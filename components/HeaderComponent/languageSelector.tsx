import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useRouter } from "next/router";

const languages = [
  { lang: "English", country: "United Kingdom" },
  { lang: "Arabic", country: "United Arab Emirates" },
];

type Language = "English" | "Arabic";

const currencyMap: Record<
  Language,
  { country: string; code: string; symbol: string }[]
> = {
  English: [
    { country: "United States", code: "USD", symbol: "$" },
    { country: "United Kingdom", code: "GBP", symbol: "£" },
    { country: "India", code: "INR", symbol: "₹" },
  ],
  Arabic: [
    { country: "United Arab Emirates", code: "AED", symbol: "د.إ" },
    { country: "Saudi Arabia", code: "SAR", symbol: "ر.س" },
    { country: "Egypt", code: "EGP", symbol: "£" },
  ],
};

interface LanguageSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"language" | "currency">(
    "language"
  );
  const [selectedLang, setSelectedLang] = useState<Language>("English");
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    "USD"
  );

  const router = useRouter();
  const changeLanguage = (lng: any) => {
    router.push(router.asPath, router.asPath, { locale: lng });
    onClose();
  };

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl relative"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
            >
              <X />
            </button>

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <button
                className={`px-4 py-2 rounded ${
                  activeTab === "language"
                    ? "bg-primary text-white"
                    : "border border-primary text-primary"
                }`}
                onClick={() => setActiveTab("language")}
              >
                Language & Region
              </button>
              <button
                className={`px-4 py-2 rounded ${
                  activeTab === "currency"
                    ? "bg-primary text-white"
                    : "border border-primary text-primary"
                }`}
                onClick={() => setActiveTab("currency")}
              >
                Currency
              </button>
            </div>

            {/* Content Wrapper with min-height for stable layout */}
            <div className="min-h-[200px]">
              {activeTab === "language" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {languages.map((item, index) => {
                    const isSelected = item.lang === selectedLang;
                    return (
                      <div
                        key={index}
                        onClick={() => setSelectedLang(item.lang as Language)}
                        className={`cursor-pointer border rounded-lg p-4 transition ${
                          isSelected
                            ? "bg-black text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <p className="font-semibold">{item.lang}</p>
                        <p className="text-sm text-gray-500">{item.country}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "currency" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {currencyMap[selectedLang].map((currency, i) => {
                    const isSelected = currency.code === selectedCurrency;
                    return (
                      <div
                        key={i}
                        onClick={() => setSelectedCurrency(currency.code)}
                        className={`border rounded-lg p-4 font-medium cursor-pointer transition 
        ${isSelected ? "bg-black text-white" : "hover:bg-gray-100"}`}
                      >
                        <p className="text-sm text-gray-500">
                          {currency.country}
                        </p>
                        <p className="text-lg font-semibold mt-1">
                          {currency.code}{" "}
                          <span className="ml-1">{currency.symbol}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageSelectorModal;
