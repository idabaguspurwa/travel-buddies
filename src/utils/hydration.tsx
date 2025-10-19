"use client"

import React, { useEffect, useState } from "react"

/**
 * Hook to track if the component has mounted on the client
 * This helps prevent hydration mismatches by ensuring client-only code only runs after mount
 * Uses a deferred approach to prevent hydration mismatches
 */
export function useIsMounted() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Use setTimeout to ensure this runs after hydration is complete
    const timeoutId = setTimeout(() => {
      setIsMounted(true)
    }, 0)

    return () => clearTimeout(timeoutId)
  }, [])

  return isMounted
}

/**
 * Hook that returns a boolean indicating if we're on the client side
 * Useful for conditional rendering of client-only features
 */
export function useIsClient() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return isClient
}

/**
 * Component wrapper that prevents hydration mismatches
 * Children will only render on the client side
 */
export function ClientOnly({ children, fallback = null }: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const isMounted = useIsMounted()

  if (!isMounted) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

/**
 * Component that prevents server-side rendering entirely
 * Useful for components that cause hydration mismatches
 */
export function NoSSR({ children, fallback = null }: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

/**
 * Utility function to safely run code only on the client side
 */
export function runClientOnly(callback: () => void) {
  if (typeof window !== "undefined") {
    callback()
  }
}

/**
 * Utility function to safely run code only after component mount
 */
export function runAfterMount(callback: () => void) {
  if (typeof window !== "undefined") {
    // Use requestAnimationFrame to ensure the component is fully mounted
    requestAnimationFrame(callback)
  }
}