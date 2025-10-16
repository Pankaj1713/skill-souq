"use client";

import { useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface Translations {
  [key: string]: any;
}

// Import translations directly
import enTranslations from '../public/locales/english/en.json';
import arTranslations from '../public/locales/arabic/ar.json';

const useTranslation = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [translations, setTranslations] = useState<Translations>({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Get language from localStorage or default to 'en'
    const savedLang = localStorage.getItem('lang');
    const currentLang = savedLang === 'Arabic' ? 'ar' : 'en';
    setLanguage(currentLang);
    loadTranslations(currentLang);
    setIsLoaded(true);
  }, []);

  const loadTranslations = (lang: Language) => {
    try {
      const data = lang === 'en' ? enTranslations : arTranslations;
      setTranslations(data);
      console.log(`Loaded translations for ${lang}:`, data);
    } catch (error) {
      console.error('Error loading translations:', error);
      // Fallback to empty object if loading fails
      setTranslations({});
    }
  };

  const changeLanguage = (newLang: Language) => {
    setLanguage(newLang);
    loadTranslations(newLang);
    localStorage.setItem('lang', newLang === 'ar' ? 'Arabic' : 'English');
    
    // Set document direction for RTL support
    document.body.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    
    // Force a re-render by updating the loaded state and refresh key
    setIsLoaded(false);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setIsLoaded(true), 0);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.log(`Translation not found for key: ${key}, current language: ${language}`);
        return key; // Return key if translation not found
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  return {
    t,
    language,
    changeLanguage,
    isRTL: language === 'ar',
    isLoaded,
    refreshKey
  };
};

export default useTranslation;
