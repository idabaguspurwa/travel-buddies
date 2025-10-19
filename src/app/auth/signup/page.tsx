'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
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

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [activeAction, setActiveAction] = useState<'email' | 'google' | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const { signUp, signInWithGoogle, loading: authLoading } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const isProcessing = isLoading

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-panel] > *', {
        opacity: 0,
        y: 32,
        duration: 0.9,
        ease: 'power3.out'
      })

      gsap.from('[data-auth-card]', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.15
      })

      gsap.from('[data-form-item]', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.35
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
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.fullName) {
      newErrors.fullName = 'Full name is required'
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
      const { error, success } = await signUp(
        formData.email,
        formData.password,
        {
          full_name: formData.fullName
        }
      )

      if (error) {
        toast({
          title: 'Sign up failed',
          description: error,
          variant: 'destructive'
        })
      } else if (success) {
        setShowSuccess(true)
        toast({
          title: 'Account created!',
          description: 'Please check your email to verify your account.'
        })

        // Redirect to login after showing success message
        setTimeout(() => {
          router.push('/auth/login')
        }, 3000)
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

  const handleGoogleSignUp = async () => {
    setActiveAction('google')
    setIsLoading(true)
    try {
      const { error } = await signInWithGoogle()

      if (error) {
        toast({
          title: 'Google sign up failed',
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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute -top-32 right-[-12rem] h-96 w-96 rounded-full bg-sunset-200/50 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-8rem] left-[-10rem] h-80 w-80 rounded-full bg-brand-200/40 blur-[100px]" />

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
                Start planning unforgettable trips with your crew
              </h1>
              <p className="text-base text-gray-600 sm:text-lg">
                Create a shared space for itineraries, budgets, and inspiration in just a few clicks.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 text-left sm:grid-cols-2">
            {signupHighlights.map((item) => (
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
          {showSuccess ? (
            <Card
              data-auth-card
              className="relative w-full max-w-md overflow-hidden border border-white/70 bg-white/80 shadow-xl backdrop-blur"
            >
              <CardContent className="space-y-4 p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-gray-900">Check your email</h2>
                  <p className="text-sm text-gray-600">
                    We&apos;ve sent a verification link to {formData.email}. Follow the link to activate
                    your account and start planning.
                  </p>
                </div>
                <p className="text-xs text-gray-500">
                  Redirecting you to the login page...
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card
              data-auth-card
              className="relative w-full max-w-md overflow-hidden border border-white/70 bg-white/80 shadow-xl backdrop-blur"
            >
              <CardHeader className="space-y-3 text-center">
                <CardTitle className="text-2xl font-bold">Create your account</CardTitle>
                <CardDescription className="text-base text-gray-600">
                  Join TravelBuddies to plan smarter, split costs, and capture memorable itineraries together.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6 sm:p-8">
                {authLoading && !isProcessing && (
                  <div
                    className="flex items-center justify-center gap-2 rounded-lg bg-brand-50/80 px-3 py-2 text-sm text-brand-700"
                    data-form-item
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Connecting to TravelBuddies...</span>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2" data-form-item>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      error={errors.fullName}
                      disabled={isProcessing}
                    />
                  </div>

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
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      error={errors.password}
                      disabled={isProcessing}
                    />
                  </div>

                  <div className="space-y-2" data-form-item>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      error={errors.confirmPassword}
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
                  Create account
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
                  onClick={handleGoogleSignUp}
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
                  Already have an account?{' '}
                  <Link href="/auth/login" className="text-brand-600 transition hover:text-brand-700 hover:underline">
                    Sign in
                  </Link>
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

const signupHighlights = [
  {
    title: 'Coordinate faster',
    description: 'Build shared itineraries and keep everyone on the same page instantly.'
  },
  {
    title: 'Track budgets easily',
    description: 'Split costs transparently and manage expenses without mess.'
  },
  {
    title: 'Collect ideas together',
    description: 'Save inspiration, votes, and notes from the whole crew.'
  },
  {
    title: 'Stay in sync',
    description: 'Smart reminders make sure no reservation or travel detail gets lost.'
  }
] as const
