// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
// import { verifyToken } from './src/app/lib/auth';

// export function middleware(request: NextRequest) {
//   const token = request.cookies.get('token')?.value;
//   const { pathname } = request.nextUrl;

//   // Public routes
//   if (pathname === '/login' || pathname === '/register') {
//     if (token) {
//       return NextResponse.redirect(new URL('/dashboard', request.url));
//     }
//     return NextResponse.next();
//   }

//   // Protected routes
//   if (!token) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   try {
//     const decoded = verifyToken(token);
    
//     // Admin routes protection
//     if (pathname.startsWith('/admin') && decoded.role !== 'admin') {
//       return NextResponse.redirect(new URL('/dashboard', request.url));
//     }

//     return NextResponse.next();
//   } catch (error) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }
// }

// export const config = {
//   matcher: [
//     '/dashboard/:path*',
//     '/admin/:path*',
//     '/login',
//     '/register'
//   ]
// };

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './src/app/lib/auth';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Debug logging
  console.log('Middleware:', { pathname, hasToken: !!token });

  // Public routes - anyone can access
  const publicRoutes = ['/login', '/register', '/'];
  if (publicRoutes.includes(pathname)) {
    // If user is already logged in, redirect to dashboard
    if (token) {
      try {
        verifyToken(token);
        console.log('User has valid token, redirecting to dashboard');
        return NextResponse.redirect(new URL('/dashboard', request.url));
      } catch (error) {
        // Token is invalid, remove it and continue
        console.log('Invalid token, removing cookie');
        const response = NextResponse.next();
        response.cookies.delete('token');
        return response;
      }
    }
    // No token, allow access to public routes
    return NextResponse.next();
  }

  // Protected routes - require authentication
  const protectedRoutes = ['/dashboard', '/admin'];
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    // No token, redirect to login
    if (!token) {
      console.log('No token, redirecting to login');
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const decoded = verifyToken(token);
      
      // Admin routes protection
      if (pathname.startsWith('/admin') && decoded.role !== 'admin') {
        console.log('Non-admin user trying to access admin area, redirecting to dashboard');
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

      // Valid token, allow access
      console.log('Valid token, allowing access to:', pathname);
      return NextResponse.next();
    } catch (error) {
      // Invalid token, redirect to login
      console.log('Invalid token, redirecting to login');
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('token');
      return response;
    }
  }

  // For all other routes, allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}