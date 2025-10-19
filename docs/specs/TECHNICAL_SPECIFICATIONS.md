# TravelBuddies Technical Specifications

**Version:** 1.0
**Date:** October 17, 2025
**Author:** Product Manager

---

## 1. Architecture Overview

TravelBuddies follows a modern, scalable architecture optimized for real-time collaboration and mobile-first experiences.

### 1.1 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | Next.js 14, React 18, TypeScript | Modern React framework with SSR/SSG capabilities |
| **UI Framework** | Tailwind CSS, Shadcn/UI | Responsive design, component library |
| **Animations** | GSAP, Framer Motion | Smooth animations and microinteractions |
| **3D/Visual** | Unicorn Studio | Immersive landing experiences |
| **Backend** | Node.js, NestJS, TypeScript | Scalable API with dependency injection |
| **Database** | Supabase (PostgreSQL) | Managed database with real-time capabilities |
| **Authentication** | Supabase Auth | Secure authentication with OAuth providers |
| **Real-time** | Supabase Realtime, WebSockets | Live collaboration features |
| **File Storage** | Supabase Storage | Receipt images, user avatars, trip photos |
| **AI Integration** | OpenAI GPT-4 / Google Gemini | AI Trip Advisor functionality |
| **Maps** | Google Maps API | Location services and directions |
| **Notifications** | FCM/APNS, Web Push API | Cross-platform push notifications |
| **Deployment** | Vercel (Frontend), GCP Cloud Run (Backend) | Scalable deployment infrastructure |
| **Monitoring** | Sentry (Error tracking), GCP Monitoring | Application health and performance |

### 1.2 System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Mobile Web    │    │   Desktop Web   │    │   Admin Panel   │
│   (PWA Ready)   │    │   (Responsive)  │    │   (Future)      │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────▼─────────────┐
                    │      Next.js Frontend      │
                    │   (SSR + Client-side)     │
                    └─────────────┬─────────────┘
                                 │
                    ┌─────────────▼─────────────┐
                    │      API Gateway          │
                    │   (Authentication,       │
                    │    Rate Limiting)        │
                    └─────────────┬─────────────┘
                                 │
                    ┌─────────────▼─────────────┐
                    │     NestJS Backend        │
                    │   (Business Logic,       │
                    │    External APIs)        │
                    └─────────────┬─────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
