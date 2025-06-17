import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const languages = [
  { lang: "English", country: "United Kingdom" },
  { lang: "Arabic", country: "United Arab Emirates" },
];

type Language = "English" | "Arabic";

const currencyMap: Record<Language, string[]> = {
  English: ["USD", "GBP", "INR"],
  Arabic: ["AED", "SAR", "EGP"],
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            initial={{ y: "-50%", opacity: 0, scale: 0.95 }}
            animate={{ y: "0%", opacity: 1, scale: 1 }}
            exit={{ y: "-30%", opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Close button */}
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-black text-xl font-bold"
              >
                &times;
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <button
                className={`px-4 py-2 rounded ${
                  activeTab === "language"
                    ? "bg-primary text-white"
                    : "border border-blue-500 text-blue-600"
                }`}
                onClick={() => setActiveTab("language")}
              >
                Language & Region
              </button>
              <button
                className={`px-4 py-2 rounded ${
                  activeTab === "currency"
                    ? "bg-primary text-white"
                    : "border border-blue-500 text-blue-600"
                }`}
                onClick={() => setActiveTab("currency")}
              >
                Currency
              </button>
            </div>

            {/* Language */}
            {activeTab === "language" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {languages.map((item, index) => {
                  const isSelected = item.lang === selectedLang;
                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedLang(item.lang as Language)}
                      className={`cursor-pointer border rounded-lg p-4 transition ${
                        isSelected ? "bg-black text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      <p className="font-semibold">{item.lang}</p>
                      <p className="text-sm text-gray-500">{item.country}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Currency */}
            {activeTab === "currency" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {currencyMap[selectedLang].map((currency, i) => (
                  <div
                    key={i}
                    className="border rounded-lg p-4 text-center font-medium hover:bg-gray-100 cursor-pointer"
                  >
                    {currency}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageSelectorModal;
