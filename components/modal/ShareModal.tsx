"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";
import Image from "next/image";
import shareIcon from "../../public/share-icon.svg";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  podcastTitle: string;
  podcastUrl?: string;
  podcastDescription?: string;
}

const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  podcastTitle,
  podcastUrl,
  podcastDescription,
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  // Get current page URL if not provided
  const currentUrl = podcastUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const shareText = `${podcastTitle}${podcastDescription ? ` - ${podcastDescription}` : ''}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareViaEmail = () => {
    const subject = `Check out this podcast: ${podcastTitle}`;
    const body = `I thought you might be interested in this podcast:\n\n${shareText}\n\n${currentUrl}`;
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#0F431F] rounded-full flex items-center justify-center mx-auto mb-4">
            <Image src={shareIcon} alt="Share" width={24} height={24} className="invert" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Share This Podcast
          </h2>
          <p className="text-gray-600">Let others discover this amazing content</p>
        </div>

        <div className="space-y-6">
          {/* Copy Link - Primary Action */}
          <button
            onClick={copyToClipboard}
            className="w-full flex items-center justify-center space-x-3 p-4 bg-[#0F431F] text-white rounded-xl hover:bg-[#0F431F]/90 transition-all duration-200 transform hover:scale-[1.02]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
            </svg>
            <span className="font-medium">
              {copied ? "Link Copied!" : "Copy Link"}
            </span>
          </button>

          {/* Social Media Sharing */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={shareToFacebook}
              className="flex flex-col items-center justify-center space-y-2 p-4 bg-[#1877F2] text-white rounded-xl hover:bg-[#1877F2]/90 transition-all duration-200 transform hover:scale-[1.02]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-sm font-medium">Facebook</span>
            </button>

            <button
              onClick={shareToTwitter}
              className="flex flex-col items-center justify-center space-y-2 p-4 bg-[#1DA1F2] text-white rounded-xl hover:bg-[#1DA1F2]/90 transition-all duration-200 transform hover:scale-[1.02]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
              <span className="text-sm font-medium">Twitter</span>
            </button>

            <button
              onClick={shareToLinkedIn}
              className="flex flex-col items-center justify-center space-y-2 p-4 bg-[#0077B5] text-white rounded-xl hover:bg-[#0077B5]/90 transition-all duration-200 transform hover:scale-[1.02]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="text-sm font-medium">LinkedIn</span>
            </button>

            <button
              onClick={shareViaEmail}
              className="flex flex-col items-center justify-center space-y-2 p-4 bg-[#EA4335] text-white rounded-xl hover:bg-[#EA4335]/90 transition-all duration-200 transform hover:scale-[1.02]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819v9.273L12 8.094l6.545 4.91V3.821h3.819A1.636 1.636 0 0 1 24 5.457z"/>
              </svg>
              <span className="text-sm font-medium">Email</span>
            </button>
          </div>

          {/* Podcast Info */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border">
            <h3 className="font-semibold text-gray-900 mb-2 text-lg">{podcastTitle}</h3>
            {podcastDescription && (
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {podcastDescription}
              </p>
            )}
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span className="break-all">{currentUrl}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
