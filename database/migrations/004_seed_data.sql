-- ========================================
-- Seed Data and Testing Setup
-- ========================================
-- Migration: 004_seed_data.sql
-- Description: Sample data for testing and development
-- Author: Backend Engineer
-- Date: 2025-10-17

-- ========================================
-- Development User Profiles (for testing)
-- ========================================

-- Note: In production, these would be created via Supabase Auth
-- This data is only for development/testing purposes

-- Insert test profiles (these should match your Supabase Auth users)
INSERT INTO public.profiles (id, email, full_name, avatar_url, phone) VALUES
('123e4567-e89b-12d3-a456-426614174001', 'budi@example.com', 'Budi Santoso', 'https://api.dicebear.com/7.x/avataaars/svg?seed=budi', '+62812345678'),
('123e4567-e89b-12d3-a456-426614174002', 'citra@example.com', 'Citra Wijaya', 'https://api.dicebear.com/7.x/avataaars/svg?seed=citra', '+62823456789'),
('123e4567-e89b-12d3-a456-426614174003', 'ahmad@example.com', 'Ahmad Rahman', 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad', '+62834567890'),
('123e4567-e89b-12d3-a456-426614174004', 'siti@example.com', 'S Nurhaliza', 'https://api.dicebear.com/7.x/avataaars/svg?seed=siti', '+62845678901')
ON CONFLICT (id) DO NOTHING;

-- ========================================
-- Sample Trip Data
-- ========================================

-- Sample trip to Bali
INSERT INTO public.trips (id, title, description, destination, start_date, end_date, total_budget, budget_per_person, created_by) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Bali Adventure 2024', 'A week of exploring beaches, temples, and local cuisine in beautiful Bali', 'Bali, Indonesia', '2024-12-15', '2024-12-22', 15000000.00, 3750000.00, '123e4567-e89b-12d3-a456-426614174001'),
('550e8400-e29b-41d4-a716-446655440002', 'Yogyakarta Cultural Trip', 'Exploring ancient temples and Javanese culture', 'Yogyakarta, Indonesia', '2024-11-10', '2024-11-13', 8000000.00, 2000000.00, '123e4567-e89b-12d3-a456-426614174002')
ON CONFLICT (id) DO NOTHING;

-- ========================================
-- Trip Memberships
-- ========================================

-- Bali trip members
INSERT INTO public.trip_members (trip_id, user_id, role) VALUES
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'organizer'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', 'member'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174003', 'member'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174004', 'member')
ON CONFLICT (trip_id, user_id) DO NOTHING;

-- Yogyakarta trip members
INSERT INTO public.trip_members (trip_id, user_id, role) VALUES
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174002', 'organizer'),
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174001', 'member'),
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174003', 'member')
ON CONFLICT (trip_id, user_id) DO NOTHING;

-- ========================================
-- Sample Ideas
-- ========================================

-- Bali trip ideas
INSERT INTO public.ideas (trip_id, created_by, title, description, category, estimated_cost, location) VALUES
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Tanah Lot Temple Sunset Tour', 'Visit the iconic sea temple at sunset for amazing photos', 'activities', 500000.00, 'Tanah Lot, Bali'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', 'Beach Club Day at Finns', 'Spend the day at one of Bali''s most popular beach clubs', 'activities', 1500000.00, 'Canggu, Bali'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174003', 'Traditional Balinese Cooking Class', 'Learn to make authentic Balinese dishes with a local chef', 'activities', 750000.00, 'Ubud, Bali'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174004', 'Mount Batur Sunrise Hike', 'Early morning hike to see the sunrise from the volcano', 'activities', 800000.00, 'Kintamani, Bali'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Seafood Dinner at Jimbaran Beach', 'Fresh seafood BBQ on the beach', 'food', 600000.00, 'Jimbaran, Bali'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', 'Spa Day in Seminyak', 'Traditional Balinese massage and spa treatments', 'activities', 1200000.00, 'Seminyak, Bali')
ON CONFLICT DO NOTHING;

