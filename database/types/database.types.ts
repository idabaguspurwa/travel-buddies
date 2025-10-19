// ========================================
// Database Type Definitions for TravelBuddies
// ========================================
// Author: Backend Engineer
// Date: 2025-10-17
// Description: TypeScript types matching the database schema

// ========================================
// Enums
// ========================================

export type TripStatus = 'planning' | 'active' | 'completed' | 'cancelled';
export type MemberRole = 'organizer' | 'member';
export type ExpenseCategory = 'accommodation' | 'transportation' | 'food' | 'activities' | 'shopping' | 'other';
export type SplitType = 'equal' | 'unequal' | 'percentage';
export type IdeaStatus = 'pending' | 'approved' | 'rejected' | 'converted';
export type ItineraryItemType = 'activity' | 'accommodation' | 'transportation' | 'meal' | 'other';
export type VoteType = 1 | -1;

// ========================================
// Core Types
// ========================================

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface Trip {
  id: string;
  title: string;
  description: string | null;
  destination: string;
  start_date: string;
  end_date: string;
  total_budget: number;
  budget_per_person: number | null;
  currency: string;
  status: TripStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface TripMember {
  id: string;
  trip_id: string;
  user_id: string;
  role: MemberRole;
  joined_at: string;
}

export interface Idea {
  id: string;
  trip_id: string;
  created_by: string;
  title: string;
  description: string | null;
  category: string | null;
  estimated_cost: number | null;
  location: string | null;
  status: IdeaStatus;
  created_at: string;
  updated_at: string;
}

export interface Vote {
  id: string;
  idea_id: string;
  user_id: string;
  vote_type: VoteType;
  created_at: string;
}

export interface ItineraryItem {
  id: string;
  trip_id: string;
  created_by: string;
  title: string;
  description: string | null;
  item_type: ItineraryItemType;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  location_url: string | null;
  actual_cost: number | null;
  notes: string | null;
  day_number: number;
  created_at: string;
  updated_at: string;
}

export interface Expense {
  id: string;
  trip_id: string;
  paid_by: string;
  title: string;
  description: string | null;
  category: ExpenseCategory;
  amount: number;
  split_type: SplitType;
  receipt_url: string | null;
  expense_date: string;
  created_at: string;
  updated_at: string;
}

export interface ExpenseSplit {
  id: string;
  expense_id: string;
  user_id: string;
  amount: number;
  percentage: number | null;
  created_at: string;
}

export interface Settlement {
  id: string;
  trip_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  settled_amount: number;
  settled_at: string | null;
  notes: string | null;
  created_at: string;
}

// ========================================
// Extended Types with Relations
// ========================================

export interface TripWithMembers extends Trip {
  trip_members: (TripMember & { profiles: Profile })[];
  _count: {
    trip_members: number;
  };
}

export interface TripWithDetails extends Trip {
  trip_members: (TripMember & { profiles: Profile })[];
  ideas: (Idea & { profiles: Profile })[];
  itinerary_items: (ItineraryItem & { profiles: Profile })[];
  expenses: (Expense & { profiles: Profile })[];
  _count: {
    trip_members: number;
    ideas: number;
    itinerary_items: number;
    expenses: number;
  };
}

export interface IdeaWithVotes extends Idea {
  profiles: Profile;
  votes: Vote[];
  _count: {
    votes: number;
    upvotes: number;
    downvotes: number;
  };
}

export interface IdeaWithUserVote extends Idea {
  profiles: Profile;
  user_vote: Vote | null;
  _count: {
    votes: number;
    upvotes: number;
    downvotes: number;
  };
}

export interface ExpenseWithSplits extends Expense {
  profiles: Profile;
  expense_splits: (ExpenseSplit & { profiles: Profile })[];
  _sum: {
    expense_splits: {
      amount: number | null;
    };
  };
}

export interface ItineraryItemWithUser extends ItineraryItem {
  profiles: Profile;
}

// ========================================
// Budget and Balance Types
// ========================================

export interface TripBudgetSummary {
  total_budget: number;
  total_spent: number;
  amount_remaining: number;
  member_count: number;
}

export interface UserTripBalance {
  total_paid: number;
  total_owed: number;
  net_balance: number;
}

export interface UserSettlementSummary {
  user_id: string;
  user: Profile;
  amount_owed_to_user: number;
  amount_user_owes: number;
  net_amount: number;
}

// ========================================
// API Request/Response Types
// ========================================

// Trip creation
export interface CreateTripRequest {
  title: string;
  description?: string;
  destination: string;
  start_date: string;
  end_date: string;
  total_budget: number;
  budget_per_person?: number;
  currency?: string;
}

export interface CreateTripResponse {
  trip: Trip;
  membership: TripMember;
}

// Idea creation
export interface CreateIdeaRequest {
  trip_id: string;
  title: string;
  description?: string;
  category?: string;
  estimated_cost?: number;
  location?: string;
}

// Vote creation
export interface CreateVoteRequest {
  idea_id: string;
  vote_type: VoteType;
}

// Itinerary item creation
export interface CreateItineraryItemRequest {
  trip_id: string;
  title: string;
  description?: string;
  item_type?: ItineraryItemType;
  start_time?: string;
  end_time?: string;
  location?: string;
  location_url?: string;
  actual_cost?: number;
  notes?: string;
  day_number: number;
}

// Expense creation
export interface CreateExpenseRequest {
  trip_id: string;
  title: string;
  description?: string;
  category?: ExpenseCategory;
  amount: number;
  split_type?: SplitType;
  receipt_url?: string;
  expense_date: string;
  splits: Array<{
    user_id: string;
    amount?: number;
    percentage?: number;
  }>;
}

// Settlement creation
export interface CreateSettlementRequest {
  trip_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  notes?: string;
}

// Profile update
export interface UpdateProfileRequest {
  full_name?: string;
  avatar_url?: string;
  phone?: string;
}

// ========================================
// Real-time Event Types
// ========================================

export interface RealtimeEvent {
  event: 'INSERT' | 'UPDATE' | 'DELETE';
  schema: string;
  table: string;
  old_record?: any;
  new_record?: any;
}

export interface TripEvent extends RealtimeEvent {
  table: 'trips';
  old_record?: Trip;
  new_record?: Trip;
}

export interface IdeaEvent extends RealtimeEvent {
  table: 'ideas';
  old_record?: Idea;
  new_record?: Idea;
}

export interface VoteEvent extends RealtimeEvent {
  table: 'votes';
  old_record?: Vote;
  new_record?: Vote;
}

export interface ItineraryItemEvent extends RealtimeEvent {
  table: 'itinerary_items';
  old_record?: ItineraryItem;
  new_record?: ItineraryItem;
}

export interface ExpenseEvent extends RealtimeEvent {
  table: 'expenses';
  old_record?: Expense;
  new_record?: Expense;
}

export interface ExpenseSplitEvent extends RealtimeEvent {
  table: 'expense_splits';
  old_record?: ExpenseSplit;
  new_record?: ExpenseSplit;
}

export interface SettlementEvent extends RealtimeEvent {
  table: 'settlements';
  old_record?: Settlement;
  new_record?: Settlement;
}

// ========================================
// AI Integration Types
// ========================================

export interface AIQueryRequest {
  trip_id: string;
  query: string;
  context?: {
    remaining_budget?: number;
    current_location?: string;
    preferences?: string[];
  };
}

export interface AIQueryResponse {
  recommendations: AIRecommendation[];
  context_used: {
    budget_remaining: number;
    trip_location: string;
    query_context: string;
  };
}

export interface AIRecommendation {
  title: string;
  description: string;
  category: ExpenseCategory;
  estimated_cost: number | null;
  location: string | null;
  url?: string;
  rating?: number;
  relevance_score: number;
}

// ========================================
// Utility Types
// ========================================

export type DatabaseSchema = {
  Tables: {
    profiles: {
      Row: Profile;
      Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>;
      Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
    };
    trips: {
      Row: Trip;
      Insert: Omit<Trip, 'id' | 'created_at' | 'updated_at'>;
      Update: Partial<Omit<Trip, 'id' | 'created_at'>>;
    };
    trip_members: {
      Row: TripMember;
      Insert: Omit<TripMember, 'id' | 'joined_at'>;
      Update: Partial<Omit<TripMember, 'id'>>;
    };
    ideas: {
      Row: Idea;
      Insert: Omit<Idea, 'id' | 'created_at' | 'updated_at'>;
      Update: Partial<Omit<Idea, 'id' | 'created_at'>>;
    };
    votes: {
      Row: Vote;
      Insert: Omit<Vote, 'id' | 'created_at'>;
      Update: Partial<Omit<Vote, 'id'>>;
    };
    itinerary_items: {
      Row: ItineraryItem;
      Insert: Omit<ItineraryItem, 'id' | 'created_at' | 'updated_at'>;
      Update: Partial<Omit<ItineraryItem, 'id' | 'created_at'>>;
    };
    expenses: {
      Row: Expense;
      Insert: Omit<Expense, 'id' | 'created_at' | 'updated_at'>;
      Update: Partial<Omit<Expense, 'id' | 'created_at'>>;
    };
    expense_splits: {
      Row: ExpenseSplit;
      Insert: Omit<ExpenseSplit, 'id' | 'created_at'>;
      Update: Partial<Omit<ExpenseSplit, 'id'>>;
    };
    settlements: {
      Row: Settlement;
      Insert: Omit<Settlement, 'id' | 'created_at'>;
      Update: Partial<Omit<Settlement, 'id'>>;
    };
  };
};

// ========================================
// Error Types
// ========================================

export interface DatabaseError {
  message: string;
  details?: string;
  hint?: string;
  code?: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface APIError {
  message: string;
  code: string;
  details?: Record<string, any>;
  errors?: ValidationError[];
}

// ========================================
// Pagination Types
// ========================================

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

// ========================================
// Filter and Sort Types
// ========================================

export interface TripFilters {
  status?: TripStatus;
  destination?: string;
  start_date_after?: string;
  start_date_before?: string;
  budget_min?: number;
  budget_max?: number;
}

export interface ExpenseFilters {
  category?: ExpenseCategory;
  date_after?: string;
  date_before?: string;
  amount_min?: number;
  amount_max?: number;
  paid_by?: string;
}

export interface SortParams {
  field: string;
  direction: 'asc' | 'desc';
}