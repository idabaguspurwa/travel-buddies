-- ========================================
-- TravelBuddies Database Schema
-- ========================================
-- Migration: 001_initial_schema.sql
-- Description: Core tables for TravelBuddies MVP
-- Author: Backend Engineer
-- Date: 2025-10-17

-- ========================================
-- Extensions
-- ========================================
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- Enums
-- ========================================

-- Trip status enum
CREATE TYPE trip_status AS ENUM ('planning', 'active', 'completed', 'cancelled');

-- Member role enum
CREATE TYPE member_role AS ENUM ('organizer', 'member');

-- Expense category enum
CREATE TYPE expense_category AS ENUM (
  'accommodation',
  'transportation',
  'food',
  'activities',
  'shopping',
  'other'
);

-- Split type enum
CREATE TYPE split_type AS ENUM ('equal', 'unequal', 'percentage');

-- Idea status enum
CREATE TYPE idea_status AS ENUM ('pending', 'approved', 'rejected', 'converted');

-- Itinerary item type enum
CREATE TYPE itinerary_item_type AS ENUM (
  'activity',
  'accommodation',
  'transportation',
  'meal',
  'other'
);

-- ========================================
-- Core Tables
-- ========================================

-- Users profile table (extends Supabase Auth)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trips table
CREATE TABLE public.trips (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  destination TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_budget DECIMAL(12,2) NOT NULL,
  budget_per_person DECIMAL(12,2),
  currency TEXT DEFAULT 'IDR',
  status trip_status DEFAULT 'planning',
  created_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_dates CHECK (end_date >= start_date),
  CONSTRAINT valid_budget CHECK (total_budget > 0),
  CONSTRAINT valid_per_person_budget CHECK (
    budget_per_person IS NULL OR budget_per_person > 0
  )
);

-- Trip members table
CREATE TABLE public.trip_members (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  role member_role DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(trip_id, user_id)
);

-- Ideas table (collaborative idea board)
CREATE TABLE public.ideas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  estimated_cost DECIMAL(10,2),
  location TEXT,
  status idea_status DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_idea_cost CHECK (
    estimated_cost IS NULL OR estimated_cost >= 0
  )
);

-- Votes table for ideas
CREATE TABLE public.votes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  idea_id UUID REFERENCES public.ideas(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  vote_type SMALLINT NOT NULL, -- 1 for upvote, -1 for downvote
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(idea_id, user_id),
  CONSTRAINT valid_vote_type CHECK (vote_type IN (1, -1))
);

-- Itinerary items table
CREATE TABLE public.itinerary_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  item_type itinerary_item_type DEFAULT 'activity',
  start_time TIMESTAMP WITH TIME ZONE,
  end_time TIMESTAMP WITH TIME ZONE,
  location TEXT,
  location_url TEXT,
  actual_cost DECIMAL(10,2),
  notes TEXT,
  day_number INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_itinerary_times CHECK (end_time IS NULL OR start_time IS NULL OR end_time >= start_time),
  CONSTRAINT valid_itinerary_cost CHECK (
    actual_cost IS NULL OR actual_cost >= 0
  ),
  CONSTRAINT valid_day_number CHECK (day_number > 0)
);

-- Expenses table
CREATE TABLE public.expenses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  paid_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category expense_category DEFAULT 'other',
  amount DECIMAL(10,2) NOT NULL,
  split_type split_type DEFAULT 'equal',
  receipt_url TEXT,
  expense_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_expense_amount CHECK (amount > 0)
);

