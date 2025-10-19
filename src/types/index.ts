// User related types
export interface User {
  id: string
  email: string
  username: string
  full_name?: string
  avatar_url?: string
  phone_number?: string
  date_of_birth?: string
  location?: string
  bio?: string
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  user_id: string
  preferences: UserPreferences
  stats: UserStats
}

export interface UserPreferences {
  currency: string
  timezone: string
  language: string
  notifications: NotificationPreferences
  privacy: PrivacyPreferences
}

export interface NotificationPreferences {
  email: boolean
  push: boolean
  trip_updates: boolean
  budget_alerts: boolean
  friend_requests: boolean
}

export interface PrivacyPreferences {
  profile_visibility: 'public' | 'friends' | 'private'
  trip_visibility: 'public' | 'friends' | 'private'
  allow_friend_requests: boolean
}

export interface UserStats {
  trips_created: number
  trips_joined: number
  total_spent: number
  countries_visited: number
  friends_count: number
}

// Trip related types
export interface Trip {
  id: string
  title: string
  description?: string
  destination: string
  start_date: string
  end_date: string
  status: TripStatus
  budget: number
  currency: string
  cover_image?: string
  created_by: string
  created_at: string
  updated_at: string
  participants: TripParticipant[]
  expenses: Expense[]
  itinerary: ItineraryItem[]
}

export type TripStatus = 'planning' | 'active' | 'completed' | 'cancelled'

export interface TripParticipant {
  id: string
  trip_id: string
  user_id: string
  role: ParticipantRole
  status: ParticipantStatus
  joined_at: string
  user: User
}

export type ParticipantRole = 'owner' | 'admin' | 'member' | 'viewer'
export type ParticipantStatus = 'pending' | 'accepted' | 'declined'

export interface TripInvite {
  id: string
  trip_id: string
  invited_by: string
  invited_email: string
  token: string
  status: 'pending' | 'accepted' | 'declined' | 'expired'
  expires_at: string
  created_at: string
}

// Budget and expense types
export interface Expense {
  id: string
  trip_id: string
  title: string
  description?: string
  amount: number
  currency: string
  category: ExpenseCategory
  paid_by: string
  split_between: string[]
  receipt_url?: string
  location?: string
  date: string
  created_at: string
  updated_at: string
}

export type ExpenseCategory =
  | 'accommodation'
  | 'transportation'
  | 'food'
  | 'activities'
  | 'shopping'
  | 'entertainment'
  | 'health'
  | 'insurance'
  | 'other'

export interface Budget {
  id: string
  trip_id: string
  total_budget: number
  currency: string
  categories: BudgetCategory[]
}

export interface BudgetCategory {
  category: ExpenseCategory
  allocated_amount: number
  spent_amount: number
}

// Itinerary types
export interface ItineraryItem {
  id: string
  trip_id: string
  title: string
  description?: string
  location?: string
  start_time: string
  end_time?: string
  category: ItineraryCategory
  cost?: number
  notes?: string
  order: number
  created_at: string
  updated_at: string
}

export type ItineraryCategory =
  | 'transportation'
  | 'accommodation'
  | 'dining'
  | 'activity'
  | 'sightseeing'
  | 'shopping'
  | 'entertainment'
  | 'rest'
  | 'other'

// AI Assistant types
export interface AIMessage {
  id: string
  trip_id: string
  user_id: string
  content: string
  role: 'user' | 'assistant'
  context?: AIContext
  created_at: string
}

export interface AIContext {
  location?: string
  budget?: number
  preferences?: string[]
  previous_queries?: string[]
  trip_details?: {
    destination: string
    dates: string[]
    participants: number
  }
}

export interface AIRecommendation {
  id: string
  trip_id: string
  type: RecommendationType
  title: string
  description: string
  location?: string
  estimated_cost?: number
  rating?: number
  image_url?: string
  external_url?: string
  created_at: string
}

export type RecommendationType =
  | 'restaurant'
  | 'activity'
  | 'accommodation'
  | 'transportation'
  | 'attraction'
  | 'shopping'
  | 'entertainment'

// Friend/Connection types
export interface Friendship {
  id: string
  requester_id: string
  addressee_id: string
  status: FriendshipStatus
  created_at: string
  updated_at: string
}

export type FriendshipStatus = 'pending' | 'accepted' | 'declined' | 'blocked'

export interface Friend {
  id: string
  user: User
  friendship: Friendship
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
  status: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    total_pages: number
  }
}

// Form types
export interface CreateTripForm {
  title: string
  description?: string
  destination: string
  start_date: string
  end_date: string
  budget: number
  currency: string
}

export interface UpdateTripForm extends Partial<CreateTripForm> {
  status?: TripStatus
  cover_image?: string
}

export interface CreateExpenseForm {
  title: string
  description?: string
  amount: number
  category: ExpenseCategory
  paid_by: string
  split_between: string[]
  receipt_url?: string
  location?: string
  date: string
}

export interface CreateItineraryItemForm {
  title: string
  description?: string
  location?: string
  start_time: string
  end_time?: string
  category: ItineraryCategory
  cost?: number
  notes?: string
}

