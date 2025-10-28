"use client";

import React from "react";
import ErrorPage from "@/components/common/ErrorPage";

interface ServerErrorProps {
  onRetry?: () => void;
  onGoHome?: () => void;
}

export default function ServerError({ onRetry, onGoHome }: ServerErrorProps) {
  return (
    <ErrorPage
      title="Server Error"
      message="We're experiencing technical difficulties on our end. Our team has been notified and is working to resolve the issue."
      description="Please try again in a few minutes."
      showReloadButton={true}
      showHomeButton={true}
      onReload={onRetry}
      onGoHome={onGoHome}
    />
  );
}
