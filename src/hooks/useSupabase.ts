'use client'

import { useState, useEffect } from 'react'
import { createSupabaseClientSafe, areSupabaseEnvVarsAvailable } from '@/lib/supabase'

export const useSupabase = () => {
  const [client, setClient] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') {
      setLoading(false)
      return
    }

    const initializeClient = () => {
      try {
        console.log('useSupabase - Initializing client...', {
          envVarsAvailable: areSupabaseEnvVarsAvailable(),
          retryCount
        })

        // Check if environment variables are available
        if (!areSupabaseEnvVarsAvailable()) {
          const errorMsg = 'Supabase environment variables are not properly configured. Please check your .env.local file and restart the development server.'
          console.error(errorMsg)
          setError(errorMsg)
          setLoading(false)
          return
        }

        // Use the safe client creation method
        const supabaseClient = createSupabaseClientSafe()

        if (!supabaseClient) {
          const errorMsg = 'Supabase client is not available. This is normal during SSR or when environment variables are not loaded yet.'
          console.warn(errorMsg)
          // Don't set error state, just continue with null client
          setClient(null)
          setError(null)
          setLoading(false)
          return
        }

        console.log('Supabase client created successfully')
        setClient(supabaseClient)
        setError(null)
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to initialize Supabase client'
        console.error('Error creating Supabase client:', err)
        setError(errorMsg)

        // Retry up to 3 times if there's an error
        if (retryCount < 3) {
          console.log(`Retrying Supabase client creation... Attempt ${retryCount + 1}/3`)
          setTimeout(() => setRetryCount(prev => prev + 1), 1000 * (retryCount + 1))
          return
        }
      } finally {
        if (retryCount === 0 || (retryCount > 0 && error)) {
          setLoading(false)
        }
      }
    }

    initializeClient()
  }, [retryCount])

  return { client, loading, error }
}

export default useSupabase