// Animation types
export interface AnimationConfig {
  duration: number
  delay?: number
  ease?: string
  stagger?: number
  scrollTrigger?: ScrollTriggerConfig
}

export interface ScrollTriggerConfig {
  trigger?: string
  start?: string
  end?: string
  scrub?: boolean | number
  pin?: boolean
  markers?: boolean
}


// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export interface InputProps extends BaseComponentProps {
  type?: string
  placeholder?: string
  value?: string
  defaultValue?: string
  disabled?: boolean
  required?: boolean
  error?: string
  onChange?: (value: string) => void
  onBlur?: () => void
  onFocus?: () => void
}

// Context types
export interface AuthContextType {
  user: User | null
  loading: boolean
  signUp: (email: string, password: string, metadata?: Record<string, any>) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
}

export interface TripContextType {
  currentTrip: Trip | null
  loading: boolean
  createTrip: (trip: CreateTripForm) => Promise<Trip>
  updateTrip: (id: string, updates: UpdateTripForm) => Promise<Trip>
  deleteTrip: (id: string) => Promise<void>
  joinTrip: (inviteToken: string) => Promise<Trip>
  leaveTrip: (id: string) => Promise<void>
  inviteToTrip: (tripId: string, email: string) => Promise<TripInvite>
}

export interface AnimationContextType {
  gsap: any
  timeline: any
  scrollTo: (element: string | HTMLElement, duration?: number, offset?: number) => void
  animate: (element: string | HTMLElement, config: AnimationConfig) => void
  createTimeline: (config?: AnimationConfig) => any
}

// Database Schema (for Supabase) - matches actual database structure
export interface DatabaseSchema {
  Tables: {
    profiles: {
      Row: {
        id: string
        email: string
        full_name?: string
        avatar_url?: string
        phone?: string
        created_at: string
        updated_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'>>
    }
    trips: {
      Row: {
        id: string
        title: string
        description?: string
        destination: string
        start_date: string
        end_date: string
        total_budget: number
        budget_per_person?: number
        currency: string
        status: 'planning' | 'active' | 'completed' | 'cancelled'
        created_by: string
        created_at: string
        updated_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['trips']['Row'], 'id' | 'created_at' | 'updated_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['trips']['Row'], 'id' | 'created_at' | 'updated_at'>>
    }
    trip_members: {
      Row: {
        id: string
        trip_id: string
        user_id: string
        role: 'organizer' | 'member'
        joined_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['trip_members']['Row'], 'id' | 'joined_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['trip_members']['Row'], 'id' | 'joined_at'>>
    }
    expenses: {
      Row: {
        id: string
        trip_id: string
        paid_by: string
        title: string
        description?: string
        category: 'accommodation' | 'transportation' | 'food' | 'activities' | 'shopping' | 'other'
        amount: number
        split_type: 'equal' | 'unequal' | 'percentage'
        receipt_url?: string
        expense_date: string
        created_at: string
        updated_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['expenses']['Row'], 'id' | 'created_at' | 'updated_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['expenses']['Row'], 'id' | 'created_at' | 'updated_at'>>
    }
    itinerary_items: {
      Row: {
        id: string
        trip_id: string
        created_by: string
        title: string
        description?: string
        item_type: 'activity' | 'accommodation' | 'transportation' | 'meal' | 'other'
        start_time?: string
        end_time?: string
        location?: string
        location_url?: string
        actual_cost?: number
        notes?: string
        day_number: number
        created_at: string
        updated_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['itinerary_items']['Row'], 'id' | 'created_at' | 'updated_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['itinerary_items']['Row'], 'id' | 'created_at' | 'updated_at'>>
    }
    ideas: {
      Row: {
        id: string
        trip_id: string
        created_by: string
        title: string
        description?: string
        category?: string
        estimated_cost?: number
        location?: string
        status: 'pending' | 'approved' | 'rejected' | 'converted'
        created_at: string
        updated_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['ideas']['Row'], 'id' | 'created_at' | 'updated_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['ideas']['Row'], 'id' | 'created_at' | 'updated_at'>>
    }
    votes: {
      Row: {
        id: string
        idea_id: string
        user_id: string
        vote_type: number
        created_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['votes']['Row'], 'id' | 'created_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['votes']['Row'], 'id' | 'created_at'>>
    }
    expense_splits: {
      Row: {
        id: string
        expense_id: string
        user_id: string
        amount: number
        percentage?: number
        created_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['expense_splits']['Row'], 'id' | 'created_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['expense_splits']['Row'], 'id' | 'created_at'>>
    }
    settlements: {
      Row: {
        id: string
        trip_id: string
        from_user_id: string
        to_user_id: string
        amount: number
        settled_amount?: number
        settled_at?: string
        notes?: string
        created_at: string
      }
      Insert: Omit<DatabaseSchema['Tables']['settlements']['Row'], 'id' | 'created_at'>
      Update: Partial<Omit<DatabaseSchema['Tables']['settlements']['Row'], 'id' | 'created_at'>>
    }
  }
}