-- Yogyakarta trip ideas
INSERT INTO public.ideas (trip_id, created_by, title, description, category, estimated_cost, location) VALUES
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174002', 'Borobudur Temple Sunrise', 'Watch the sunrise from the world''s largest Buddhist temple', 'activities', 750000.00, 'Magelang, Yogyakarta'),
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174001', 'Prambanan Temple Complex', 'Explore the ancient Hindu temple complex', 'activities', 500000.00, 'Prambanan, Yogyakarta'),
('550e8400-e29b-41d4-a716-446655440002', '123e4567-e89b-12d3-a456-426614174003', 'Batik Workshop', 'Learn traditional batik making techniques', 'activities', 400000.00, 'Kasongan, Yogyakarta')
ON CONFLICT DO NOTHING;

-- ========================================
-- Sample Votes
-- ========================================

-- Votes for Bali trip ideas
INSERT INTO public.votes (idea_id, user_id, vote_type) VALUES
-- Tanah Lot votes
((SELECT id FROM public.ideas WHERE title = 'Tanah Lot Temple Sunset Tour' LIMIT 1), '123e4567-e89b-12d3-a456-426614174001', 1),
((SELECT id FROM public.ideas WHERE title = 'Tanah Lot Temple Sunset Tour' LIMIT 1), '123e4567-e89b-12d3-a456-426614174002', 1),
((SELECT id FROM public.ideas WHERE title = 'Tanah Lot Temple Sunset Tour' LIMIT 1), '123e4567-e89b-12d3-a456-426614174003', 1),
((SELECT id FROM public.ideas WHERE title = 'Tanah Lot Temple Sunset Tour' LIMIT 1), '123e4567-e89b-12d3-a456-426614174004', 1),

-- Beach Club votes
((SELECT id FROM public.ideas WHERE title = 'Beach Club Day at Finns' LIMIT 1), '123e4567-e89b-12d3-a456-426614174001', -1),
((SELECT id FROM public.ideas WHERE title = 'Beach Club Day at Finns' LIMIT 1), '123e4567-e89b-12d3-a456-426614174002', 1),
((SELECT id FROM public.ideas WHERE title = 'Beach Club Day at Finns' LIMIT 1), '123e4567-e89b-12d3-a456-426614174003', 1),

-- Cooking Class votes
((SELECT id FROM public.ideas WHERE title = 'Traditional Balinese Cooking Class' LIMIT 1), '123e4567-e89b-12d3-a456-426614174001', 1),
((SELECT id FROM public.ideas WHERE title = 'Traditional Balinese Cooking Class' LIMIT 1), '123e4567-e89b-12d3-a456-426614174002', 1),
((SELECT id FROM public.ideas WHERE title = 'Traditional Balinese Cooking Class' LIMIT 1), '123e4567-e89b-12d3-a456-426614174003', 1),

-- Mount Batur votes
((SELECT id FROM public.ideas WHERE title = 'Mount Batur Sunrise Hike' LIMIT 1), '123e4567-e89b-12d3-a456-426614174001', 1),
((SELECT id FROM public.ideas WHERE title = 'Mount Batur Sunrise Hike' LIMIT 1), '123e4567-e89b-12d3-a456-426614174003', 1),
((SELECT id FROM public.ideas WHERE title = 'Mount Batur Sunrise Hike' LIMIT 1), '123e4567-e89b-12d3-a456-426614174004', 1)
ON CONFLICT (idea_id, user_id) DO NOTHING;

-- ========================================
-- Sample Itinerary Items
-- ========================================

-- Bali trip itinerary
INSERT INTO public.itinerary_items (trip_id, created_by, title, description, item_type, start_time, end_time, location, day_number) VALUES
-- Day 1
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Arrival and Check-in', 'Arrive at Ngurah Rai Airport and transfer to hotel', 'transportation', '2024-12-15 14:00:00+00', '2024-12-15 16:00:00+00', 'Denpasar Airport', 1),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Welcome Dinner', 'Group dinner at local Warung', 'meal', '2024-12-15 19:00:00+00', '2024-12-15 21:00:00+00', 'Seminyak', 1),

-- Day 2
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Tanah Lot Temple Visit', 'Explore the famous sea temple', 'activity', '2024-12-16 16:00:00+00', '2024-12-16 19:00:00+00', 'Tanah Lot', 2),

-- Day 3
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Traditional Balinese Cooking Class', 'Learn to cook local dishes', 'activity', '2024-12-17 10:00:00+00', '2024-12-17 14:00:00+00', 'Ubud', 3)
ON CONFLICT DO NOTHING;

-- ========================================
-- Sample Expenses
-- ========================================

