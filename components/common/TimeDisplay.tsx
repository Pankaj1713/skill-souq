"use client";

import React, { useState, useEffect } from 'react';
import { formatRelativeTime, formatTimestampForContext } from '@/lib/timeUtils';

interface TimeDisplayProps {
  timestamp: string | Date | number;
  context?: "profile" | "course" | "message" | "general";
  prefix?: string;
  className?: string;
  updateInterval?: number; // in milliseconds, default 60000 (1 minute)
}

/**
 * A component that displays relative time and updates automatically
 * @param timestamp - The timestamp to display
 * @param context - The context for formatting (profile, course, message, general)
 * @param prefix - Custom prefix text (overrides context-based prefix)
 * @param className - CSS classes for styling
 * @param updateInterval - How often to update the display (default: 1 minute)
 */
export const TimeDisplay: React.FC<TimeDisplayProps> = ({
  timestamp,
  context = "general",
  prefix,
  className = "text-sm text-[#696E6A]",
  updateInterval = 60000, // 1 minute
}) => {
  const [displayTime, setDisplayTime] = useState(() => {
    if (prefix) {
      return `${prefix} ${formatRelativeTime(timestamp)}`;
    }
    return formatTimestampForContext(timestamp, context);
  });

  useEffect(() => {
    const updateTime = () => {
      if (prefix) {
        setDisplayTime(`${prefix} ${formatRelativeTime(timestamp)}`);
      } else {
        setDisplayTime(formatTimestampForContext(timestamp, context));
      }
    };

    // Update immediately
    updateTime();

    // Set up interval for updates
    const interval = setInterval(updateTime, updateInterval);

    return () => clearInterval(interval);
  }, [timestamp, context, prefix, updateInterval]);

  return <span className={className}>{displayTime}</span>;
};

export default TimeDisplay;
