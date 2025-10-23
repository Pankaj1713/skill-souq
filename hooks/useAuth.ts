import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTokenFromStorage, isAuthenticated, removeTokenFromStorage } from '@/lib/authUtils';

/**
 * Custom hook for authentication state management
 */
export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsLoggedIn(authenticated);
      setIsLoading(false);
    };

    checkAuth();

    // Listen for storage changes (when token is set/removed in other tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const logout = () => {
    removeTokenFromStorage();
    setIsLoggedIn(false);
    // Optionally redirect to home page
    window.location.href = '/';
  };

  const login = (token: string) => {
    localStorage.setItem('token', token);
    setIsLoggedIn(true);
  };

  // Function to redirect authenticated users from auth pages
  const redirectIfAuthenticated = (currentPath: string) => {
    const authRoutes = ['/login', '/signup', '/register', '/auth/login', '/auth/signup', '/auth/register'];
    const isOnAuthPage = authRoutes.some(route => currentPath.startsWith(route));
    
    if (isLoggedIn && isOnAuthPage) {
      router.push('/');
    }
  };

  return {
    isLoggedIn,
    isLoading,
    logout,
    login,
    redirectIfAuthenticated,
  };
};