-- Bali trip expenses
INSERT INTO public.expenses (trip_id, paid_by, title, description, category, amount, split_type, expense_date) VALUES
-- Accommodation
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Villa Rental - 7 nights', 'Private villa with pool in Seminyak', 'accommodation', 8000000.00, 'equal', '2024-12-15'),

-- Transportation
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Airport Transfer', 'Private van from airport to villa', 'transportation', 800000.00, 'equal', '2024-12-15'),

-- Food
('550e8400-e89b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', 'Welcome Dinner', 'Dinner at local warung in Seminyak', 'food', 800000.00, 'equal', '2024-12-15'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174003', 'Lunch at Ubud Restaurant', 'Traditional Balinese lunch', 'food', 600000.00, 'equal', '2024-12-17'),

-- Activities
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174001', 'Tanah Lot Entrance Fees', 'Temple entrance and parking fees', 'activities', 200000.00, 'equal', '2024-12-16'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', 'Cooking Class', 'Balinese cooking class including ingredients', 'activities', 3000000.00, 'equal', '2024-12-17')
ON CONFLICT DO NOTHING;

-- ========================================
-- Sample Expense Splits
-- ========================================

-- Create splits for all expenses (equal split for 4 people)
INSERT INTO public.expense_splits (expense_id, user_id, amount)
SELECT
  e.id,
  tm.user_id,
  e.amount / 4  -- Split equally among 4 members
FROM public.expenses e
JOIN public.trip_members tm ON e.trip_id = tm.trip_id
WHERE e.trip_id = '550e8400-e29b-41d4-a716-446655440001'
ON CONFLICT (expense_id, user_id) DO NOTHING;

-- ========================================
-- Sample Settlements
-- ========================================

-- Note: In a real scenario, these would be created after expenses are added
-- and users start settling their debts

-- Sample settlement records (for testing)
INSERT INTO public.settlements (trip_id, from_user_id, to_user_id, amount, notes) VALUES
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174002', '123e4567-e89b-12d3-a456-426614174001', 2000000.00, 'Settlement for villa rental and airport transfer'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174003', '123e4567-e89b-12d3-a456-426614174001', 2000000.00, 'Settlement for villa rental and airport transfer'),
('550e8400-e29b-41d4-a716-446655440001', '123e4567-e89b-12d3-a456-426614174004', '123e4567-e89b-12d3-a456-426614174001', 2000000.00, 'Settlement for villa rental and airport transfer')
ON CONFLICT DO NOTHING;

-- ========================================
-- Update idea statuses based on votes
-- ========================================

-- Approve ideas with sufficient votes
UPDATE public.ideas
SET status = 'approved'
WHERE id IN (
  SELECT i.id
  FROM public.ideas i
  LEFT JOIN public.votes v ON i.id = v.idea_id
  WHERE i.trip_id = '550e8400-e29b-41d4-a716-446655440001'
  GROUP BY i.id
  HAVING COUNT(CASE WHEN v.vote_type = 1 THEN 1 END) >= 3
  AND COUNT(v.id) >= 3
);

-- ========================================
-- Create helpful database functions for testing
-- ========================================

-- Function to reset all test data
CREATE OR REPLACE FUNCTION reset_test_data()
RETURNS void AS $$
BEGIN
  -- Delete all test data in reverse order of dependencies
  DELETE FROM public.settlements WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%';
  DELETE FROM public.expense_splits WHERE expense_id IN (
    SELECT id FROM public.expenses WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%'
  );
  DELETE FROM public.expenses WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%';
  DELETE FROM public.votes WHERE idea_id IN (
    SELECT id FROM public.ideas WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%'
  );
  DELETE FROM public.itinerary_items WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%';
  DELETE FROM public.ideas WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%';
  DELETE FROM public.trip_members WHERE trip_id LIKE '550e8400-e29b-41d4-a716-44665544%';
  DELETE FROM public.trips WHERE id LIKE '550e8400-e29b-41d4-a716-44665544%';
END;
$$ LANGUAGE plpgsql;

-- Function to generate sample trip
CREATE OR REPLACE FUNCTION generate_sample_trip(
  p_title TEXT,
  p_destination TEXT,
  p_start_date DATE,
  p_end_date DATE,
  p_budget DECIMAL,
  p_organizer_id UUID
)
RETURNS UUID AS $$
DECLARE
  trip_id UUID;
