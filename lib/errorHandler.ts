import { toast } from "sonner";

export interface ErrorHandlerOptions {
  showToast?: boolean;
  logError?: boolean;
  fallbackMessage?: string;
}

export class ErrorHandler {
  static handle(error: any, options: ErrorHandlerOptions = {}) {
    const {
      showToast = true,
      logError = true,
      fallbackMessage = "Something went wrong. Please try again."
    } = options;

    // Log error for debugging
    if (logError) {
      console.error("ErrorHandler:", error);
    }

    // Extract error message
    let errorMessage = fallbackMessage;
    
    if (error?.response?.data?.message) {
      errorMessage = error.response.data.message;
    } else if (error?.message) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }

    // Show toast notification
    if (showToast) {
      toast.error(errorMessage);
    }

    return errorMessage;
  }

  static isNetworkError(error: any): boolean {
    return (
      !error?.response ||
      error?.code === 'NETWORK_ERROR' ||
      error?.message?.includes('network') ||
      error?.message?.includes('timeout') ||
      error?.message?.includes('ECONNREFUSED')
    );
  }

  static isServerError(error: any): boolean {
    return (
      error?.response?.status >= 500 &&
      error?.response?.status < 600
    );
  }

  static isClientError(error: any): boolean {
    return (
      error?.response?.status >= 400 &&
      error?.response?.status < 500
    );
  }

  static getErrorType(error: any): 'network' | 'server' | 'client' | 'unknown' {
    if (this.isNetworkError(error)) return 'network';
    if (this.isServerError(error)) return 'server';
    if (this.isClientError(error)) return 'client';
    return 'unknown';
  }
}
