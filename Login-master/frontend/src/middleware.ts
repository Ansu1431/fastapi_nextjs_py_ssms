import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Apply auth middleware to protected routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Check for token in cookies or headers
    const token = request.cookies.get('token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');
    
    if (!token) {
      // Redirect to login if no token
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/billing/:path*']
};