┌─────────▼──────────┐ ┌─────────▼──────────┐ ┌─────────▼──────────┐
│   Supabase DB      │ │   Supabase Auth    │ │  Supabase Storage  │
│  (PostgreSQL)      │ │   (JWT + OAuth)    │ │   (Files, Images)  │
└────────────────────┘ └────────────────────┘ └────────────────────┘
```

---

## 2. Database Schema

### 2.1 Core Tables

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  email_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trips table
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  budget_type VARCHAR(20) NOT NULL CHECK (budget_type IN ('total', 'per_person')),
  budget_amount DECIMAL(12,2) NOT NULL CHECK (budget_amount > 0),
  currency VARCHAR(3) DEFAULT 'IDR',
  join_code VARCHAR(10) UNIQUE NOT NULL,
  created_by UUID REFERENCES users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trip members table
CREATE TABLE trip_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('organizer', 'member')),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('pending', 'active', 'declined')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(trip_id, user_id)
);

-- Ideas table
CREATE TABLE ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES users(id) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  estimated_cost DECIMAL(10,2),
  link TEXT,
  image_url TEXT,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'converted', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Idea votes table
CREATE TABLE idea_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  vote_type VARCHAR(10) NOT NULL CHECK (vote_type IN ('up', 'down')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(idea_id, user_id)
);

-- Itinerary items table
CREATE TABLE itinerary_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES users(id) NOT NULL,
  date DATE NOT NULL,
  time TIME,
  title VARCHAR(255) NOT NULL,
  location_name VARCHAR(255),
  location_address TEXT,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  notes TEXT,
  estimated_cost DECIMAL(10,2),
  actual_cost DECIMAL(10,2),
  category VARCHAR(50),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expenses table
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES users(id) NOT NULL,
  paid_by UUID REFERENCES users(id) NOT NULL,
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  category VARCHAR(50),
  receipt_image_url TEXT,
  split_type VARCHAR(20) DEFAULT 'equal' CHECK (split_type IN ('equal', 'uneven', 'custom')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expense splits table
CREATE TABLE expense_splits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expense_id UUID REFERENCES expenses(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
  percentage DECIMAL(5,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(expense_id, user_id)
);

-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  data JSONB,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI conversations table
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  messages JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.2 Database Indexes

```sql
-- Performance indexes
CREATE INDEX idx_trips_created_by ON trips(created_by);
CREATE INDEX idx_trip_members_trip_id ON trip_members(trip_id);
CREATE INDEX idx_trip_members_user_id ON trip_members(user_id);
CREATE INDEX idx_ideas_trip_id ON ideas(trip_id);
CREATE INDEX idx_ideas_created_by ON ideas(created_by);
CREATE INDEX idx_idea_votes_idea_id ON idea_votes(idea_id);
CREATE INDEX idx_itinerary_items_trip_date ON itinerary_items(trip_id, date);
CREATE INDEX idx_expenses_trip_id ON expenses(trip_id);
CREATE INDEX idx_expenses_paid_by ON expenses(paid_by);
CREATE INDEX idx_expense_splits_expense_id ON expense_splits(expense_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_trip_id ON notifications(trip_id);
CREATE INDEX idx_ai_conversations_trip_id ON ai_conversations(trip_id);

-- Full-text search indexes
CREATE INDEX idx_ideas_search ON ideas USING gin(to_tsvector('english', title || ' ' || description));
CREATE INDEX idx_expenses_search ON expenses USING gin(to_tsvector('english', description));
```

### 2.3 Database Functions

```sql
-- Calculate trip budget remaining
CREATE OR REPLACE FUNCTION calculate_trip_budget_remaining(trip_uuid UUID)
RETURNS DECIMAL(12,2) AS $$
DECLARE
  trip_budget DECIMAL(12,2);
  total_spent DECIMAL(12,2);
BEGIN
  SELECT budget_amount INTO trip_budget
  FROM trips
  WHERE id = trip_uuid;

  SELECT COALESCE(SUM(amount), 0) INTO total_spent
  FROM expenses
  WHERE trip_id = trip_uuid;

  RETURN trip_budget - total_spent;
END;
$$ LANGUAGE plpgsql;

-- Calculate user balance in trip
CREATE OR REPLACE FUNCTION calculate_user_trip_balance(user_uuid UUID, trip_uuid UUID)
RETURNS DECIMAL(12,2) AS $$
DECLARE
  total_paid DECIMAL(12,2) := 0;
  total_owed DECIMAL(12,2) := 0;
  net_balance DECIMAL(12,2);
BEGIN
  -- Calculate what user paid
  SELECT COALESCE(SUM(amount), 0) INTO total_paid
  FROM expenses
  WHERE paid_by = user_uuid AND trip_id = trip_uuid;

  -- Calculate what user owes
  SELECT COALESCE(SUM(es.amount), 0) INTO total_owed
  FROM expense_splits es
  JOIN expenses e ON es.expense_id = e.id
  WHERE es.user_id = user_uuid AND e.trip_id = trip_uuid;

  net_balance := total_paid - total_owed;
  RETURN net_balance;
END;
$$ LANGUAGE plpgsql;
```

---

## 3. API Specifications

### 3.1 Authentication Endpoints

```typescript
// POST /api/auth/register
interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

interface RegisterResponse {
  user: {
    id: string;
    email: string;
    name: string;
    email_verified: boolean;
  };
  session: {
    access_token: string;
    refresh_token: string;
    expires_at: number;
  };
}

// POST /api/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

// POST /api/auth/google
interface GoogleAuthRequest {
  code: string; // OAuth authorization code
}

// POST /api/auth/forgot-password
interface ForgotPasswordRequest {
  email: string;
}

// POST /api/auth/reset-password
interface ResetPasswordRequest {
  token: string;
  password: string;
}
```

### 3.2 Trip Management Endpoints

```typescript
// POST /api/trips
interface CreateTripRequest {
  name: string;
  destination: string;
  start_date: string; // ISO date string
  end_date: string; // ISO date string
  budget_type: "total" | "per_person";
  budget_amount: number;
  member_emails: string[];
}

interface CreateTripResponse {
  trip: {
    id: string;
    name: string;
    destination: string;
    budget_amount: number;
    join_code: string;
  };
  invitations_sent: number;
}

// GET /api/trips
interface GetTripsResponse {
  trips: {
    id: string;
    name: string;
    destination: string;
    start_date: string;
    end_date: string;
    budget_amount: number;
    spent: number;
    remaining: number;
    member_count: number;
    role: "organizer" | "member";
  }[];
}

// GET /api/trips/{id}
interface GetTripResponse {
  trip: {
    id: string;
    name: string;
    destination: string;
    start_date: string;
    end_date: string;
    budget_type: "total" | "per_person";
    budget_amount: number;
    spent: number;
    remaining: number;
    currency: string;
    join_code: string;
  };
  members: {
    id: string;
    user_id: string;
    name: string;
    email: string;
    avatar_url: string;
    role: "organizer" | "member";
    joined_at: string;
  }[];
}

// POST /api/trips/{id}/join
interface JoinTripRequest {
  join_code: string;
}

// DELETE /api/trips/{id}/members/{member_id}
// Only organizers can remove members
```

### 3.3 Idea Board Endpoints

```typescript
// GET /api/trips/{id}/ideas
interface GetIdeasResponse {
  ideas: {
    id: string;
    title: string;
    description: string;
    category: string;
    estimated_cost: number;
    link: string;
    image_url: string;
    status: "active" | "converted" | "rejected";
    created_by: {
      id: string;
      name: string;
      avatar_url: string;
    };
    votes: {
      upvotes: number;
      downvotes: number;
      user_vote: "up" | "down" | null;
    };
    created_at: string;
  }[];
}

// POST /api/trips/{id}/ideas
interface CreateIdeaRequest {
  title: string;
  description?: string;
  category: string;
  estimated_cost?: number;
  link?: string;
  image_url?: string;
}

// PUT /api/trips/{id}/ideas/{idea_id}/vote
interface VoteOnIdeaRequest {
  vote_type: "up" | "down";
}

// POST /api/trips/{id}/ideas/{idea_id}/convert
interface ConvertIdeaRequest {
  date: string;
  time?: string;
}
```

### 3.4 Itinerary Endpoints

```typescript
// GET /api/trips/{id}/itinerary
interface GetItineraryRequest {
  start_date?: string;
  end_date?: string;
}

interface GetItineraryResponse {
  days: {
    date: string;
    items: {
      id: string;
      time: string;
      title: string;
      location: {
        name: string;
        address: string;
        lat: number;
        lng: number;
      };
      notes: string;
      estimated_cost: number;
      actual_cost: number;
      category: string;
      created_by: {
        id: string;
        name: string;
      };
    }[];
  }[];
}

// POST /api/trips/{id}/itinerary
interface CreateItineraryItemRequest {
  date: string;
  time?: string;
  title: string;
  location?: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  };
  notes?: string;
  estimated_cost?: number;
  category?: string;
}

