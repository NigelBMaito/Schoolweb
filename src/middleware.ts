import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { routeAccessMap } from "./lib/settings";
import { NextResponse } from "next/server";

// Create matchers for all protected routes
const protectedRoutes = Object.entries(routeAccessMap).map(([route, roles]) => ({
  matcher: createRouteMatcher([route]),
  allowedRoles: roles
}));

// Public routes that should bypass auth
const publicRoutes = [
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api(.*)'
];

export default clerkMiddleware((auth, req) => {
  // Bypass middleware for public routes
  if (publicRoutes.some(route => req.nextUrl.pathname.startsWith(route))) {
    return NextResponse.next();
  }

  const { sessionClaims } = auth();
  
  // Type-safe way to get the role from Clerk session claims
  const role = sessionClaims?.publicMetadata?.role as string | undefined;

  // If no session exists, redirect to sign-in
  if (!role) {
    const signInUrl = new URL('/sign-in', req.url);
    signInUrl.searchParams.set('redirect_url', req.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Check route access
  for (const { matcher, allowedRoles } of protectedRoutes) {
    if (matcher(req)) {
      if (!allowedRoles.includes(role)) {
        // Redirect to default route for user's role or unauthorized page
        const defaultRoute = `/${role}`;
        return NextResponse.redirect(new URL(defaultRoute, req.url));
      }
      break;
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/(api|trpc)(.*)"
  ],
};