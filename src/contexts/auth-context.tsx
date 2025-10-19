'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { useSupabase } from '@/hooks/useSupabase'

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface AuthContextType {
  user: User | null
  supabaseUser: SupabaseUser | null
  loading: boolean
  signUp: (email: string, password: string, metadata?: Record<string, any>) => Promise<{ error?: string; success?: boolean }>
  signIn: (email: string, password: string) => Promise<{ error?: string; success?: boolean }>
  signInWithGoogle: () => Promise<{ error?: string; success?: boolean }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<{ error?: string; success?: boolean }>
  updatePassword: (password: string) => Promise<{ error?: string; success?: boolean }>
  updateProfile: (updates: Partial<User>) => Promise<{ error?: string; success?: boolean }>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { client: supabase, loading: supabaseLoading, error: supabaseError } = useSupabase()
  const [user, setUser] = useState<User | null>(null)
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)

  // Create user profile in database
  const createUserProfile = async (supabaseUser: SupabaseUser): Promise<User | null> => {
    try {
      const userData = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        username: supabaseUser.email?.split('@')[0] || '', // Generate username from email
        full_name: supabaseUser.user_metadata?.full_name || null,
        avatar_url: supabaseUser.user_metadata?.avatar_url || null,
        phone: supabaseUser.user_metadata?.phone || null
      }

      const { data, error } = await supabase
        .from('profiles')
        .insert(userData)
        .select()
        .single()

      if (error) {
        console.error('Error creating user profile:', error)
        return null
      }

      if (data) {
        return {
          id: data.id,
          email: data.email || '',
          full_name: data.full_name || undefined,
          avatar_url: data.avatar_url || undefined,
          phone: data.phone || undefined,
          created_at: data.created_at,
          updated_at: data.updated_at
        }
      }

      return null
    } catch (error) {
      console.error('Error in createUserProfile:', error)
      return null
    }
  }

  // Sync user profile from Supabase Auth to database
  const syncUserProfile = async (supabaseUser: SupabaseUser): Promise<User | null> => {
    try {
      // First try to get existing profile
      const { data: existingProfile, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .single()

      if (fetchError && fetchError.code !== 'PGRST116') { // Not found error
        console.error('Error fetching user profile:', fetchError)
        return null
      }

      // If profile exists, update it with latest auth data
      if (existingProfile) {
        const updates: any = {}

        // Update fields if they're different
        if (existingProfile.email !== supabaseUser.email) {
          updates.email = supabaseUser.email
        }
        if (existingProfile.full_name !== supabaseUser.user_metadata?.full_name) {
          updates.full_name = supabaseUser.user_metadata?.full_name
        }
        if (existingProfile.avatar_url !== supabaseUser.user_metadata?.avatar_url) {
          updates.avatar_url = supabaseUser.user_metadata?.avatar_url
        }

        // Only update if there are changes
        if (Object.keys(updates).length > 0) {
          const { data: updatedProfile, error: updateError } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', supabaseUser.id)
            .select()
            .single()

          if (updateError) {
            console.error('Error updating user profile:', updateError)
            return null
          }

          return {
            id: updatedProfile.id,
            email: updatedProfile.email || '',
            full_name: updatedProfile.full_name || undefined,
            avatar_url: updatedProfile.avatar_url || undefined,
            phone: updatedProfile.phone || undefined,
            created_at: updatedProfile.created_at,
            updated_at: updatedProfile.updated_at
          }
        }

        return {
          id: existingProfile.id,
          email: existingProfile.email || '',
          full_name: existingProfile.full_name || undefined,
          avatar_url: existingProfile.avatar_url || undefined,
          phone: existingProfile.phone || undefined,
          created_at: existingProfile.created_at,
          updated_at: existingProfile.updated_at
        }
      } else {
        // Create new profile if it doesn't exist
        return await createUserProfile(supabaseUser)
      }
    } catch (error) {
      console.error('Error in syncUserProfile:', error)
      return null
    }
  }

  // Fetch user profile from database
  const fetchUserProfile = async (supabaseUserId: string): Promise<User | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', supabaseUserId)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return null
      }

      if (data) {
        return {
          id: data.id,
          email: data.email || '',
          full_name: data.full_name || undefined,
          avatar_url: data.avatar_url || undefined,
          phone: data.phone || undefined,
          created_at: data.created_at,
          updated_at: data.updated_at
        }
      }

      return null
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
      return null
    }
  }

  // Initialize auth state
  useEffect(() => {
    if (supabaseLoading) return

    // If there's a Supabase initialization error, stop loading
    if (supabaseError) {
      console.error('Supabase initialization failed:', supabaseError)
      setLoading(false)
      return
    }

    if (!supabase) {
      console.error('Supabase client not available')
      setLoading(false)
      return
    }

    const initializeAuth = async () => {
      try {
        // Check if supabase client is available
        if (!supabase) {
          console.log('Supabase client not available, skipping auth initialization')
          setLoading(false)
          return
        }

        // Get current session
        const { data: { session }, error } = await supabase.auth.getSession()

        if (error) {
          console.error('Error getting session:', error)
          setLoading(false)
          return
        }

        if (session?.user) {
          setSupabaseUser(session.user)

          // Sync user profile from Supabase Auth to database
          const userProfile = await syncUserProfile(session.user)
          setUser(userProfile)
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()

    // Listen for auth changes
    let subscription: any = null

    if (supabase) {
      const { data } = supabase.auth.onAuthStateChange(
        async (event: any, session: any) => {
          console.log('Auth state changed:', event, session?.user?.id)

          if (session?.user) {
            setSupabaseUser(session.user)

            // Sync user profile from Supabase Auth to database
            const userProfile = await syncUserProfile(session.user)
            setUser(userProfile)
          } else {
            setSupabaseUser(null)
            setUser(null)
          }

          setLoading(false)
        }
      )
      subscription = data.subscription
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe()
      }
    }
  }, [supabase, supabaseLoading])

  // Sign up function
  const signUp = async (email: string, password: string, metadata?: Record<string, any>) => {
    try {
      setLoading(true)

      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      })

      if (error) {
        return { error: error.message, success: false }
      }

      // If sign up is successful and user is created (not just email confirmation)
      if (data.user && !data.session) {
        return {
          error: 'Please check your email to verify your account.',
          success: false
        }
      }

      return { success: true }
    } catch (error) {
      console.error('Sign up error:', error)
      return { error: 'An unexpected error occurred during sign up.', success: false }
    } finally {
      setLoading(false)
    }
  }

  // Sign in function
  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true)

      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        return { error: error.message, success: false }
      }

      return { success: true }
    } catch (error) {
      console.error('Sign in error:', error)
      return { error: 'An unexpected error occurred during sign in.', success: false }
    } finally {
      setLoading(false)
    }
  }

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      setLoading(true)

      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      // Get origin safely for SSR compatibility
      const getOrigin = () => {
        if (typeof window !== 'undefined') {
          return window.location.origin
        }
        return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${getOrigin()}/auth/callback`
        }
      })

      if (error) {
        return { error: error.message, success: false }
      }

      return { success: true }
    } catch (error) {
      console.error('Google sign in error:', error)
      return { error: 'An unexpected error occurred during Google sign in.', success: false }
    } finally {
      setLoading(false)
    }
  }

  // Sign out function
  const signOut = async () => {
    try {
      setLoading(true)
      if (supabase) {
        await supabase.auth.signOut()
      }
    } catch (error) {
      console.error('Sign out error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Reset password function
  const resetPassword = async (email: string) => {
    try {
      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      // Get origin safely for SSR compatibility
      const getOrigin = () => {
        if (typeof window !== 'undefined') {
          return window.location.origin
        }
        return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${getOrigin()}/reset-password`
      })

      if (error) {
        return { error: error.message, success: false }
      }

      return { success: true }
    } catch (error) {
      console.error('Reset password error:', error)
      return { error: 'An unexpected error occurred while sending reset email.', success: false }
    }
  }

  // Update password function
  const updatePassword = async (password: string) => {
    try {
      setLoading(true)

      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      const { error } = await supabase.auth.updateUser({
        password
      })

      if (error) {
        return { error: error.message, success: false }
      }

      return { success: true }
    } catch (error) {
      console.error('Update password error:', error)
      return { error: 'An unexpected error occurred while updating password.', success: false }
    } finally {
      setLoading(false)
    }
  }

  // Update profile function
  const updateProfile = async (updates: Partial<User>) => {
    try {
      if (!supabaseUser) {
        return { error: 'No authenticated user found.', success: false }
      }

      if (!supabase) {
        return { error: 'Supabase client not available. Please refresh the page and try again.', success: false }
      }

      setLoading(true)

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', supabaseUser.id)
        .select()
        .single()

      if (error) {
        return { error: error.message, success: false }
      }

      if (data) {
        const updatedUser: User = {
          id: data.id,
          email: data.email || user?.email || '',
          full_name: data.full_name || undefined,
          avatar_url: data.avatar_url || undefined,
          phone: data.phone || undefined,
          created_at: data.created_at,
          updated_at: data.updated_at
        }

        setUser(updatedUser)
      }

      return { success: true }
    } catch (error) {
      console.error('Update profile error:', error)
      return { error: 'An unexpected error occurred while updating profile.', success: false }
    } finally {
      setLoading(false)
    }
  }

  // Refresh user function
  const refreshUser = async () => {
    if (!supabaseUser) return

    try {
      const userProfile = await fetchUserProfile(supabaseUser.id)
      setUser(userProfile)
    } catch (error) {
      console.error('Error refreshing user:', error)
    }
  }

  const value: AuthContextType = {
    user,
    supabaseUser,
    loading: loading || supabaseLoading,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile,
    refreshUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
