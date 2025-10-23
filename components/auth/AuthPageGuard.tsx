import { useAuth } from '@/hooks/useAuth';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

interface AuthPageGuardProps {
  children: React.ReactNode;
}

/**
 * Component that prevents authenticated users from accessing auth pages
 * This is a client-side protection (middleware provides server-side protection)
 */
export const AuthPageGuard = ({ children }: AuthPageGuardProps) => {
  const { isLoggedIn, isLoading, redirectIfAuthenticated } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && isLoggedIn) {
      redirectIfAuthenticated(pathname);
    }
  }, [isLoggedIn, isLoading, pathname, redirectIfAuthenticated]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Already Logged In</h2>
          <p className="text-gray-600 mb-4">You are already logged in. Redirecting to home page...</p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
