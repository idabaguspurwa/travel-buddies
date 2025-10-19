import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
})

export const metadata: Metadata = {
  title: {
    default: "TravelBuddies - Plan Your Perfect Trip Together",
    template: "%s | TravelBuddies"
  },
  description: "Collaborative travel planning app that makes organizing group trips effortless. Share budgets, itineraries, and expenses with your travel buddies.",
  keywords: ["travel", "planning", "group travel", "budget", "itinerary", "collaboration"],
  authors: [{ name: "TravelBuddies Team" }],
  creator: "TravelBuddies",
  publisher: "TravelBuddies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    title: "TravelBuddies - Plan Your Perfect Trip Together",
    description: "Collaborative travel planning app that makes organizing group trips effortless. Share budgets, itineraries, and expenses with your travel buddies.",
    siteName: "TravelBuddies",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TravelBuddies - Collaborative Travel Planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TravelBuddies - Plan Your Perfect Trip Together",
    description: "Collaborative travel planning app that makes organizing group trips effortless.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans min-h-screen bg-background text-foreground antialiased`}>
        <AuthProvider>
          <div className="relative flex min-h-screen flex-col">
            {/* Main content area */}
            <main className="flex-1" data-page-content>
              {children}
            </main>

            {/* Global components */}
            <Toaster />

            {/* Accessibility skip link */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-brand-500 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-600"
            >
              Skip to main content
            </a>
          </div>
        </AuthProvider>

        {/* Performance monitoring script in development */}
        {process.env.NODE_ENV === "development" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                // Monitor GSAP performance
                if (typeof window !== 'undefined') {
                  let frameCount = 0;
                  let lastTime = performance.now();

                  function measureFPS() {
                    frameCount++;
                    const currentTime = performance.now();

                    if (currentTime >= lastTime + 1000) {
                      const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                      console.log(\`FPS: \${fps}\`);
                      frameCount = 0;
                      lastTime = currentTime;
                    }

                    requestAnimationFrame(measureFPS);
                  }

                  // Start FPS monitoring after page load
                  window.addEventListener('load', () => {
                    requestAnimationFrame(measureFPS);
                  });
                }
              `
            }}
          />
        )}
      </body>
    </html>
  )
}