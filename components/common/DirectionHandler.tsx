"use client";

import { useEffect } from 'react';

const DirectionHandler = () => {
  useEffect(() => {
    // Set direction based on saved language
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'Arabic') {
      document.body.setAttribute('dir', 'rtl');
    } else {
      document.body.setAttribute('dir', 'ltr');
    }
  }, []);

  // This component doesn't render anything
  return null;
};

export default DirectionHandler;