// PUT /api/trips/{id}/itinerary/{item_id}
interface UpdateItineraryItemRequest {
  date?: string;
  time?: string;
  title?: string;
  location?: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  };
  notes?: string;
  actual_cost?: number;
  category?: string;
}

// PUT /api/trips/{id}/itinerary/reorder
interface ReorderItineraryRequest {
  items: {
    id: string;
    date: string;
    sort_order: number;
  }[];
}
```

### 3.5 Expense Management Endpoints

```typescript
// GET /api/trips/{id}/expenses
interface GetExpensesResponse {
  expenses: {
    id: string;
    description: string;
    amount: number;
    category: string;
    receipt_image_url: string;
    split_type: "equal" | "uneven" | "custom";
    paid_by: {
      id: string;
      name: string;
      avatar_url: string;
    };
    splits: {
      user_id: string;
      amount: number;
      percentage: number;
    }[];
    created_at: string;
  }[];
  summary: {
    total_spent: number;
    budget_remaining: number;
    user_balance: number;
    categories: {
      [key: string]: number;
    };
  };
}

// POST /api/trips/{id}/expenses
interface CreateExpenseRequest {
  description: string;
  amount: number;
  category?: string;
  paid_by: string;
  split_type: "equal" | "uneven" | "custom";
  split_between?: string[]; // user_ids
  custom_splits?: {
    user_id: string;
    amount: number;
  }[];
  receipt_image_url?: string;
}

// GET /api/trips/{id}/balances
interface GetBalancesResponse {
  members: {
    user_id: string;
    name: string;
    avatar_url: string;
    total_paid: number;
    total_owed: number;
    net_balance: number;
  }[];
  settlements: {
    from: string;
    to: string;
    amount: number;
  }[];
}

// POST /api/trips/{id}/settlements
interface CreateSettlementRequest {
  from_user_id: string;
  to_user_id: string;
  amount: number;
  payment_method: string;
  notes?: string;
}
```

### 3.6 AI Advisor Endpoints

```typescript
// POST /api/trips/{id}/ai/advisor
interface AIAdvisorRequest {
  message: string;
  context?: {
    location?: string;
    budget_range?: {
      min: number;
      max: number;
    };
    category?: string;
    preferences?: string[];
  };
}

