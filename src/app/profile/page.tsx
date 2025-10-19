'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ProtectedRoute } from '@/components/auth/protected-route'
import { useAuth } from '@/contexts/auth-context'
import { useToast } from '@/hooks/use-toast'
import { gsap } from 'gsap'
import { Camera, Upload, User } from 'lucide-react'

function ProfilePageContent() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const { user, updateProfile } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Check if profile completion is required
  const isRequired = searchParams.get('required') === 'true'

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setFormData({
        full_name: user.full_name || '',
        phone: user.phone || '',
        email: user.email || ''
      })
      setAvatarPreview(user.avatar_url || null)
    }
  }, [user])

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in animation
      gsap.from('.profile-content', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
      })

      // Stagger form elements
      gsap.from('.form-element', {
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

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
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

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Invalid file',
        description: 'Please select an image file.',
        variant: 'destructive'
      })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'File too large',
        description: 'Please select an image smaller than 5MB.',
        variant: 'destructive'
      })
      return
    }

    setIsUploading(true)

    try {
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // In a real implementation, you would upload to Supabase Storage
      // For now, we'll simulate the upload
      await new Promise(resolve => setTimeout(resolve, 1500))

      toast({
        title: 'Avatar uploaded',
        description: 'Your profile picture has been updated.'
      })

      // Note: In a real app, you would get the URL from Supabase Storage
      // and update it in the user profile
    } catch (error) {
      console.error(error)
      toast({
        title: 'Upload failed',
        description: 'Failed to upload avatar. Please try again.',
        variant: 'destructive'
      })
      setAvatarPreview(user?.avatar_url || null)
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const { error, success } = await updateProfile({
        full_name: formData.full_name,
        phone: formData.phone,
        avatar_url: avatarPreview || undefined
      })

      if (error) {
        toast({
          title: 'Update failed',
          description: error,
          variant: 'destructive'
        })
      } else if (success) {
        toast({
          title: 'Profile updated',
          description: 'Your profile has been successfully updated.'
        })

        if (isRequired) {
          // Redirect to dashboard if profile completion was required
          router.push('/dashboard')
        }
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

  return (
    <ProtectedRoute requireProfile={!isRequired}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                  ← Back to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-2xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="profile-content">
              {isRequired && (
                <Alert className="mb-6">
                  <AlertDescription>
                    Please complete your profile to continue using TravelBuddies.
                  </AlertDescription>
                </Alert>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                  <CardDescription>
                    Update your personal information and profile picture.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Avatar Upload */}
                    <div className="flex items-center space-x-4 form-element">
                      <div className="relative">
                        <div
                          className="relative w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden group"
                          onClick={handleAvatarClick}
                        >
                          {avatarPreview ? (
                            <Image
                              src={avatarPreview}
                              alt="Profile"
                              fill
                              className="object-cover"
                              sizes="96px"
                            />
                          ) : (
                            <User className="w-12 h-12 text-gray-400" />
                          )}
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                            <Camera className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        {isUploading && (
                          <div className="absolute inset-0 rounded-full bg-white bg-opacity-75 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                          </div>
                        )}
                      </div>
                      <div>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleAvatarClick}
                          disabled={isUploading}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          {isUploading ? 'Uploading...' : 'Change Avatar'}
                        </Button>
                        <p className="text-sm text-gray-500 mt-1">
                          JPG, PNG or GIF up to 5MB
                        </p>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>

                    <Separator />

                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Personal Information</h3>

                      <div className="space-y-2 form-element">
                        <Label htmlFor="full_name">Full Name</Label>
                        <Input
                          id="full_name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.full_name}
                          onChange={(e) => handleInputChange('full_name', e.target.value)}
                          error={errors.full_name}
                          disabled={isLoading}
                          required
                        />
                      </div>

                      <div className="space-y-2 form-element">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          error={errors.email}
                          disabled={isLoading}
                          required
                        />
                      </div>

                      <div className="space-y-2 form-element">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          disabled={isLoading}
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Account Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Account Information</h3>

                      <div className="space-y-2">
                        <Label>Account Status</Label>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-600">Active</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Member Since</Label>
                        <p className="text-sm text-gray-600">
                          {user ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label>User ID</Label>
                        <p className="text-sm text-gray-600 font-mono">
                          {user?.id || 'Unknown'}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center pt-4 form-element">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push('/dashboard')}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={isLoading}
                        loading={isLoading}
                      >
                        {isRequired ? 'Complete Profile' : 'Save Changes'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <ProfilePageContent />
    </Suspense>
  )
}
