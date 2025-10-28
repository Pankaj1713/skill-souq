"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ErrorPage, NetworkError, ServerError } from "@/components/common";

export default function ErrorTestPage() {
  const [showError, setShowError] = useState(false);

  const triggerError = () => {
    setShowError(true);
  };

  const resetError = () => {
    setShowError(false);
  };

  if (showError) {
    throw new Error("Test error for ErrorBoundary");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Error Page Testing
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* General Error Page */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">General Error</h2>
            <p className="text-gray-600 mb-4">
              Test the main error page component
            </p>
            <Button 
              onClick={() => {
                // Simulate an error by navigating to a non-existent route
                window.location.href = "/test-error-page";
              }}
              className="w-full"
            >
              Test Error Page
            </Button>
          </div>

          {/* Network Error */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Network Error</h2>
            <p className="text-gray-600 mb-4">
              Test network connection error
            </p>
            <Button 
              onClick={() => {
                // This would typically be triggered by a network error
                const networkError = document.createElement('div');
                networkError.innerHTML = '<div id="network-error-test"></div>';
                document.body.appendChild(networkError);
                
                // Simulate network error
                const React = require('react');
                const ReactDOM = require('react-dom/client');
                const { NetworkError } = require('@/components/common');
                
                const root = ReactDOM.createRoot(document.getElementById('network-error-test'));
                root.render(React.createElement(NetworkError));
              }}
              className="w-full"
            >
              Test Network Error
            </Button>
          </div>

          {/* Server Error */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Server Error</h2>
            <p className="text-gray-600 mb-4">
              Test server error handling
            </p>
            <Button 
              onClick={() => {
                // Simulate server error
                const serverError = document.createElement('div');
                serverError.innerHTML = '<div id="server-error-test"></div>';
                document.body.appendChild(serverError);
                
                const React = require('react');
                const ReactDOM = require('react-dom/client');
                const { ServerError } = require('@/components/common');
                
                const root = ReactDOM.createRoot(document.getElementById('server-error-test'));
                root.render(React.createElement(ServerError));
              }}
              className="w-full"
            >
              Test Server Error
            </Button>
          </div>

          {/* Error Boundary Test */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Error Boundary</h2>
            <p className="text-gray-600 mb-4">
              Test React Error Boundary
            </p>
            <Button 
              onClick={triggerError}
              className="w-full"
            >
              Trigger Error Boundary
            </Button>
          </div>

          {/* 404 Test */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">404 Not Found</h2>
            <p className="text-gray-600 mb-4">
              Test 404 page
            </p>
            <Button 
              onClick={() => {
                window.location.href = "/non-existent-page-12345";
              }}
              className="w-full"
            >
              Test 404 Page
            </Button>
          </div>

          {/* Custom Error */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Custom Error</h2>
            <p className="text-gray-600 mb-4">
              Test custom error message
            </p>
            <Button 
              onClick={() => {
                const customError = document.createElement('div');
                customError.innerHTML = '<div id="custom-error-test"></div>';
                document.body.appendChild(customError);
                
                const React = require('react');
                const ReactDOM = require('react-dom/client');
                const { ErrorPage } = require('@/components/common');
                
                const root = ReactDOM.createRoot(document.getElementById('custom-error-test'));
                root.render(React.createElement(ErrorPage, {
                  title: "Custom Error Title",
                  message: "This is a custom error message for testing purposes.",
                  description: "You can customize the error page as needed.",
                  showReloadButton: true,
                  showHomeButton: true,
                  showBackButton: true
                }));
              }}
              className="w-full"
            >
              Test Custom Error
            </Button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button 
            onClick={resetError}
            variant="outline"
            className="mr-4"
          >
            Reset Error State
          </Button>
          <Button 
            onClick={() => window.location.href = "/"}
            variant="outline"
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
