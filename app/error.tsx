"use client";

import React from "react";
import ErrorPage from "@/components/common/ErrorPage";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <ErrorPage
      title="Oops! Something Went Wrong"
      message="We’re currently experiencing a temporary issue. Our team is working hard to fix it — please try again in a few minutes.
Thank you for your patience and understanding."
      description="Thank you for your patience and understanding."
      showReloadButton={true}
      showHomeButton={true}
      onReload={reset}
    />
  );
}
