'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/auth-context'
import { gsap } from 'gsap'

export default function UnauthorizedPage() {
  const { user, signOut } = useAuth()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in animation
      gsap.from('.unauthorized-card', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
      })

      // Animate elements
      gsap.from('.unauthorized-element', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <Card className="w-full max-w-md unauthorized-card">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 unauthorized-element">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-red-900 unauthorized-element">
            Access Denied
          </CardTitle>
          <CardDescription className="unauthorized-element">
            You don't have permission to access this page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2 unauthorized-element">
            <p className="text-sm text-gray-600">
              {user ? (
                <>
                  Signed in as <strong>{user.email}</strong>
                </>
              ) : (
                'You need to be signed in to access this page.'
              )}
            </p>
            <p className="text-xs text-gray-500">
              If you believe this is an error, please contact your trip organizer or system administrator.
            </p>
          </div>

          <div className="space-y-2 unauthorized-element">
            <Link href="/dashboard">
              <Button className="w-full">
                Go to Dashboard
              </Button>
            </Link>

            {user && (
              <Button
                variant="outline"
                className="w-full"
                onClick={handleSignOut}
              >
                Sign Out
              </Button>
            )}

            <Link href="/auth/login">
              <Button variant="ghost" className="w-full">
                Sign In with Different Account
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}