interface AIAdvisorResponse {
  message: string;
  suggestions: {
    name: string;
    description: string;
    estimated_cost: number;
    location?: {
      name: string;
      address: string;
      lat: number;
      lng: number;
    };
    external_links?: string[];
    category: string;
  }[];
  follow_up_questions?: string[];
  context_used: {
    remaining_budget: number;
    trip_destination: string;
    trip_dates: string;
    group_size: number;
  };
}

// GET /api/trips/{id}/ai/conversations
interface GetConversationsResponse {
  conversations: {
    id: string;
    messages: {
      role: "user" | "assistant";
      content: string;
      timestamp: string;
      suggestions?: any[];
    }[];
    created_at: string;
  }[];
}
```

---

## 4. Real-time Implementation

### 4.1 Supabase Realtime Subscriptions

```typescript
// Trip updates subscription
const tripSubscription = supabase
  .channel(`trip:${tripId}`)
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'trips',
      filter: `id=eq.${tripId}`
    },
    (payload) => {
      handleTripUpdate(payload.new);
    }
  )
  .subscribe();

// Expense updates subscription
const expenseSubscription = supabase
  .channel(`expenses:${tripId}`)
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'expenses',
      filter: `trip_id=eq.${tripId}`
    },
    (payload) => {
      handleExpenseUpdate(payload);
    }
  )
  .subscribe();

// Ideas updates subscription
const ideasSubscription = supabase
  .channel(`ideas:${tripId}`)
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'ideas',
      filter: `trip_id=eq.${tripId}`
    },
    (payload) => {
      handleIdeaUpdate(payload);
    }
  )
  .subscribe();
```

### 4.2 WebSocket Events

```typescript
// Custom WebSocket events for complex real-time features
interface WebSocketEvents {
  'trip:budget_warning': {
    trip_id: string;
    percentage: number;
    remaining: number;
  };
  'trip:member_joined': {
    trip_id: string;
    member: {
      id: string;
      name: string;
      avatar_url: string;
    };
  };
  'itinerary:item_updated': {
    trip_id: string;
    item_id: string;
    changes: Record<string, any>;
  };
  'expense:added': {
    trip_id: string;
    expense: {
      id: string;
      description: string;
      amount: number;
      paid_by: string;
    };
    new_budget_remaining: number;
  };
}
```

---

## 5. Frontend Component Architecture

### 5.1 Component Structure

```
src/
├── components/
│   ├── ui/                 # Shadcn/UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── forms/              # Form components
│   │   ├── trip-creation.tsx
│   │   ├── expense-form.tsx
│   │   └── ...
│   ├── trip/               # Trip-specific components
│   │   ├── trip-dashboard.tsx
│   │   ├── budget-tracker.tsx
│   │   ├── idea-board.tsx
│   │   ├── itinerary.tsx
│   │   └── expense-list.tsx
│   ├── ai/                 # AI components
│   │   ├── chat-interface.tsx
│   │   ├── suggestion-card.tsx
│   │   └── ...
│   └── layout/             # Layout components
│       ├── header.tsx
│       ├── sidebar.tsx
│       └── navigation.tsx
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts
│   ├── useTrip.ts
│   ├── useRealtime.ts
│   └── ...
├── lib/                    # Utility libraries
│   ├── supabase.ts
│   ├── validations.ts
│   └── ...
├── store/                  # State management
│   ├── auth-store.ts
│   ├── trip-store.ts
│   └── ...
└── animations/             # GSAP animations
    ├── page-transitions.ts
    ├── micro-interactions.ts
    └── ...
```

### 5.2 State Management

```typescript
// Zustand store for global state
interface TripStore {
  // State
  currentTrip: Trip | null;
  members: Member[];
  ideas: Idea[];
  itinerary: ItineraryItem[];
  expenses: Expense[];

  // Actions
  setCurrentTrip: (trip: Trip) => void;
  updateBudget: (amount: number) => void;
  addIdea: (idea: Idea) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  addExpense: (expense: Expense) => void;

  // Real-time actions
  subscribeToTripUpdates: (tripId: string) => () => void;
}

// Custom hooks for component state
export const useTrip = (tripId: string) => {
  const store = useTripStore();

  useEffect(() => {
    const unsubscribe = store.subscribeToTripUpdates(tripId);
    return unsubscribe;
  }, [tripId]);

  return {
    trip: store.currentTrip,
    members: store.members,
    ideas: store.ideas,
    itinerary: store.itinerary,
    expenses: store.expenses,
    addIdea: store.addIdea,
    addExpense: store.addExpense,
  };
};
```

### 5.3 Animation Examples

```typescript
// GSAP animations for trip creation
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateTripCreation = () => {
  const tl = gsap.timeline();

  tl.from('.trip-form-step', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: 'power2.out'
  })
  .from('.progress-indicator', {
    scaleX: 0,
    duration: 0.8,
    ease: 'power2.inOut'
  }, '-=0.4');
};

