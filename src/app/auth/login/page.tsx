'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/contexts/auth-context'
import { useToast } from '@/hooks/use-toast'
import { gsap } from 'gsap'
import { Check, Loader2, Sparkles } from 'lucide-react'

function LoginPageContent() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [activeAction, setActiveAction] = useState<'email' | 'google' | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const { signIn, signInWithGoogle, loading: authLoading } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const isProcessing = isLoading

  // Check for success/error messages from URL params
  useEffect(() => {
    const message = searchParams.get('message')
    const error = searchParams.get('error')

    if (message) {
      toast({
        title: 'Success',
        description: decodeURIComponent(message)
      })
    }

    if (error) {
      toast({
        title: 'Error',
        description: decodeURIComponent(error),
        variant: 'destructive'
      })
    }
  }, [searchParams, toast])

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-panel] > *', {
        opacity: 0,
        y: 28,
        duration: 0.85,
        ease: 'power3.out'
      })

      gsap.from('[data-auth-card]', {
        opacity: 0,
        y: 36,
        duration: 0.75,
        ease: 'power3.out',
        delay: 0.18
      })

      gsap.from('[data-form-item]', {
        opacity: 0,
        y: 16,
        duration: 0.58,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.32
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setActiveAction('email')
    setIsLoading(true)
    try {
      const { error, success } = await signIn(formData.email, formData.password)

      if (error) {
        toast({
          title: 'Login failed',
          description: error,
          variant: 'destructive'
        })
      } else if (success) {
        toast({
          title: 'Welcome back!',
          description: 'You have been successfully logged in.'
        })

        // Redirect to dashboard or trips page
        router.push('/dashboard')
      }
    } catch (error) {
      console.error(error)
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
        variant: 'destructive'
      })
    } finally {
      setActiveAction(null)
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setActiveAction('google')
    setIsLoading(true)
    try {
      const { error } = await signInWithGoogle()

      if (error) {
        toast({
          title: 'Google sign in failed',
          description: error,
          variant: 'destructive'
        })
      }
      // Note: Google OAuth will redirect automatically on success
    } catch (error) {
      console.error(error)
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
        variant: 'destructive'
      })
    } finally {
      setActiveAction(null)
      setIsLoading(false)
    }
  }

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute -top-24 right-[-12rem] h-80 w-80 rounded-full bg-sunset-200/50 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-[-10rem] h-72 w-72 rounded-full bg-brand-200/40 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-12 px-6 py-16 lg:flex-row lg:items-center lg:px-12">
        <section
          data-hero-panel
          className="flex w-full flex-col gap-10 text-center lg:w-1/2 lg:text-left"
        >
          <div className="space-y-6">
            <span className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-white/70 bg-white/60 px-4 py-1 text-sm font-medium text-brand-600 shadow-sm backdrop-blur lg:self-start">
              <Sparkles className="h-4 w-4" />
              TravelBuddies
            </span>
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Welcome back, traveler
              </h1>
              <p className="text-base text-gray-600 sm:text-lg">
                Pick up where you left off, sync plans with your crew, and keep every detail in one place.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 text-left sm:grid-cols-2">
            {loginHighlights.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-white/70 bg-white/60 p-4 shadow-sm backdrop-blur"
              >
                <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Check className="h-4 w-4" />
                </span>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex w-full justify-center lg:w-[420px]">
          <Card
            data-auth-card
            className="relative w-full max-w-md overflow-hidden border border-white/70 bg-white/80 shadow-xl backdrop-blur"
          >
            <CardHeader className="space-y-3 text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">Sign in</CardTitle>
              <CardDescription className="text-base text-gray-600">
                Access your shared itineraries, budgets, and inspiration in seconds.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-6 sm:p-8">
              {authLoading && !isProcessing && (
                <div
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-50/80 px-3 py-2 text-sm text-brand-700"
                  data-form-item
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Syncing your TravelBuddies workspace...</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2" data-form-item>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    error={errors.email}
                    disabled={isProcessing}
                  />
                </div>

                <div className="space-y-2" data-form-item>
                  <div className="flex items-center justify-between text-sm">
                    <Label htmlFor="password">Password</Label>
                    <Link
                      href="/auth/forgot-password"
                      className="text-brand-600 transition hover:text-brand-700 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    error={errors.password}
                    disabled={isProcessing}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand-600 text-white shadow-md hover:bg-brand-700 focus-visible:ring-brand-500"
                  disabled={isProcessing}
                  loading={isProcessing && activeAction === 'email'}
                  data-form-item
                >
                  Sign in
                </Button>
              </form>

              <div className="relative" data-form-item>
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white/90 px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleGoogleSignIn}
                disabled={isProcessing}
                data-form-item
              >
                {isProcessing && activeAction === 'google' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Redirecting to Google...
                  </>
                ) : (
                  <>
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    Continue with Google
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-gray-600" data-form-item>
                Don&apos;t have an account?{' '}
                <Link href="/auth/signup" className="text-brand-600 transition hover:text-brand-700 hover:underline">
                  Sign up
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

const loginHighlights = [
  {
    title: 'Resume planning fast',
    description: 'Jump back into collaborative itineraries without missing any updates.'
  },
  {
    title: 'Stay aligned',
    description: 'See who changed what and keep everyone in sync with real-time context.'
  },
  {
    title: 'Track budgets easily',
    description: 'Review shared expenses and balances before anyone goes over budget.'
  },
  {
    title: 'Capture every detail',
    description: 'Access saved notes, attachments, and reminders from your last session.'
  }
] as const

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <LoginPageContent />
    </Suspense>
  )
}
