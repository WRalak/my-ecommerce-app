import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const user = req.nextauth.token;

    // Protect admin routes
    if (pathname.startsWith('/admin') && user?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    // Protect user routes (e.g., user dashboard)
    if (pathname.startsWith('/user') && !user) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ['/admin/:path*', '/user/:path*'],
};