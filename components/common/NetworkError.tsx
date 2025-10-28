"use client";

import React from "react";
import ErrorPage from "@/components/common/ErrorPage";

interface NetworkErrorProps {
  onRetry?: () => void;
  onGoHome?: () => void;
}

export default function NetworkError({ onRetry, onGoHome }: NetworkErrorProps) {
  return (
    <ErrorPage
      title="Connection Problem"
      message="It looks like you're having trouble connecting to our servers. This could be due to a network issue or temporary server maintenance."
      description="Please check your internet connection and try again."
      showReloadButton={true}
      showHomeButton={true}
      onReload={onRetry}
      onGoHome={onGoHome}
    />
  );
}
