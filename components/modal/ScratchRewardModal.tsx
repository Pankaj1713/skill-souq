"use client";

import React, { useState, useRef, useEffect } from "react";
import { Reward } from "@/types/common.types";

interface ScratchRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  reward: Reward | null;
  onClaim: (rewardId: string) => Promise<void>;
  isClaiming: boolean;
}

const ScratchRewardModal: React.FC<ScratchRewardModalProps> = ({
  isOpen,
  onClose,
  reward,
  onClaim,
  isClaiming,
}) => {
  const [isScratched, setIsScratched] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      setIsScratched(false);
      setScratchProgress(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      // Add a small delay to ensure the canvas is properly mounted
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        // Clear the canvas first
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create solid primary color scratch surface
        ctx.fillStyle = "var(--primary)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add darker primary pattern for scratch texture
        ctx.fillStyle = "var(--primary-dark)";
        for (let i = 0; i < 100; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const size = Math.random() * 2 + 1;
          ctx.fillRect(x, y, size, size);
        }
        
        // Add smaller dots for texture
        ctx.fillStyle = "var(--primary-darker)";
        for (let i = 0; i < 200; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.fillRect(x, y, 1, 1);
        }
        
        // Ensure the canvas is fully opaque
        ctx.globalAlpha = 1.0;
      }, 100);
    }
  }, [isOpen]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isScratched) return;
    isDrawingRef.current = true;
    scratch(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawingRef.current || isScratched) return;
    scratch(e);
  };

  const handleMouseUp = () => {
    isDrawingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isScratched) return;
    isDrawingRef.current = true;
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    scratch(mouseEvent as any);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDrawingRef.current || isScratched) return;
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    scratch(mouseEvent as any);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    isDrawingRef.current = false;
  };

  const scratch = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set composite operation to erase
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1.0;
    
    // Clear the scratched area with a larger brush
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    // Reset composite operation for progress calculation
    ctx.globalCompositeOperation = "source-over";

    // Calculate scratch progress
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    let totalPixels = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
      totalPixels++;
      if (pixels[i] < 50) transparentPixels++; // Lower threshold for better detection
    }
    
    const progress = totalPixels > 0 ? (transparentPixels / totalPixels) * 100 : 0;
    setScratchProgress(progress);

    // If 5% or more is scratched, reveal the reward and auto-claim
    if (progress >= 5 && !isScratched) {
      setIsScratched(true);
      // Clear the entire canvas to show the reward
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Automatically claim the reward after scratching
      handleClaim();
    }
  };

  const handleClaim = async () => {
    if (reward && !reward.claimed) {
      await onClaim(reward._id);
    }
  };

  if (!isOpen || !reward) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">
              Scratch to Reveal
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        {/* Scratch Area */}
        <div className="p-6">
          {!isScratched ? (
            <div className="relative bg-white rounded-xl overflow-hidden shadow-lg">
              {/* Scratch Surface - Square primary color section */}
              <div className="relative w-full aspect-square bg-primary/20">
                {/* Scratch Pattern Overlay */}
                <div className="absolute inset-0 bg-primary/40 opacity-80">
                  <div className="absolute inset-0 bg-repeat opacity-60" 
                       style={{
                         backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Crect width='2' height='2' x='0' y='0'/%3E%3Crect width='2' height='2' x='4' y='0'/%3E%3Crect width='2' height='2' x='2' y='2'/%3E%3Crect width='2' height='2' x='6' y='2'/%3E%3Crect width='2' height='2' x='0' y='4'/%3E%3Crect width='2' height='2' x='4' y='4'/%3E%3Crect width='2' height='2' x='2' y='6'/%3E%3Crect width='2' height='2' x='6' y='6'/%3E%3C/g%3E%3C/svg%3E")`,
                       }}
                  />
                </div>
                
                {/* Scratch Instructions */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-primary text-sm font-medium">
                    Scratch to Reveal
                  </div>
                </div>

                {/* Scratch Canvas */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 cursor-crosshair w-full h-full"
                  style={{ 
                    backgroundColor: 'var(--primary)',
                    opacity: 1,
                    zIndex: 10
                  }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                />
              </div>
            </div>
          ) : (
            <div className="bg-primary p-6 text-center rounded-xl">
              <div className="text-white">
                <div className="flex items-center justify-center mb-2">
                  <span className="text-lg font-bold">
                    You have earned {reward.coins} coins for completing the course {reward.course?.title || 'Test'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          {/* {!isScratched && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {t('UPDATE.PROFILE_REWARDS_PAGE.SCRATCH_INSTRUCTIONS')}
              </p>
              <div className="mt-2 bg-gray-100 rounded-lg p-2">
                <div className="text-xs text-gray-500">
                  {t('UPDATE.PROFILE_REWARDS_PAGE.SCRATCH_PROGRESS')}: {Math.round(scratchProgress)}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(scratchProgress, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          )} */}

          {/* Revealed Content */}
          {isScratched && (
            <div className="mt-6 space-y-4">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎉</span>
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-primary text-center mb-2">
                  Congratulations!
                </h4>
                <p className="text-sm text-primary/80 text-center mb-2">
                  You have won a reward!
                </p>
                <div className="bg-primary/20 rounded-lg p-3 text-center">
                  <div className="flex items-center justify-center">
                    <span className="text-2xl mr-2">🪙</span>
                    <span className="text-lg font-bold text-primary">
                      {reward.coins} Coins Earned!
                    </span>
                  </div>
                </div>
              </div>

              {/* Reward Details */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Reward Type:
                  </span>
                  <span className="text-sm font-medium">
                    {reward.type === "course_complete"
                      ? "Course Complete"
                      : reward.type === "referral"
                      ? "Referral Bonus"
                      : reward.type === "achievement"
                      ? "Achievement"
                      : "Special"}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Coins:
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    +{reward.coins} 🪙
                  </span>
                </div>

                {reward.course && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Course:
                    </span>
                    <span className="text-sm font-medium">
                      {reward.course.title}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Date:
                  </span>
                  <span className="text-sm">
                    {new Date(reward.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {reward.expiresAt && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Expires:
                    </span>
                    <span className="text-sm text-orange-600">
                      {new Date(reward.expiresAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Success Message */}
              {/* <div className="bg-green-100 border border-green-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className="text-green-800 font-semibold">Reward Claimed Successfully!</span>
                </div>
                <p className="text-green-700 text-sm">
                  Your {reward.coins} coins have been added to your wallet.
                </p>
                <button
                  onClick={onClose}
                  className="mt-3 bg-primary hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Close
                </button>
              </div> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScratchRewardModal;
