"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { gsap } from "@/animations/gsap/client"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, MapPin, Users, DollarSign, Calendar, Sparkles } from "lucide-react"
import { createScrollReveal, createStaggerAnimation } from "@/animations/gsap/client"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-title]", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.1,
      })

      gsap.from("[data-hero-subtitle]", {
        opacity: 0,
        y: 26,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.25,
      })

      gsap.from("[data-hero-cta] > *", {
        opacity: 0,
        y: 18,
        scale: 0.96,
        duration: 0.65,
        ease: "back.out(1.4)",
        delay: 0.35,
        stagger: 0.12,
      })

      gsap.from("[data-hero-card]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.5,
        stagger: 0.12,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    createScrollReveal("[data-features-section]", "fadeInUp")
    createStaggerAnimation("[data-feature-card]")
    createScrollReveal("[data-stats-section]", "fadeInUp")
    createStaggerAnimation("[data-stat-card]")
    createScrollReveal("[data-cta-section]", "fadeInUp")
  }, [])

  return (
    <div className="min-h-screen">
      <section ref={heroRef} className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.25),transparent_65%)]" />
        <div className="container relative mx-auto grid gap-12 px-6 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
          <div className="flex flex-col items-start gap-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white/70 px-4 py-1 text-sm font-medium text-brand-600 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Plan together, travel better
            </div>
            <div className="space-y-6">
              <h1
                data-hero-title
                className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
              >
                Coordinate unforgettable trips with{" "}
                <span className="bg-gradient-to-r from-brand-500 via-accent-500 to-sunset-500 bg-clip-text text-transparent">
                  TravelBuddies
                </span>
              </h1>
              <p
                data-hero-subtitle
                className="text-lg text-muted-foreground sm:text-xl"
              >
                Craft itineraries together, keep budgets transparent, and share the excitement from the very first idea.
              </p>
            </div>
            <div data-hero-cta className="flex w-full flex-col gap-4 sm:flex-row">
              <Link
                href="/auth/signup"
                className={cn(
                  buttonVariants({ size: "lg", variant: "default" }),
                  "w-full sm:w-auto !bg-brand-600 !text-white shadow-md hover:!bg-brand-700 focus-visible:ring-brand-500"
                )}
              >
                <span className="flex items-center justify-center gap-2">
                  Get started free
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="#features"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "w-full sm:w-auto !border-brand-200 !bg-white/90 !text-brand-600 hover:!bg-brand-50 focus-visible:ring-brand-400"
                )}
              >
                <span>Explore features</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-lg backdrop-blur sm:grid-cols-2">
            {heroHighlights.map((highlight) => (
              <Card
                key={highlight.title}
                data-hero-card
                className="border border-brand-100/70 bg-white/90 shadow-sm"
              >
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    {highlight.icon}
                  </div>
                  <CardTitle className="text-base font-semibold text-gray-900">
                    {highlight.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground">
                    {highlight.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section data-features-section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Perfect Trip Planning
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From collaborative planning to AI-powered recommendations, we&apos;ve got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card
                key={feature.title}
                data-feature-card
                className="destination-card hover:shadow-medium border-gray-200"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-accent-500 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-3" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section data-stats-section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Travelers Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                data-stat-card
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-cta-section className="py-20 bg-gradient-to-r from-brand-500 to-accent-500">
        <div className="container mx-auto px-6 text-center lg:px-12">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Plan Your Next Adventure?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of travelers who are already planning amazing trips together.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const heroHighlights = [
  {
    icon: <Users className="h-5 w-5 text-brand-600" />,
    title: "Collaborative itineraries",
    description: "Draft plans together, capture votes, and keep everyone aligned.",
  },
  {
    icon: <DollarSign className="h-5 w-5 text-forest-600" />,
    title: "Transparent budgets",
    description: "Track expenses, split costs fairly, and avoid awkward maths.",
  },
  {
    icon: <MapPin className="h-5 w-5 text-sunset-600" />,
    title: "Smart destination picks",
    description: "Get AI-curated ideas tailored to your crew’s style and budget.",
  },
  {
    icon: <Calendar className="h-5 w-5 text-ocean-600" />,
    title: "Timeline clarity",
    description: "Visualise travel days, bookings, and shared reminders at a glance.",
  },
] as const

const features = [
  {
    icon: Users,
    title: "Collaborative Planning",
    description: "Plan trips together with your travel buddies in real-time.",
    highlights: [
      "Shared itineraries",
      "Real-time updates",
      "Group discussions",
      "Role-based permissions",
    ],
  },
  {
    icon: DollarSign,
    title: "Smart Budget Tracking",
    description: "Keep track of expenses and split costs fairly among participants.",
    highlights: [
      "Expense tracking",
      "Automatic splitting",
      "Budget alerts",
      "Currency conversion",
    ],
  },
  {
    icon: Calendar,
    title: "Interactive Itinerary",
    description: "Create detailed day-by-day plans with activities and reservations.",
    highlights: [
      "Drag & drop planning",
      "Time management",
      "Reservation links",
      "Offline access",
    ],
  },
  {
    icon: MapPin,
    title: "Destination Discovery",
    description: "Explore new places with AI-powered recommendations.",
    highlights: [
      "AI suggestions",
      "Local insights",
      "Weather integration",
      "Travel guides",
    ],
  },
  {
    icon: Users,
    title: "Social Features",
    description: "Connect with friends and share your travel experiences.",
    highlights: [
      "Friend system",
      "Photo sharing",
      "Travel stories",
      "Reviews & ratings",
    ],
  },
  {
    icon: Sparkles,
    title: "AI Trip Assistant",
    description: "Get personalized recommendations and help with planning.",
    highlights: [
      "Smart suggestions",
      "Budget optimization",
      "Route planning",
      "24/7 assistance",
    ],
  },
] as const

const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "10K+", label: "Trips Planned" },
  { value: "100+", label: "Countries" },
  { value: "4.8?", label: "App Rating" },
] as const
