"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Cookies from "js-cookie";
import TranslationLoader from './TranslationLoader';

type Language = 'en' | 'ar';

interface Translations {
  [key: string]: any;
}

// Import translations directly
import enTranslations from '../../public/locales/english/en.json';
import arTranslations from '../../public/locales/arabic/ar.json';

interface TranslationContextType {
  t: (key: string) => string;
  language: Language;
  changeLanguage: (newLang: Language) => void;
  isRTL: boolean;
  isLoaded: boolean;
  refreshKey: number;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [translations, setTranslations] = useState<Translations>({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Initialize translations immediately
    const initializeTranslations = () => {
      try {
        // Get language from localStorage or default to 'en'
        const savedLang = typeof window !== 'undefined' ? localStorage.getItem('lang') : null;
        const currentLang = savedLang === 'Arabic' ? 'ar' : 'en';
        
        // Load translations immediately
        const data = currentLang === 'en' ? enTranslations : arTranslations;
        setTranslations(data);
        setLanguage(currentLang);
        setIsLoaded(true);
      } catch (error) {
        console.error('Error loading translations:', error);
        // Fallback to English translations
        setTranslations(enTranslations);
        setLanguage('en');
        setIsLoaded(true);
      }
    };

    initializeTranslations();
  }, []);

  const loadTranslations = (lang: Language) => {
    try {
      const data = lang === 'en' ? enTranslations : arTranslations;
      setTranslations(data);
    } catch (error) {
      console.error('Error loading translations:', error);
      setTranslations(enTranslations);
    }
  };

  const changeLanguage = (newLang: Language) => {
    setLanguage(newLang);
    loadTranslations(newLang);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('lang', newLang === 'ar' ? 'Arabic' : 'English');
      Cookies.set("lang", newLang === 'ar' ? 'Arabic' : 'English', {
        expires: 360,
        path: "/",
        sameSite: "Lax",
        secure: true,
      });
      
      // Set document direction for RTL support
      document.body.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    }
    
    // Force a re-render by updating the refresh key
    setRefreshKey(prev => prev + 1);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // If key is not found, return a more user-friendly fallback
        const lastKey = keys[keys.length - 1];
        return lastKey.replace(/_/g, ' ').toLowerCase();
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  const value: TranslationContextType = {
    t,
    language,
    changeLanguage,
    isRTL: language === 'ar',
    isLoaded,
    refreshKey
  };

  // Show loading screen while translations are being loaded
  if (!isLoaded) {
    return <TranslationLoader />;
  }

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};
