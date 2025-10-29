import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import useTranslation from "@/hooks/useTranslation";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLanguageChange?: (language: string) => void;
}

const LanguageSelectorModal = ({ isOpen, onClose, onLanguageChange }: Props) => {
  const [activeTab, setActiveTab] = useState<"language" | "currency">(
    "language"
  );
  const [selectedLang, setSelectedLang] = useState<Language>("English");
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>("USD");
  const { t, changeLanguage } = useTranslation();

  // Load saved language + set dir on first render
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as Language | null;
    if (savedLang) {
      setSelectedLang(savedLang);
      // Don't call changeLanguage here as it's already handled by useTranslation hook
      // Just ensure the direction is set
      document.body.setAttribute("dir", savedLang === "Arabic" ? "rtl" : "ltr");
    } else {
      document.body.setAttribute("dir", "ltr"); // default
    }
  }, []);

  // Handle language selection
  const handleLanguageSelect = (lang: Language) => {
    setSelectedLang(lang);
    
    // Only save the language preference to localStorage
    localStorage.setItem('lang', lang);
    Cookies.set("lang", lang, {
      expires: 360,
      path: "/",
      sameSite: "Lax",
      secure: true,
    });
    
    // Notify parent component about language change
    if (onLanguageChange) {
      const langCode = lang === "Arabic" ? "ar" : "en";
      onLanguageChange(langCode);
    }
    
    // Close the modal and refresh the page after language selection
    setTimeout(() => {
      onClose();
      // Refresh the page to ensure all components update properly
      window.location.reload();
    }, 100);
  };

  const languages = [
  { lang: t('UPDATE.LANGUAGE_AND_CURRENCY.ENGLISH'), country: t('UPDATE.LANGUAGE_AND_CURRENCY.UNITED_STATES') },
  { lang: t('UPDATE.LANGUAGE_AND_CURRENCY.ARABIC'), country: t('UPDATE.LANGUAGE_AND_CURRENCY.UNITED_KINGDOM') },
];

type Language = "English" | "Arabic";

const currencyMap: Record<
  Language,
  { country: string; code: string; symbol: string }[]
> = {
  English: [
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.UNITED_STATES'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.USD'), symbol: "$" },
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.UNITED_KINGDOM'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.GBP'), symbol: "£" },
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.INDIA'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.INR'), symbol: "₹" },
  ],
  Arabic: [
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.UNITED_ARAB_EMIRATES'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.AED'), symbol: "د.إ" },
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.SAUDI_ARABIA'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.SAR'), symbol: "ر.س" },
    { country: t('UPDATE.LANGUAGE_AND_CURRENCY.EGYPT'), code: t('UPDATE.LANGUAGE_AND_CURRENCY.EGP'), symbol: "£" },
  ],
};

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
            {t('UPDATE.LANGUAGE_AND_CURRENCY.LANGUAGE_AND_REGION')}
          </button>
          {/* <button
            className={`px-4 py-2 rounded ${
              activeTab === "currency"
                ? "bg-primary text-white"
                : "border border-primary text-primary"
            }`}
            onClick={() => setActiveTab("currency")}
          >
            {t('UPDATE.LANGUAGE_AND_CURRENCY.CURRENCY')}
          </button> */}
        </div>

        {/* Language Selection */}
        {activeTab === "language" && (
          <div className="flex gap-4">
            {languages.map((item, index) => {
              const isSelected = item.lang === selectedLang;
              return (
                <div
                  key={index}
                  onClick={() => handleLanguageSelect(item.lang as Language)}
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
