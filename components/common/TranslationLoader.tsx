"use client";

import React from 'react';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';

const TranslationLoader: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen">
    <Image src="/loaderSkill.gif" alt="Loading..." width={300} height={300} />
  </div>
  );
};

export default TranslationLoader;
