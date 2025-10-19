// Database table interfaces
export interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  phone: string | null;
  date_of_birth: string | null;
  created_at: string;
  updated_at: string;
}

export interface Trip {
  id: string;
  name: string;
  description: string | null;
  destination: string;
  start_date: string;
  end_date: string;
  budget: number;
  currency: string;
  cover_image: string | null;
  is_public: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface TripMember {
  id: string;
  trip_id: string;
  user_id: string;
  role: 'organizer' | 'member' | 'viewer';
  joined_at: string;
  profiles?: Profile;
}

export interface Idea {
  id: string;
  trip_id: string;
  title: string;
  description: string | null;
  category: string | null;
  estimated_cost: number | null;
  location: string | null;
  image_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
  votes?: Vote[];
}

export interface Vote {
  id: string;
  idea_id: string;
  user_id: string;
  vote_type: 'up' | 'down';
  created_at: string;
}

export interface ItineraryItem {
  id: string;
  trip_id: string;
  title: string;
  description: string | null;
  location: string | null;
  start_time: string;
  end_time: string;
  category: string;
  cost: number | null;
  image_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
}

export interface Expense {
  id: string;
  trip_id: string;
  title: string;
  description: string | null;
  amount: number;
  currency: string;
  category: string;
  date: string;
  paid_by: string;
  receipt_url: string | null;
  split_type: 'equal' | 'unequal' | 'percentage';
  created_at: string;
  updated_at: string;
  profiles?: Profile;
  expense_splits?: ExpenseSplit[];
}

export interface ExpenseSplit {
  id: string;
  expense_id: string;
  user_id: string;
  amount: number | null;
  percentage: number | null;
  profiles?: Profile;
}

export interface Settlement {
  id: string;
  trip_id: string;
  payer_id: string;
  payee_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'cancelled';
  method: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// Request/Response DTO interfaces
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// User interfaces
export interface User {
  id: string;
  email: string;
  user_metadata?: {
    username?: string;
    full_name?: string;
    avatar_url?: string;
  };
  app_metadata?: any;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}

// WebSocket interfaces
export interface WebSocketMessage {
  type: string;
  payload: any;
  tripId?: string;
  userId?: string;
  timestamp: string;
}

export interface TripUpdatePayload {
  type: 'trip_created' | 'trip_updated' | 'trip_deleted' | 'member_added' | 'member_removed' | 'member_role_changed';
  data: any;
}

export interface IdeaUpdatePayload {
  type: 'idea_created' | 'idea_updated' | 'idea_deleted' | 'vote_cast' | 'vote_changed';
  data: any;
}

export interface ExpenseUpdatePayload {
  type: 'expense_created' | 'expense_updated' | 'expense_deleted' | 'settlement_created' | 'settlement_updated';
  data: any;
}

export interface ItineraryUpdatePayload {
  type: 'itinerary_item_created' | 'itinerary_item_updated' | 'itinerary_item_deleted';
  data: any;
}

// Business logic interfaces
export interface BudgetSummary {
  totalBudget: number;
  totalExpenses: number;
  remainingBudget: number;
  expensesByCategory: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  recentExpenses: Expense[];
}

export interface DebtCalculation {
  userId: string;
  owes: {
    toUserId: string;
    amount: number;
  }[];
  isOwed: {
    fromUserId: string;
    amount: number;
  }[];
  netBalance: number;
}

export interface TripStatistics {
  totalMembers: number;
  totalExpenses: number;
  totalIdeas: number;
  itineraryItemsCount: number;
  averageExpensePerPerson: number;
  daysUntilTrip: number;
  budgetUsagePercentage: number;
}

// AI Trip Advisor interfaces
export interface AIQueryRequest {
  trip_id: string;
  query: string;
  context?: {
    remaining_budget?: number;
    current_location?: string;
    preferences?: string[];
    include_history?: boolean;
    include_expenses?: boolean;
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

export interface AIRecommendationRequest {
  trip_id: string;
  category: 'accommodation' | 'transportation' | 'food' | 'activities' | 'shopping' | 'other';
  preferences?: string[];
  budget_limit?: number;
}

export interface AIRecommendationResponse {
  trip_id: string;
  category: string;
  recommendations: AIRecommendation[];
  context_used: {
    budget_remaining: number;
    trip_location: string;
    member_preferences: string[];
    trip_duration: number;
  };
  generated_at: string;
}

export interface AIRecommendation {
  title: string;
  description: string;
  category: 'accommodation' | 'transportation' | 'food' | 'activities' | 'shopping' | 'other';
  estimated_cost: number | null;
  location: string | null;
  url?: string;
  rating?: number;
  relevance_score: number;
  budget_friendly?: boolean;
  group_suitable?: boolean;
  best_time_to_visit?: string;
  tips?: string;
}

export interface AIConversationRequest {
  trip_id: string;
  user_query: string;
  ai_response: string;
  context_used?: string | null;
}

export interface AIConversationResponse {
  id: string;
  trip_id: string;
  user_id: string;
  user_query: string;
  ai_response: string;
  context_used: string | null;
  created_at: string;
}

export interface AISuggestion {
  id: string;
  trip_id: string;
  title: string;
  description: string;
  category: string;
  estimated_cost: number | null;
  location: string | null;
  url: string | null;
  rating: number | null;
  relevance_score: number;
  average_rating: number | null;
  feedback_count: number;
  created_at: string;
  updated_at: string;
}

export interface AISuggestionFeedback {
  id: string;
  suggestion_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  helpful: boolean;
  created_at: string;
}

// Extended trip interfaces with AI data
export interface TripWithDetails extends Trip {
  trip_members: (TripMember & { profiles: Profile })[];
  ideas: (Idea & { profiles: Profile; votes: Vote[] })[];
  itinerary_items: (ItineraryItem & { profiles: Profile })[];
  expenses: (Expense & {
    profiles: Profile;
    expense_splits: (ExpenseSplit & { profiles: Profile })[];
  })[];
  ai_conversations?: AIConversationResponse[];
  ai_suggestions?: AISuggestion[];
}

// Trip phase enum for AI context
export type TripPhase = 'planning' | 'active' | 'completed';

// AI context interfaces
export interface AIContext {
  tripDetails: TripWithDetails;
  budgetSummary: {
    total_budget: number;
    total_spent: number;
    amount_remaining: number;
    member_count: number;
    average_spent_per_person: number;
  };
  userPreferences: string[];
  existingIdeas: Idea[];
  expenses: Expense[];
  itineraryItems: ItineraryItem[];
  memberProfiles: Profile[];
  spendingPatterns: {
    by_category: Record<string, number>;
    by_member: Record<string, number>;
    daily_average: number;
  };
  popularCategories: string[];
  tripPhase: TripPhase;
  externalData?: {
    weather?: any;
    places?: any;
    exchangeRates?: any;
  };
}

// AI health check interface
export interface AIHealthStatus {
  status: string;
  services: {
    gemini: boolean;
    external_apis: boolean;
    cache: boolean;
  };
  timestamp: string;
}