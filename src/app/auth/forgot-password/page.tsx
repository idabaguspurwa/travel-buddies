'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/auth-context'
import { useToast } from '@/hooks/use-toast'
import { gsap } from 'gsap'
import { ArrowLeft, Check, Mail, Sparkles } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [activeStage, setActiveStage] = useState<'form' | 'email-sent'>('form')
  const pageRef = useRef<HTMLDivElement>(null)

  const { resetPassword } = useAuth()
  const { toast } = useToast()

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-panel] > *', {
        opacity: 0,
        y: 30,
        duration: 0.85,
        ease: 'power3.out'
      })

      gsap.from('[data-auth-card]', {
        opacity: 0,
        y: 36,
        duration: 0.78,
        ease: 'power3.out',
        delay: 0.18
      })

      gsap.from('[data-form-item]', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.3
      })
    }, pageRef)

    return () => ctx.revert()
  }, [activeStage])

  const validateEmail = () => {
    if (!email) {
      setError('Email is required')
      return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      return false
    }

    setError('')
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setIsLoading(true)
    setActiveStage('form')
    try {
      const { error, success } = await resetPassword(email)

      if (error) {
        toast({
          title: 'Reset failed',
          description: error,
          variant: 'destructive'
        })
      } else if (success) {
        setIsEmailSent(true)
        setActiveStage('email-sent')
        toast({
          title: 'Reset email sent',
          description: 'Check your inbox for instructions to reset your password.'
        })
      }
    } catch (error) {
      console.error(error)
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    setError('')
  }

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(59,130,246,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute -top-28 right-[-12rem] h-80 w-80 rounded-full bg-sunset-200/50 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-[-10rem] h-72 w-72 rounded-full bg-brand-200/40 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-12 px-6 py-16 lg:flex-row lg:items-center lg:px-12">
        <section
          data-hero-panel
          className="flex w-full flex-col gap-10 text-center lg:w-1/2 lg:text-left"
        >
          <div className="space-y-6">
            <span className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-white/70 bg-white/60 px-4 py-1 text-sm font-medium text-brand-600 shadow-sm backdrop-blur lg:self-start">
              <Sparkles className="h-4 w-4" />
              TravelBuddies Support
            </span>
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                No worries—we&apos;ll get you back in
              </h1>
              <p className="text-base text-gray-600 sm:text-lg">
                Enter your email and we&apos;ll send a secure reset link so you can jump right back into planning.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 text-left sm:grid-cols-2">
            {resetHighlights.map((item) => (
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
            {isEmailSent ? (
              <CardContent className="space-y-6 p-6 sm:p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600" data-form-item>
                  <Mail className="h-6 w-6" />
                </div>
                <div className="space-y-3" data-form-item>
                  <h2 className="text-2xl font-semibold text-gray-900">Check your inbox</h2>
                  <p className="text-sm text-gray-600">
                    We&apos;ve emailed reset instructions to <strong className="font-semibold text-gray-900">{email}</strong>. Follow the link to update your password.
                  </p>
                </div>
                <div className="space-y-3" data-form-item>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setIsEmailSent(false)
                      setActiveStage('form')
                    }}
                  >
                    Try another email
                  </Button>
                  <Link href="/auth/login">
                    <Button type="button" className="w-full bg-brand-600 text-white shadow-md hover:bg-brand-700 focus-visible:ring-brand-500">
                      Back to login
                    </Button>
                  </Link>
                </div>
                <p className="flex items-center justify-center gap-2 text-sm text-gray-500" data-form-item>
                  <ArrowLeft className="h-4 w-4" />
                  Didn&apos;t get it? Please check your spam folder.
                </p>
              </CardContent>
            ) : (
              <>
                <CardHeader className="space-y-3 text-center">
                  <CardTitle className="text-2xl font-bold text-gray-900">Reset your password</CardTitle>
                  <CardDescription className="text-base text-gray-600">
                    We&apos;ll email you a secure link so you can choose a new password.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2" data-form-item>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        error={error}
                        disabled={isLoading}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-brand-600 text-white shadow-md hover:bg-brand-700 focus-visible:ring-brand-500"
                      disabled={isLoading}
                      loading={isLoading}
                      data-form-item
                    >
                      Send reset link
                    </Button>
                  </form>

                  <div className="flex flex-col gap-3 text-sm text-gray-600" data-form-item>
                    <Link
                      href="/auth/login"
                      className="inline-flex items-center justify-center gap-2 text-brand-600 transition hover:text-brand-700 hover:underline"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back to login
                    </Link>
                    <p className="text-xs text-gray-500">
                      Remember your password? Sign in to keep planning amazing trips with your crew.
                    </p>
                  </div>
                </CardContent>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

const resetHighlights = [
  {
    title: 'Secure recovery',
    description: 'Reset links expire quickly to keep your account protected at all times.'
  },
  {
    title: 'Keep planning',
    description: 'Pick up right where you left off—no itineraries or chats are lost.'
  },
  {
    title: 'Quick support',
    description: 'Need help? Reply to the reset email and our team will lend a hand.'
  },
  {
    title: 'Stay notified',
    description: 'We let your devices know when the password changes for extra safety.'
  }
] as const
