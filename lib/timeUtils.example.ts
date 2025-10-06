/**
 * Example usage of time formatting utilities
 * This file demonstrates how to use the time formatting functions in different scenarios
 */

import { formatRelativeTime, formatTimestampForContext, formatRelativeTimeWithPrefix } from './timeUtils';

// Example 1: Basic relative time formatting
export const basicExamples = () => {
  const now = new Date();
  
  // Different time periods
  const examples = [
    { time: new Date(now.getTime() - 30 * 1000), description: "30 seconds ago" },
    { time: new Date(now.getTime() - 2 * 60 * 1000), description: "2 minutes ago" },
    { time: new Date(now.getTime() - 3 * 60 * 60 * 1000), description: "3 hours ago" },
    { time: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), description: "2 days ago" },
    { time: new Date(now.getTime() - 3 * 7 * 24 * 60 * 60 * 1000), description: "3 weeks ago" },
    { time: new Date(now.getTime() - 2 * 30 * 24 * 60 * 60 * 1000), description: "2 months ago" },
    { time: new Date(now.getTime() - 2 * 365 * 24 * 60 * 60 * 1000), description: "2 years ago" },
  ];

  examples.forEach(example => {
    console.log(`${example.description}: ${formatRelativeTime(example.time)}`);
  });
};

// Example 2: Context-based formatting
export const contextExamples = () => {
  const timestamp = new Date(Date.now() - 2 * 7 * 24 * 60 * 60 * 1000); // 2 weeks ago
  
  const contexts = [
    { context: "profile" as const, result: "Learn updated 2 weeks ago" },
    { context: "course" as const, result: "Last updated 2 weeks ago" },
    { context: "message" as const, result: "2 weeks ago" },
    { context: "general" as const, result: "Updated 2 weeks ago" },
  ];

  contexts.forEach(({ context, result }) => {
    console.log(`${context}: ${formatTimestampForContext(timestamp, context)}`);
  });
};

// Example 3: Custom prefix formatting
export const customPrefixExamples = () => {
  const timestamp = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000); // 3 days ago
  
  const prefixes = [
    "Profile updated",
    "Course completed",
    "Message sent",
    "Last active",
  ];

  prefixes.forEach(prefix => {
    console.log(`${prefix}: ${formatRelativeTimeWithPrefix(timestamp, prefix)}`);
  });
};

// Example 4: Real-world usage scenarios
export const realWorldExamples = () => {
  // User profile last updated
  const profileUpdated = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000);
  console.log(`Profile: ${formatTimestampForContext(profileUpdated, "profile")}`);
  
  // Course last accessed
  const courseAccessed = new Date(Date.now() - 2 * 60 * 60 * 1000);
  console.log(`Course: ${formatTimestampForContext(courseAccessed, "course")}`);
  
  // Chat message timestamp
  const messageTime = new Date(Date.now() - 30 * 60 * 1000);
  console.log(`Message: ${formatTimestampForContext(messageTime, "message")}`);
  
  // Generic update
  const genericUpdate = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000);
  console.log(`Generic: ${formatTimestampForContext(genericUpdate, "general")}`);
};

// Example 5: Handling different timestamp formats
export const timestampFormatExamples = () => {
  const timestamp1 = "2024-01-15T10:30:00Z"; // ISO string
  const timestamp2 = new Date(); // Date object
  const timestamp3 = Date.now() - 3600000; // Unix timestamp (1 hour ago)
  
  console.log(`ISO String: ${formatRelativeTime(timestamp1)}`);
  console.log(`Date Object: ${formatRelativeTime(timestamp2)}`);
  console.log(`Unix Timestamp: ${formatRelativeTime(timestamp3)}`);
};

// Run examples (uncomment to test)
// basicExamples();
// contextExamples();
// customPrefixExamples();
// realWorldExamples();
// timestampFormatExamples();
