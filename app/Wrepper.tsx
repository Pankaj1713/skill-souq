"use client"
import React, { Suspense } from 'react'
import { Loader2 } from 'lucide-react';
export default function Wrepper({ children }: { children: React.ReactNode }) {

  return (
    <div>
      <Suspense fallback={<div className='h-screen w-screen flex justify-center items-center'>
        <Loader2 className="h-4 w-4 animate-spin" />
      </div>}>
        {children}
      </Suspense>
    </div>
  )
}