-- Expense splits table (handles equal and unequal splitting)
CREATE TABLE public.expense_splits (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  expense_id UUID REFERENCES public.expenses(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  percentage DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_split_amount CHECK (amount >= 0),
  CONSTRAINT valid_percentage CHECK (
    percentage IS NULL OR (percentage >= 0 AND percentage <= 100)
  ),
  UNIQUE(expense_id, user_id)
);

-- Settlements table (tracking debt payments between members)
CREATE TABLE public.settlements (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  from_user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  to_user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  settled_amount DECIMAL(10,2) DEFAULT 0,
  settled_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT valid_settlement_amount CHECK (amount > 0),
  CONSTRAINT valid_settled_amount CHECK (
    settled_amount IS NULL OR settled_amount >= 0
  ),
  CONSTRAINT valid_settlement_users CHECK (from_user_id != to_user_id)
);

-- ========================================
-- Indexes for Performance
-- ========================================

-- Users profile indexes
CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_profiles_created_at ON public.profiles(created_at);

-- Trips indexes
CREATE INDEX idx_trips_created_by ON public.trips(created_by);
CREATE INDEX idx_trips_status ON public.trips(status);
CREATE INDEX idx_trips_dates ON public.trips(start_date, end_date);

-- Trip members indexes
CREATE INDEX idx_trip_members_trip_id ON public.trip_members(trip_id);
CREATE INDEX idx_trip_members_user_id ON public.trip_members(user_id);
CREATE INDEX idx_trip_members_role ON public.trip_members(role);

-- Ideas indexes
CREATE INDEX idx_ideas_trip_id ON public.ideas(trip_id);
CREATE INDEX idx_ideas_created_by ON public.ideas(created_by);
CREATE INDEX idx_ideas_status ON public.ideas(status);
CREATE INDEX idx_ideas_category ON public.ideas(category);

-- Votes indexes
CREATE INDEX idx_votes_idea_id ON public.votes(idea_id);
CREATE INDEX idx_votes_user_id ON public.votes(user_id);

-- Itinerary items indexes
CREATE INDEX idx_itinerary_items_trip_id ON public.itinerary_items(trip_id);
CREATE INDEX idx_itinerary_items_day_number ON public.itinerary_items(day_number);
CREATE INDEX idx_itinerary_items_start_time ON public.itinerary_items(start_time);

-- Expenses indexes
CREATE INDEX idx_expenses_trip_id ON public.expenses(trip_id);
CREATE INDEX idx_expenses_paid_by ON public.expenses(paid_by);
CREATE INDEX idx_expenses_category ON public.expenses(category);
CREATE INDEX idx_expenses_date ON public.expenses(expense_date);

-- Expense splits indexes
CREATE INDEX idx_expense_splits_expense_id ON public.expense_splits(expense_id);
CREATE INDEX idx_expense_splits_user_id ON public.expense_splits(user_id);

-- Settlements indexes
CREATE INDEX idx_settlements_trip_id ON public.settlements(trip_id);
CREATE INDEX idx_settlements_from_user ON public.settlements(from_user_id);
CREATE INDEX idx_settlements_to_user ON public.settlements(to_user_id);

-- ========================================
-- Triggers and Functions
-- ========================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trips_updated_at BEFORE UPDATE ON public.trips
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ideas_updated_at BEFORE UPDATE ON public.ideas
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_itinerary_items_updated_at BEFORE UPDATE ON public.itinerary_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_expenses_updated_at BEFORE UPDATE ON public.expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate trip budget summary
CREATE OR REPLACE FUNCTION calculate_trip_budget_summary(trip_uuid UUID)
RETURNS TABLE(
  total_budget DECIMAL,
  total_spent DECIMAL,
  amount_remaining DECIMAL,
  member_count INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        t.total_budget,
        COALESCE(SUM(e.amount), 0) as total_spent,
        t.total_budget - COALESCE(SUM(e.amount), 0) as amount_remaining,
        COUNT(tm.id) as member_count
    FROM trips t
    LEFT JOIN expenses e ON t.id = e.trip_id
    LEFT JOIN trip_members tm ON t.id = tm.trip_id
    WHERE t.id = trip_uuid
    GROUP BY t.id, t.total_budget;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate user's balance in a trip
CREATE OR REPLACE FUNCTION calculate_user_trip_balance(user_uuid UUID, trip_uuid UUID)
RETURNS TABLE(
  total_paid DECIMAL,
  total_owed DECIMAL,
  net_balance DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    WITH user_payments AS (
        SELECT COALESCE(SUM(amount), 0) as total_paid
        FROM expenses e
        WHERE e.paid_by = user_uuid AND e.trip_id = trip_uuid
    ),
    user_shares AS (
        SELECT COALESCE(SUM(es.amount), 0) as total_owed
        FROM expense_splits es
        JOIN expenses e ON es.expense_id = e.id
        WHERE es.user_id = user_uuid AND e.trip_id = trip_uuid
    )
    SELECT
        up.total_paid,
        us.total_owed,
        up.total_paid - us.total_owed as net_balance
    FROM user_payments up, user_shares us;
END;
$$ LANGUAGE plpgsql;

-- ========================================
-- Row Level Security (RLS) Setup
-- ========================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settlements ENABLE ROW LEVEL SECURITY;