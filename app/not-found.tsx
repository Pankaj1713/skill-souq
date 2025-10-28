"use client";

import React from "react";
import ErrorPage from "@/components/common/ErrorPage";

interface NotFoundProps {
  // Next.js 13+ app router doesn't pass props to not-found.tsx
  // but we can still use it for consistency
}

export default function NotFound({}: NotFoundProps) {
  return (
    <ErrorPage
      title="Page Not Found"
      message="The page you're looking for doesn't exist or has been moved."
      description="Please check the URL or go back to the homepage."
      showReloadButton={false}
      showHomeButton={true}
      showBackButton={true}
    />
  );
}
