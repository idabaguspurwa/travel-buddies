'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'admin' | 'organizer' | 'member'
  fallbackPath?: string
  requireProfile?: boolean
}

export function ProtectedRoute({
  children,
  requiredRole = 'member',
  fallbackPath = '/auth/login',
  requireProfile = false
}: ProtectedRouteProps) {
  const { user, supabaseUser, loading } = useAuth()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      // If still loading initial auth state, wait
      if (loading) {
        return
      }

      // If no authenticated user, redirect to login
      if (!supabaseUser) {
        const currentPath = window.location.pathname
        const loginUrl = `${fallbackPath}?redirectTo=${encodeURIComponent(currentPath)}`
        router.push(loginUrl)
        return
      }

      // If profile is required but not available, wait for it to load
      if (requireProfile && !user) {
        // Give it a moment to load user profile
        setTimeout(() => {
          if (!user) {
            router.push('/profile?required=true')
          }
        }, 2000)
        return
      }

      // Check role-based access if required
      if (requiredRole && supabaseUser?.user_metadata) {
        const userRole = supabaseUser.user_metadata.role || 'member'

        const roleHierarchy = {
          'member': 1,
          'organizer': 2,
          'admin': 3
        }

        const requiredLevel = roleHierarchy[requiredRole] || 1
        const userLevel = roleHierarchy[userRole as keyof typeof roleHierarchy] || 0

        if (userLevel < requiredLevel) {
          router.push('/unauthorized')
          return
        }
      }

      setIsChecking(false)
    }

    checkAuth()
  }, [supabaseUser, user, loading, router, requiredRole, fallbackPath, requireProfile])

  // Show loading state while checking authentication
  if (loading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // If no user after checking, don't render anything (will redirect)
  if (!supabaseUser) {
    return null
  }

  // If profile is required but not available, show loading
  if (requireProfile && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  // Render children if all checks pass
  return <>{children}</>
}