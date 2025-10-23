import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Define protected routes that require authentication
  const protectedRoutes = [
    '/notification',
    '/instructor/courses',
    '/instructor/podcasts',
    '/instructor/earnings',
    '/instructor/dashboard',
    '/instructor/profile',
    '/instructor/settings',
    '/instructor/notifications',
    '/instructor/payments',
    '/instructor/orders',
    '/certificate/:slug',
    "/instructor/scheduled-live",
    '/instructor/profile/:slug',
    '/profile',
    '/my-courses',
    '/orders',
    '/watched-history',
    '/buy-gift-card',
    '/wallet',
    '/my-gift-cards',
    '/referral',
    '/rewards',
    '/help-support',
    '/my-course',
    '/my-course/assignment/:slug',
  ]
  
  // Define auth routes that authenticated users should not access
  const authRoutes = [
    '/login',
    '/signup',
    '/register',
    '/auth/login',
    '/auth/signup',
    '/auth/register'
  ]
  
  // Get token from cookies
  const token = request.cookies.get('token')?.value
  const isAuthenticated = token && token.length >= 10
  
  // Check if the current path starts with any protected route
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )
  
  // Check if the current path starts with any auth route
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  )
  
  // If user is trying to access protected route without authentication
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  
  // If user is authenticated and trying to access auth pages, redirect to home
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  
  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
