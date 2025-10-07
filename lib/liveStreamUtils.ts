/**
 * Utility functions for live streaming functionality
 */

/**
 * Generates a unique channel name for live streaming
 * Format: live-{timestamp}-{randomId}
 * @returns {string} Unique channel name
 */
export const generateChannelName = (): string => {
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  return `live-${timestamp}-${randomId}`;
};

/**
 * Generates a channel name with custom prefix
 * @param {string} prefix - Custom prefix for the channel name
 * @returns {string} Channel name with custom prefix
 */
export const generateCustomChannelName = (prefix: string = 'live'): string => {
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${randomId}`;
};

/**
 * Default expire time for live streams (0 = no expiration)
 */
export const DEFAULT_EXPIRE_TIME = 3600;

/**
 * Live stream parameters interface
 */
export interface LiveStreamParams {
  channelName: string;
  expireTime: number;
}

/**
 * Creates default live stream parameters
 * @param {string} customChannelName - Optional custom channel name
 * @returns {LiveStreamParams} Default parameters for live stream
 */
export const createDefaultLiveStreamParams = (customChannelName?: string): LiveStreamParams => ({
  channelName: customChannelName || generateChannelName(),
  expireTime: DEFAULT_EXPIRE_TIME,
});

/**
 * Creates live stream parameters with custom expire time
 * @param {number} expireTime - Expire time in seconds (0 = no expiration)
 * @param {string} customChannelName - Optional custom channel name
 * @returns {LiveStreamParams} Live stream parameters
 */
export const createLiveStreamParams = (expireTime: number = DEFAULT_EXPIRE_TIME, customChannelName?: string): LiveStreamParams => ({
  channelName: customChannelName || generateChannelName(),
  expireTime,
});

/**
 * Checks if a live stream session is still valid based on expire time
 * @param {string} expireAt - ISO string of when the session expires
 * @returns {boolean} True if session is still valid
 */
export const isSessionValid = (expireAt: string): boolean => {
  const expireTime = new Date(expireAt).getTime();
  const currentTime = new Date().getTime();
  // Add 5 minute buffer to account for network delays
  const bufferTime = 5 * 60 * 1000; // 5 minutes in milliseconds
  return currentTime < (expireTime - bufferTime);
};

/**
 * Gets time remaining until session expires
 * @param {string} expireAt - ISO string of when the session expires
 * @returns {number} Time remaining in milliseconds (0 if expired)
 */
export const getTimeRemaining = (expireAt: string): number => {
  const expireTime = new Date(expireAt).getTime();
  const currentTime = new Date().getTime();
  return Math.max(0, expireTime - currentTime);
};