export const animateBudgetTracker = (remaining: number, total: number) => {
  const percentage = (remaining / total) * 100;
  const color = percentage > 30 ? '#10b981' : percentage > 10 ? '#f59e0b' : '#ef4444';

  gsap.to('.budget-progress', {
    width: `${percentage}%`,
    backgroundColor: color,
    duration: 1.2,
    ease: 'power2.inOut'
  });
};
```

---

## 6. Security Implementation

### 6.1 Authentication & Authorization

```typescript
// Middleware for protected routes
export const withAuth = async (context: NextPageContext) => {
  const supabase = createSupabaseClient(context);

  const {
    data: { session },
    error
  } = await supabase.auth.getSession();

  if (!session || error) {
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false
      }
    };
  }

  // Add user to context
  return {
    props: {
      user: session.user
    }
  };
};

// Row Level Security (RLS) policies
-- Users can only see trips they are members of
CREATE POLICY "Users can view their trips" ON trips
  FOR SELECT USING (
    id IN (
      SELECT trip_id FROM trip_members
      WHERE user_id = auth.uid()
    )
  );

-- Users can only edit trips they organize
CREATE POLICY "Organizers can update trips" ON trips
  FOR UPDATE USING (
    created_by = auth.uid()
  );

-- Users can only see expenses from their trips
CREATE POLICY "Users can view trip expenses" ON expenses
  FOR SELECT USING (
    trip_id IN (
      SELECT trip_id FROM trip_members
      WHERE user_id = auth.uid()
    )
  );
```

### 6.2 Input Validation & Sanitization

```typescript
// Zod schemas for validation
import { z } from 'zod';

export const createTripSchema = z.object({
  name: z.string().min(1).max(255),
  destination: z.string().min(1).max(255),
  start_date: z.string().datetime(),
  end_date: z.string().datetime(),
  budget_type: z.enum(['total', 'per_person']),
  budget_amount: z.number().positive(),
  member_emails: z.array(z.string().email()).max(10)
});

export const createExpenseSchema = z.object({
  description: z.string().min(1).max(255),
  amount: z.number().positive().max(999999.99),
  category: z.string().optional(),
  paid_by: z.string().uuid(),
  split_type: z.enum(['equal', 'uneven', 'custom']),
  split_between: z.array(z.string().uuid()).optional(),
  custom_splits: z.array(z.object({
    user_id: z.string().uuid(),
    amount: z.number().nonnegative()
  })).optional()
});

// API route validation
export const validateRequest = (schema: z.ZodSchema) => {
  return async (req: NextRequest) => {
    try {
      const body = await req.json();
      const validatedData = schema.parse(body);
      return { success: true, data: validatedData };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          success: false,
          error: 'Validation failed',
          details: error.errors
        };
      }
      return { success: false, error: 'Invalid request' };
    }
  };
};
```

### 6.3 Rate Limiting

```typescript
// Rate limiting implementation
import rateLimit from 'express-rate-limit';

