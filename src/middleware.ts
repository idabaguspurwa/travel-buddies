import { createClient } from '@supabase/supabase-js'
import type { SupabaseClientOptions } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Capture environment variables at module load time
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Debug middleware environment variables
console.log('Middleware Environment:', {
  NEXT_PUBLIC_SUPABASE_URL: SUPABASE_URL ? 'present' : 'missing',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: SUPABASE_ANON_KEY ? 'present' : 'missing',
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ? 'present' : 'missing'
})

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/signup',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/callback',
  '/about',
  '/contact',
  '/privacy',
  '/terms'
]

// Define auth routes that redirect authenticated users to dashboard
const authRoutes = [
  '/auth/login',
  '/auth/signup',
  '/auth/forgot-password'
]

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const { pathname } = req.nextUrl

  // Skip middleware logic for Next.js internals and public assets
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/auth') ||
    pathname.startsWith('/api/trpc') ||
    pathname.startsWith('/public/') ||
    pathname === '/favicon.ico'
  ) {
    return res
  }

  // Check if environment variables are available
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables in middleware')
    // Continue without authentication if env vars are missing
    return res
  }

  // Create a Supabase client for middleware
  type MiddlewareSupabaseClientOptions = SupabaseClientOptions<'public'> & {
    cookies: {
      get(name: string): string | undefined
      set(name: string, value: string, options: Record<string, unknown>): void
      remove(name: string, options: Record<string, unknown>): void
    }
  }

  const supabaseOptions: MiddlewareSupabaseClientOptions = {
    cookies: {
      get(name: string) {
        return req.cookies.get(name)?.value
      },
      set(name: string, value: string, options: Record<string, unknown>) {
        res.cookies.set({
          name,
          value,
          ...options,
        })
      },
      remove(name: string, options: Record<string, unknown>) {
        res.cookies.set({
          name,
          value: '',
          ...options,
        })
      },
    },
  }

  const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    supabaseOptions
  )

  // Check if user is authenticated
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Get user role from session metadata if available
  const userRole = session?.user?.user_metadata?.role || 'member'

  // Handle protected routes
  if (!publicRoutes.includes(pathname)) {
    // If not authenticated, redirect to login with return URL
    if (!session) {
      const loginUrl = new URL('/auth/login', req.url)
      loginUrl.searchParams.set('redirectTo', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Handle role-based access control
    // Admin-only routes
    if (pathname.startsWith('/admin') && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    // Organizer-only routes for trip management
    if (pathname.startsWith('/trips/new') ||
        pathname.match(/^\/trips\/[^\/]+\/edit/) ||
        pathname.match(/^\/trips\/[^\/]+\/participants/)) {

      // For now, we'll check if user is authenticated
      // In a real app, you might want to check specific trip permissions
      if (!session) {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }
  }

  // Handle authenticated users accessing auth routes
  if (authRoutes.includes(pathname) && session) {
    // Get the return URL from query params or default to dashboard
    const returnUrl = req.nextUrl.searchParams.get('redirectTo') || '/dashboard'
    return NextResponse.redirect(new URL(returnUrl, req.url))
  }

  // Handle root route - redirect based on auth state
  if (pathname === '/') {
    if (session) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    } else {
      // Show landing page for unauthenticated users
      return res
    }
  }

  // Add security headers
  const requestHeaders = new Headers(req.headers)

  // Add user info to headers for client-side access
  if (session) {
    requestHeaders.set('x-user-id', session.user.id)
    requestHeaders.set('x-user-email', session.user.email || '')
    requestHeaders.set('x-user-role', userRole)
  }

  // Add CSP and other security headers
  res.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.supabase.co https://*.supabase.co;"
  )

  res.headers.set('X-Frame-Options', 'DENY')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  return res
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     * - api/trpc (tRPC API routes)
     */
    '/((?!_next/static|_next/image|favicon.ico|public|api/trpc).*)',
  ],
}