BEGIN
  -- Create trip
  INSERT INTO public.trips (title, destination, start_date, end_date, total_budget, created_by)
  VALUES (p_title, p_destination, p_start_date, p_end_date, p_budget, p_organizer_id)
  RETURNING id INTO trip_id;

  -- Add organizer as member
  INSERT INTO public.trip_members (trip_id, user_id, role)
  VALUES (trip_id, p_organizer_id, 'organizer');

  RETURN trip_id;
END;
$$ LANGUAGE plpgsql;

-- ========================================
-- Performance Monitoring Queries
-- ========================================

-- These queries can be used to monitor database performance

-- Most active trips (by number of ideas/expenses/itinerary items)
CREATE OR REPLACE VIEW public.active_trip_stats AS
SELECT
  t.id,
  t.title,
  t.destination,
  COUNT(DISTINCT i.id) as idea_count,
  COUNT(DISTINCT e.id) as expense_count,
  COUNT(DISTINCT it.id) as itinerary_count,
  COALESCE(SUM(e.amount), 0) as total_expenses,
  COUNT(DISTINCT tm.id) as member_count
FROM trips t
LEFT JOIN ideas i ON t.id = i.trip_id
LEFT JOIN expenses e ON t.id = e.trip_id
LEFT JOIN itinerary_items it ON t.id = it.trip_id
LEFT JOIN trip_members tm ON t.id = tm.trip_id
GROUP BY t.id, t.title, t.destination
ORDER BY (idea_count + expense_count + itinerary_count) DESC;

-- User activity summary
CREATE OR REPLACE VIEW public.user_activity_summary AS
SELECT
  p.id,
  p.full_name,
  COUNT(DISTINCT tm.trip_id) as trips_count,
  COUNT(DISTINCT i.id) as ideas_created,
  COUNT(DISTINCT e.id) as expenses_paid,
  COALESCE(SUM(e.amount), 0) as total_amount_paid,
  COUNT(DISTINCT v.id) as votes_cast
FROM profiles p
LEFT JOIN trip_members tm ON p.id = tm.user_id
LEFT JOIN ideas i ON p.id = i.created_by
LEFT JOIN expenses e ON p.id = e.paid_by
LEFT JOIN votes v ON p.id = v.user_id
GROUP BY p.id, p.full_name
ORDER BY trips_count DESC, ideas_created DESC;

-- ========================================
-- Data integrity checks
-- ========================================

-- Function to check orphaned records
CREATE OR REPLACE FUNCTION check_data_integrity()
RETURNS TABLE(
  table_name TEXT,
  issue TEXT,
  count BIGINT
) AS $$
BEGIN
  -- Check for trip members without valid trips
  RETURN QUERY
  SELECT
    'trip_members'::TEXT,
    'Invalid trip_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.trip_members tm
  LEFT JOIN public.trips t ON tm.trip_id = t.id
  WHERE t.id IS NULL;

  -- Check for ideas without valid trips
  RETURN QUERY
  SELECT
    'ideas'::TEXT,
    'Invalid trip_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.ideas i
  LEFT JOIN public.trips t ON i.trip_id = t.id
  WHERE t.id IS NULL;

  -- Check for expenses without valid trips
  RETURN QUERY
  SELECT
    'expenses'::TEXT,
    'Invalid trip_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.expenses e
  LEFT JOIN public.trips t ON e.trip_id = t.id
  WHERE t.id IS NULL;

  -- Check for expense splits without valid expenses
  RETURN QUERY
  SELECT
    'expense_splits'::TEXT,
    'Invalid expense_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.expense_splits es
  LEFT JOIN public.expenses e ON es.expense_id = e.id
  WHERE e.id IS NULL;

  -- Check for votes without valid ideas
  RETURN QUERY
  SELECT
    'votes'::TEXT,
    'Invalid idea_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.votes v
  LEFT JOIN public.ideas i ON v.idea_id = i.id
  WHERE i.id IS NULL;

  -- Check for itinerary items without valid trips
  RETURN QUERY
  SELECT
    'itinerary_items'::TEXT,
    'Invalid trip_id'::TEXT,
    COUNT(*)::BIGINT
  FROM public.itinerary_items it
  LEFT JOIN public.trips t ON it.trip_id = t.id
  WHERE t.id IS NULL;

END;
$$ LANGUAGE plpgsql;