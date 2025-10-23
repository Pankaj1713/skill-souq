/**
 * Authentication utility functions
 */

/**
 * Get token from localStorage (client-side)
 */
export const getTokenFromStorage = (): string | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    return localStorage.getItem('token');
  } catch (error) {
    console.error('Error getting token from localStorage:', error);
    return null;
  }
};

/**
 * Set token in localStorage (client-side)
 */
export const setTokenInStorage = (token: string): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem('token', token);
  } catch (error) {
    console.error('Error setting token in localStorage:', error);
  }
};

/**
 * Remove token from localStorage (client-side)
 */
export const removeTokenFromStorage = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem('token');
  } catch (error) {
    console.error('Error removing token from localStorage:', error);
  }
};

/**
 * Check if user is authenticated (client-side)
 */
export const isAuthenticated = (): boolean => {
  const token = getTokenFromStorage();
  return token !== null && token.length > 0;
};

/**
 * Validate token format (basic validation)
 */
export const isValidToken = (token: string | null): boolean => {
  if (!token) return false;
  return token.length >= 10; // Basic length check
};

/**
 * Get token from cookies (server-side)
 */
export const getTokenFromCookies = (cookieHeader: string | null): string | null => {
  if (!cookieHeader) return null;
  
  try {
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split('=');
      acc[key] = value;
      return acc;
    }, {} as Record<string, string>);
    
    return cookies.token || null;
  } catch (error) {
    console.error('Error parsing cookies:', error);
    return null;
  }
};
