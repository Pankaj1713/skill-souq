import React, { useState, useEffect } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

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

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const LanguageSelectorModal = ({ isOpen, onClose }: Props) => {
  const [activeTab, setActiveTab] = useState<"language" | "currency">(
    "language"
  );
  const [selectedLang, setSelectedLang] = useState<Language>("English");
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>("USD");

  // Load saved language + set dir on first render
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as Language | null;
    if (savedLang) {
      setSelectedLang(savedLang);
      document.body.setAttribute("dir", savedLang === "Arabic" ? "rtl" : "ltr");
    } else {
      document.body.setAttribute("dir", "ltr"); // default
    }
  }, []);

  // Whenever language changes, update body dir + save
  useEffect(() => {
    document.body.setAttribute("dir", selectedLang === "Arabic" ? "rtl" : "ltr");
    localStorage.setItem("lang", selectedLang);
  }, [selectedLang]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <DialogClose className="absolute top-4 right-4 text-gray-500 hover:text-black" />
        </DialogHeader>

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

        {/* Language Selection */}
        {activeTab === "language" && (
          <div className="flex gap-4">
            {languages.map((item, index) => {
              const isSelected = item.lang === selectedLang;
              return (
                <div
                  key={index}
                  onClick={() => setSelectedLang(item.lang as Language)}
                  className={`flex-1 cursor-pointer border rounded-lg p-4 transition ${
                    isSelected ? "bg-black text-white" : "hover:bg-gray-100"
                  }`}
                >
                  <p className="font-semibold pb-2">{item.lang}</p>
                  <p className="text-sm">{item.country}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Currency Selection */}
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
                  <p className="font-semibold pb-2">{currency.country}</p>
                  <p className="text-sm">
                    {currency.code}{" "}
                    <span className="ml-1">{currency.symbol}</span>
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default LanguageSelectorModal;
