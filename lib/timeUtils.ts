/**
 * Formats a timestamp into a human-readable relative time string
 * @param timestamp - The timestamp to format (string, Date, or number)
 * @returns Formatted relative time string (e.g., "2 weeks ago", "3 hours ago")
 */
export function formatRelativeTime(timestamp: string | Date | number): string {
  const now = new Date();
  const past = new Date(timestamp);
  
  // Calculate the difference in milliseconds
  const diffInMs = now.getTime() - past.getTime();
  
  // Convert to seconds
  const diffInSeconds = Math.floor(diffInMs / 1000);
  
  // Handle future timestamps
  if (diffInSeconds < 0) {
    return "just now";
  }
  
  // Less than 1 minute
  if (diffInSeconds < 60) {
    return diffInSeconds <= 1 ? "just now" : `${diffInSeconds} seconds ago`;
  }
  
  // Less than 1 hour
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return diffInMinutes === 1 ? "1 minute ago" : `${diffInMinutes} minutes ago`;
  }
  
  // Less than 1 day
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return diffInHours === 1 ? "1 hour ago" : `${diffInHours} hours ago`;
  }
  
  // Less than 1 week
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return diffInDays === 1 ? "1 day ago" : `${diffInDays} days ago`;
  }
  
  // Less than 1 month (4 weeks)
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return diffInWeeks === 1 ? "1 week ago" : `${diffInWeeks} weeks ago`;
  }
  
  // Less than 1 year
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return diffInMonths === 1 ? "1 month ago" : `${diffInMonths} months ago`;
  }
  
  // 1 year or more
  const diffInYears = Math.floor(diffInDays / 365);
  return diffInYears === 1 ? "1 year ago" : `${diffInYears} years ago`;
}

/**
 * Formats a timestamp into a human-readable relative time string with custom text
 * @param timestamp - The timestamp to format
 * @param prefix - Text to show before the relative time (e.g., "Learn updated")
 * @returns Formatted string (e.g., "Learn updated 2 weeks ago")
 */
export function formatRelativeTimeWithPrefix(
  timestamp: string | Date | number,
  prefix: string = "Updated"
): string {
  const relativeTime = formatRelativeTime(timestamp);
  return `${prefix} ${relativeTime}`;
}

/**
 * Formats a timestamp for display in a specific context
 * @param timestamp - The timestamp to format
 * @param context - The context where this will be displayed
 * @returns Formatted string
 */
export function formatTimestampForContext(
  timestamp: string | Date | number,
  context: "profile" | "course" | "message" | "general" = "general"
): string {
  const relativeTime = formatRelativeTime(timestamp);
  
  switch (context) {
    case "profile":
      return `Learn updated ${relativeTime}`;
    case "course":
      return `Last updated ${relativeTime}`;
    case "message":
      return relativeTime;
    case "general":
    default:
      return `Updated ${relativeTime}`;
  }
}