export const createRateLimit = (windowMs: number, max: number) => {
  return rateLimit({
    windowMs,
    max,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// Apply to sensitive endpoints
export const authRateLimit = createRateLimit(15 * 60 * 1000, 5); // 5 requests per 15 minutes
export const apiRateLimit = createRateLimit(15 * 60 * 1000, 100); // 100 requests per 15 minutes
export const aiRateLimit = createRateLimit(60 * 60 * 1000, 20); // 20 requests per hour
```

---

## 7. Performance Optimization

### 7.1 Database Optimization

```sql
-- Materialized view for trip statistics
CREATE MATERIALIZED VIEW trip_statistics AS
SELECT
  t.id,
  t.name,
  t.budget_amount,
  COALESCE(SUM(e.amount), 0) as total_spent,
  t.budget_amount - COALESCE(SUM(e.amount), 0) as remaining,
  COUNT(DISTINCT tm.user_id) as member_count
FROM trips t
LEFT JOIN trip_members tm ON t.id = tm.id AND tm.status = 'active'
LEFT JOIN expenses e ON t.id = e.trip_id
GROUP BY t.id, t.name, t.budget_amount;

-- Refresh strategy
CREATE OR REPLACE FUNCTION refresh_trip_statistics()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY trip_statistics;
END;
$$ LANGUAGE plpgsql;

-- Index for expensive queries
CREATE INDEX idx_expenses_trip_date_amount
ON expenses(trip_id, created_at DESC, amount DESC);
```

### 7.2 Caching Strategy

```typescript
// Redis caching for expensive computations
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

export const cacheTripData = async (tripId: string, data: any, ttl: number = 300) => {
  const key = `trip:${tripId}:data`;
  await redis.setex(key, ttl, JSON.stringify(data));
};

export const getCachedTripData = async (tripId: string) => {
  const key = `trip:${tripId}:data`;
  const cached = await redis.get(key);
  return cached ? JSON.parse(cached) : null;
};

// API response caching
export const withCache = (ttl: number = 60) => {
  return async (req: NextRequest) => {
    const cacheKey = `api:${req.url}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return new Response(cached, {
        headers: { 'X-Cache': 'HIT' }
      });
    }

    const response = await fetch(req);
    const data = await response.text();

    await redis.setex(cacheKey, ttl, data);

    return new Response(data, {
      headers: { 'X-Cache': 'MISS' }
    });
  };
};
```

### 7.3 Image Optimization

```typescript
// Image upload and optimization
export const uploadAndOptimizeImage = async (file: File, bucket: string) => {
  // Compress image before upload
  const compressedImage = await compressImage(file, {
    maxWidth: 1920,
    maxHeight: 1080,
    quality: 0.8,
    format: 'webp'
  });

  // Generate multiple sizes
  const sizes = [
    { name: 'thumbnail', width: 200, height: 200 },
    { name: 'medium', width: 800, height: 600 },
    { name: 'large', width: 1920, height: 1080 }
  ];

  const uploadPromises = sizes.map(async (size) => {
    const resizedImage = await resizeImage(compressedImage, size.width, size.height);
    const fileName = `${Date.now()}_${size.name}.webp`;

    return supabase.storage
      .from(bucket)
      .upload(fileName, resizedImage, {
        contentType: 'image/webp',
        cacheControl: '31536000' // 1 year
      });
  });

  const results = await Promise.all(uploadPromises);

  return {
    thumbnail: results[0].data?.path,
    medium: results[1].data?.path,
    large: results[2].data?.path
  };
};
```

---

## 8. AI Integration

### 8.1 AI Service Architecture

```typescript
// AI service abstraction
interface AIService {
  generateRecommendations(context: TripContext, query: string): Promise<AIResponse>;
  generateItinerary(context: TripContext, preferences: UserPreferences): Promise<ItinerarySuggestion>;
  analyzeBudget(trip: Trip, expenses: Expense[]): Promise<BudgetAnalysis>;
}

class OpenAIService implements AIService {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async generateRecommendations(context: TripContext, query: string): Promise<AIResponse> {
    const systemPrompt = this.buildSystemPrompt(context);

    const completion = await this.client.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: query }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return this.parseResponse(completion.choices[0].message.content);
  }

  private buildSystemPrompt(context: TripContext): string {
    return `
      You are a helpful travel planning assistant for TravelBuddies.

      Trip Context:
      - Destination: ${context.destination}
      - Dates: ${context.startDate} to ${context.endDate}
      - Group Size: ${context.memberCount} people
      - Budget Remaining: ${context.remainingBudget} ${context.currency}
      - Preferences: ${context.preferences.join(', ')}

      Always provide budget-conscious recommendations that fit within the remaining budget.
      Include estimated costs and suggest alternatives when something is too expensive.
      Format your response with clear suggestions and actionable advice.
    `;
  }
}
```

### 8.2 RAG Implementation

```typescript
// Retrieval-Augmented Generation
class RAGService {
  private vectorStore: VectorStore;
  private aiService: AIService;

  async generateContextualResponse(tripId: string, query: string): Promise<AIResponse> {
    // 1. Retrieve relevant trip data
    const tripData = await this.getTripData(tripId);

    // 2. Find similar past conversations or ideas
    const similarContexts = await this.vectorStore.similaritySearch(
      query,
      5,
      { tripId }
    );

    // 3. Build enhanced prompt with retrieved context
    const enhancedPrompt = this.buildEnhancedPrompt(query, tripData, similarContexts);

    // 4. Generate AI response
    const response = await this.aiService.generateRecommendations(
      tripData.context,
      enhancedPrompt
    );

    // 5. Store conversation for future retrieval
    await this.vectorStore.addDocument({
      content: query,
      response: response.message,
      metadata: { tripId, timestamp: new Date() }
    });

    return response;
  }

  private async getTripData(tripId: string): Promise<TripData> {
    const [trip, ideas, expenses, itinerary] = await Promise.all([
      getTrip(tripId),
      getTripIdeas(tripId),
      getTripExpenses(tripId),
      getTripItinerary(tripId)
    ]);

    return {
      trip,
      ideas,
      expenses,
      itinerary,
      context: {
        destination: trip.destination,
        remainingBudget: trip.budget_amount - expenses.total,
        memberCount: trip.members.length,
        preferences: this.extractPreferences(ideas)
      }
    };
  }
}
```

---

## 9. Testing Strategy

### 9.1 Unit Testing

```typescript
// Jest + React Testing Library
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BudgetTracker } from '../BudgetTracker';

describe('BudgetTracker', () => {
  const mockTrip = {
    id: '1',
    name: 'Test Trip',
    budget_amount: 1000,
    expenses: [
      { amount: 200, description: 'Hotel' },
      { amount: 100, description: 'Food' }
    ]
  };

  it('displays correct budget information', () => {
    render(<BudgetTracker trip={mockTrip} />);

    expect(screen.getByText('Total Budget')).toBeInTheDocument();
    expect(screen.getByText('₡1,000')).toBeInTheDocument();
    expect(screen.getByText('₡300')).toBeInTheDocument();
    expect(screen.getByText('₡700')).toBeInTheDocument();
  });

  it('shows warning when budget is over 80%', async () => {
    const highExpenseTrip = {
      ...mockTrip,
      expenses: [{ amount: 850, description: 'Expensive activity' }]
    };

    render(<BudgetTracker trip={highExpenseTrip} />);

    await waitFor(() => {
      expect(screen.getByText(/budget warning/i)).toBeInTheDocument();
      expect(screen.getByText(/85%/i)).toBeInTheDocument();
    });
  });
});
```

### 9.2 Integration Testing

```typescript
// Supabase integration tests
import { supabase } from '../lib/supabase';

describe('Trip Integration', () => {
  let testTripId: string;

  beforeAll(async () => {
    // Setup test data
    const { data } = await supabase
      .from('trips')
      .insert({
        name: 'Test Trip',
        destination: 'Test City',
        budget_amount: 1000,
        created_by: 'test-user-id'
      })
      .select()
      .single();

    testTripId = data.id;
  });

  afterAll(async () => {
    // Cleanup test data
    await supabase
      .from('trips')
      .delete()
      .eq('id', testTripId);
  });

  it('should calculate budget correctly when expenses are added', async () => {
    // Add expense
    const { data: expense } = await supabase
      .from('expenses')
      .insert({
        trip_id: testTripId,
        description: 'Test Expense',
        amount: 200,
        paid_by: 'test-user-id'
      })
      .select()
      .single();

    // Check budget calculation
    const { data: trip } = await supabase
      .from('trips')
      .select('*')
      .eq('id', testTripId)
      .single();

    // The remaining budget should be 800
    const remaining = calculateTripBudgetRemaining(testTripId);
    expect(remaining).toBe(800);
  });
});
```

### 9.3 E2E Testing

```typescript
// Playwright E2E tests
import { test, expect } from '@playwright/test';

test.describe('Trip Planning Flow', () => {
  test('user can create trip and add expenses', async ({ page }) => {
    // Login
    await page.goto('/auth/login');
    await page.fill('[data-testid=email]', 'test@example.com');
    await page.fill('[data-testid=password]', 'password123');
    await page.click('[data-testid=login-button]');

    // Create trip
    await page.click('[data-testid=create-trip-button]');
    await page.fill('[data-testid=trip-name]', 'Jakarta Adventure');
    await page.fill('[data-testid=destination]', 'Jakarta, Indonesia');
    await page.fill('[data-testid=budget]', '2000000');
    await page.click('[data-testid=create-trip-submit]');

    // Verify trip created
    await expect(page.locator('[data-testid=trip-dashboard]')).toBeVisible();
    await expect(page.locator('[data-testid=budget-remaining]')).toContainText('₡2,000,000');

    // Add expense
    await page.click('[data-testid=add-expense-button]');
    await page.fill('[data-testid=expense-description]', 'Hotel booking');
    await page.fill('[data-testid=expense-amount]', '800000');
    await page.click('[data-testid=submit-expense]');

    // Verify expense added and budget updated
    await expect(page.locator('[data-testid=budget-remaining]')).toContainText('₡1,200,000');
    await expect(page.locator('[data-testid=expense-list]')).toContainText('Hotel booking');
  });
});
```

---

## 10. Deployment & DevOps

### 10.1 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Type checking
        run: npm run type-check

      - name: Linting
        run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

### 10.2 Environment Configuration

```typescript
// Environment variables management
export const env = {
  // Supabase
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_KEY: process.env.SUPABASE_SERVICE_KEY,

  // AI Services
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  GOOGLE_AI_API_KEY: process.env.GOOGLE_AI_API_KEY,

  // External APIs
  GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,

  // Redis
  REDIS_URL: process.env.REDIS_URL,

  // Notification services
  FCM_SERVER_KEY: process.env.FCM_SERVER_KEY,

  // Feature flags
  ENABLE_AI_FEATURES: process.env.ENABLE_AI_FEATURES === 'true',
  ENABLE_ADVANCED_FEATURES: process.env.ENABLE_ADVANCED_FEATURES === 'true',
};

// Validation at startup
const requiredEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_KEY'
];

requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
});
```

### 10.3 Monitoring & Analytics

```typescript
// Sentry error tracking
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    // Filter out sensitive information
    if (event.exception) {
      const error = event.exception.values?.[0];
      if (error?.value?.includes('password')) {
        return null; // Don't send password-related errors
      }
    }
    return event;
  }
});

// Custom analytics
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined') {
    // Send to analytics service (e.g., Mixpanel, Amplitude)
    window.analytics?.track(eventName, properties);

    // Custom analytics for internal metrics
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: eventName,
        properties,
        timestamp: new Date().toISOString(),
        url: window.location.href
      })
    });
  }
};

// Usage examples
trackEvent('trip_created', { budget_amount: 1000, destination: 'Jakarta' });
trackEvent('expense_added', { amount: 500, category: 'accommodation' });
trackEvent('ai_suggestion_used', { suggestion_type: 'restaurant' });
```

---

## 11. Mobile Optimization

### 11.1 PWA Configuration

```json
// public/manifest.json
{
  "name": "TravelBuddies",
  "short_name": "TravelBuddies",
  "description": "Collaborative travel planning app",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### 11.2 Service Worker for Offline

```typescript
// public/sw.js
const CACHE_NAME = 'travelbuddies-v1';
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js',
  '/manifest.json'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        // Clone the request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(response => {
          // Check if valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
  );
});
```

---

## 12. Success Metrics & Monitoring

### 12.1 Key Performance Indicators

```typescript
// Performance monitoring
export const performanceMetrics = {
  // Page load metrics
  trackPageLoad: (pageName: string, loadTime: number) => {
    if (loadTime > 2000) {
      console.warn(`Slow page load detected: ${pageName} took ${loadTime}ms`);
    }

    trackEvent('page_load', {
      page: pageName,
      load_time: loadTime,
      is_slow: loadTime > 2000
    });
  },

  // API response metrics
  trackApiResponse: (endpoint: string, responseTime: number, status: number) => {
    trackEvent('api_response', {
      endpoint,
      response_time: responseTime,
      status,
      is_error: status >= 400
    });

    if (responseTime > 3000) {
      console.warn(`Slow API response: ${endpoint} took ${responseTime}ms`);
    }
  },

  // User engagement metrics
  trackUserEngagement: (action: string, context: Record<string, any>) => {
    trackEvent(`user_${action}`, context);
  }
};

// Usage in components
useEffect(() => {
  const startTime = performance.now();

  return () => {
    const loadTime = performance.now() - startTime;
    performanceMetrics.trackPageLoad('TripDashboard', loadTime);
  };
}, []);
```

### 12.2 Health Checks

```typescript
// API health check endpoint
export const healthCheck = async (req: NextRequest) => {
  const checks = {
    database: 'unknown',
    redis: 'unknown',
    ai_service: 'unknown',
    external_apis: 'unknown'
  };

  try {
    // Check database connection
    await supabase.from('trips').select('id').limit(1);
    checks.database = 'healthy';
  } catch (error) {
    checks.database = 'unhealthy';
  }

  try {
    // Check Redis connection
    await redis.ping();
    checks.redis = 'healthy';
  } catch (error) {
    checks.redis = 'unhealthy';
  }

  try {
    // Check AI service
    await aiService.testConnection();
    checks.ai_service = 'healthy';
  } catch (error) {
    checks.ai_service = 'unhealthy';
  }

  const allHealthy = Object.values(checks).every(status => status === 'healthy');

  return Response.json({
    status: allHealthy ? 'healthy' : 'degraded',
    checks,
    timestamp: new Date().toISOString()
  }, {
    status: allHealthy ? 200 : 503
  });
};
```

This technical specification provides a comprehensive guide for implementing the TravelBuddies MVP. The development team can use this document to understand the architecture, database design, API specifications, and implementation patterns required to build a scalable, secure, and performant travel planning application.