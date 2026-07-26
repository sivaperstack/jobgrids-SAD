import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isAuthPage = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/forgot-password');
  const hasRefreshToken = request.cookies.has('refresh_token');

  // If the user is on an auth page but already logged in (has refresh token), redirect to dashboard
  if (isAuthPage && hasRefreshToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If the user is NOT on an auth page (e.g. dashboard) and has NO refresh token, redirect to login
  if (!isAuthPage && !hasRefreshToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// Protect all routes except API, static files, and the index page if you want
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
