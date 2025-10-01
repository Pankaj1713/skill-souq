import React, { useState } from "react";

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
  { lang: "Arabic", country: "United Arab Emirates" },
  { lang: "Arabic", country: "United Arab Emirates" },
  { lang: "Arabic", country: "United Arab Emirates" },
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
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"language" | "currency">(
    "language"
  );
  const [selectedLang, setSelectedLang] = useState<Language>("English");
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    "USD"
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <DialogClose className="absolute top-4 right-4 text-gray-500 hover:text-black"></DialogClose>
        </DialogHeader>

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

        <div className="">
          {activeTab === "language" && (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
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
                    <p className="font-semibold pb-2">{item.lang}</p>
                    <p className="text-sm">{item.country}</p>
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
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageSelectorModal;
