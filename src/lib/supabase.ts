import { createClient } from '@supabase/supabase-js'
import type { DatabaseSchema } from '@/types/index'

// Global constants for environment variables - this ensures they are captured at module load time
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Client instance cache
let clientInstance: any = null
let hasInitialized = false

// Validate environment variables early
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('Supabase environment variables are missing:', {
    url: !!SUPABASE_URL,
    key: !!SUPABASE_ANON_KEY
  })
}

// Dynamic client creation that only works when environment variables are available
export const createSupabaseClient = () => {
  // Prevent initialization during SSR/module loading
  if (typeof window === 'undefined') {
    return null
  }

  // Return cached instance if available
  if (clientInstance) {
    return clientInstance
  }

  // Mark as initialized to prevent infinite loops
  if (hasInitialized) {
    return clientInstance
  }

  hasInitialized = true

  // Use the captured environment variables
  const supabaseUrl = SUPABASE_URL
  const supabaseAnonKey = SUPABASE_ANON_KEY

  // Check if environment variables are available
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Supabase environment variables are not available during client creation')
    return null
  }

  // Validate that we have actual values (not placeholders)
  if (
    supabaseUrl.includes('your-project-id') ||
    supabaseAnonKey.includes('your_supabase_anon_key')
  ) {
    console.error('Supabase credentials appear to be placeholders')
    return null
  }

  try {
    clientInstance = createClient<DatabaseSchema>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
    console.log('Supabase client created successfully')
    return clientInstance
  } catch (error) {
    console.error('Failed to create Supabase client:', error)
    return null
  }
}

// Safe client creation that returns null if initialization fails
export const createSupabaseClientSafe = () => {
  try {
    return createSupabaseClient()
  } catch (error) {
    console.error('Supabase client creation failed:', error)
    return null
  }
}

// Check if environment variables are available and valid
export const areSupabaseEnvVarsAvailable = () => {
  // Use the captured constants
  const supabaseUrl = SUPABASE_URL
  const supabaseAnonKey = SUPABASE_ANON_KEY

  return !!(
    supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your_supabase_anon_key')
  )
}

export default createSupabaseClient
