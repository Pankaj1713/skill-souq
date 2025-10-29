"use client";

import React from 'react';
import useTranslation from '@/hooks/useTranslation';
import Image from 'next/image';
import Cookies from "js-cookie";

const LanguageTest = () => {
  const { t, language, changeLanguage, isRTL, isLoaded } = useTranslation();

  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center h-screen">
      <Image src="/loaderSkill.gif" alt="Loading..." width={300} height={300} />
    </div>
    );
  }

  const handleLanguageChange = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    const newLangName = newLang === 'ar' ? 'Arabic' : 'English';
    
    // Only save the language preference to localStorage
    localStorage.setItem('lang', newLangName);
    Cookies.set("lang", newLangName, {
      expires: 360,
      path: "/",
      sameSite: "Lax",
      secure: true,
    });
    
    // Refresh the page to ensure all components update properly
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
      <h3 className="text-lg font-semibold mb-4">Language Test Component</h3>
      
      <div className="space-y-2 mb-4">
        <p><strong>Current Language:</strong> {language}</p>
        <p><strong>RTL Mode:</strong> {isRTL ? 'Yes' : 'No'}</p>
        <p><strong>Direction:</strong> {isRTL ? 'rtl' : 'ltr'}</p>
      </div>

      <button
        onClick={handleLanguageChange}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Switch to {language === 'en' ? 'Arabic' : 'English'}
      </button>

      <div className="mt-4 space-y-2">
        <h4 className="font-medium">Translation Examples:</h4>
        <p><strong>Welcome:</strong> {t('messages.welcome')}</p>
        <p><strong>Get Started:</strong> {t('buttons.getStarted')}</p>
        <p><strong>Master New Skills:</strong> {t('hero.masterNewSkills')}</p>
        <p><strong>Why People Love:</strong> {t('testimonial.whyPeopleLove')}</p>
        <p><strong>Testimonial 1:</strong> {t('testimonial.testimonial1')}</p>
        <p><strong>Testimonial 2:</strong> {t('testimonial.testimonial2')}</p>
      </div>
    </div>
  );
};

export default LanguageTest;
