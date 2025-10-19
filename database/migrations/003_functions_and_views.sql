-- ========================================
-- Database Functions and Views
-- ========================================
-- Migration: 003_functions_and_views.sql
-- Description: Helper functions and views for common operations
-- Author: Backend Engineer
-- Date: 2025-10-17

-- ========================================
-- Views for Common Queries
-- ========================================

-- View for trip details with member count and budget info
CREATE OR REPLACE VIEW public.trip_overviews AS
SELECT
    t.*,
    COUNT(DISTINCT tm.id) as member_count,
    COALESCE(SUM(e.amount), 0) as total_expenses,
    t.total_budget - COALESCE(SUM(e.amount), 0) as remaining_budget,
    p.full_name as organizer_name,
    p.avatar_url as organizer_avatar
FROM trips t
LEFT JOIN trip_members tm ON t.id = tm.trip_id
LEFT JOIN expenses e ON t.id = e.trip_id
LEFT JOIN profiles p ON t.created_by = p.id
GROUP BY t.id, p.full_name, p.avatar_url;

-- View for ideas with vote counts
CREATE OR REPLACE VIEW public.idea_summaries AS
SELECT
    i.*,
    p.full_name as creator_name,
    p.avatar_url as creator_avatar,
    COUNT(CASE WHEN v.vote_type = 1 THEN 1 END) as upvotes,
    COUNT(CASE WHEN v.vote_type = -1 THEN 1 END) as downvotes,
    COUNT(v.id) as total_votes,
    COALESCE(COUNT(CASE WHEN v.vote_type = 1 THEN 1 END) -
             COUNT(CASE WHEN v.vote_type = -1 THEN 1 END), 0) as vote_score
FROM ideas i
LEFT JOIN profiles p ON i.created_by = p.id
LEFT JOIN votes v ON i.id = v.idea_id
GROUP BY i.id, p.full_name, p.avatar_url;

-- View for user trip balances
CREATE OR REPLACE VIEW public.user_trip_balances AS
SELECT
    tm.user_id,
    tm.trip_id,
    p.full_name as user_name,
    t.title as trip_title,
    COALESCE(payments.total_paid, 0) as total_paid,
    COALESCE(shares.total_owed, 0) as total_owed,
    COALESCE(payments.total_paid, 0) - COALESCE(shares.total_owed, 0) as net_balance
FROM trip_members tm
JOIN profiles p ON tm.user_id = p.id
JOIN trips t ON tm.trip_id = t.id
LEFT JOIN (
    SELECT
        paid_by,
        trip_id,
        SUM(amount) as total_paid
    FROM expenses
    GROUP BY paid_by, trip_id
) payments ON tm.user_id = payments.paid_by AND tm.trip_id = payments.trip_id
LEFT JOIN (
    SELECT
        es.user_id,
        e.trip_id,
        SUM(es.amount) as total_owed
    FROM expense_splits es
    JOIN expenses e ON es.expense_id = e.id
    GROUP BY es.user_id, e.trip_id
) shares ON tm.user_id = shares.user_id AND tm.trip_id = shares.trip_id;

-- View for expense summaries by category
CREATE OR REPLACE VIEW public.expense_category_summaries AS
SELECT
    e.trip_id,
    e.category,
    COUNT(e.id) as expense_count,
    SUM(e.amount) as total_amount,
    AVG(e.amount) as average_amount,
    MIN(e.amount) as min_amount,
    MAX(e.amount) as max_amount
FROM expenses e
GROUP BY e.trip_id, e.category;

-- View for settlement suggestions (who owes whom)
CREATE OR REPLACE VIEW public.settlement_suggestions AS
WITH user_balances AS (
    SELECT
        user_id,
        trip_id,
        net_balance
    FROM user_trip_balances
    WHERE net_balance != 0
),
debtors AS (
    SELECT user_id, trip_id, net_balance as debt
    FROM user_balances
    WHERE net_balance < 0
),
creditors AS (
    SELECT user_id, trip_id, net_balance as credit
    FROM user_balances
    WHERE net_balance > 0
)
SELECT
    d.trip_id,
    d.user_id as debtor_id,
    dp.full_name as debtor_name,
    c.user_id as creditor_id,
    cp.full_name as creditor_name,
    LEAST(ABS(d.debt), c.credit) as settlement_amount,
    t.title as trip_title
FROM debtors d
JOIN creditors c ON d.trip_id = c.trip_id
JOIN profiles dp ON d.user_id = dp.id
JOIN profiles cp ON c.user_id = cp.id
JOIN trips t ON d.trip_id = t.id
WHERE ABS(d.debt) > 0 AND c.credit > 0
ORDER BY d.trip_id, settlement_amount DESC;

-- ========================================
-- Enhanced Functions
-- ========================================

-- Function to get comprehensive trip data
CREATE OR REPLACE FUNCTION get_trip_details(trip_uuid UUID)
RETURNS TABLE(
  trip_info public.trips,
  member_profiles JSONB,
  budget_summary JSONB,
  recent_expenses JSONB,
  upcoming_itinerary JSONB,
  top_ideas JSONB
) AS $$
DECLARE
  trip_data public.trips%ROWTYPE;
  members JSONB;
  budget JSONB;
  expenses JSONB;
  itinerary JSONB;
  ideas JSONB;
BEGIN
  -- Get trip data
  SELECT * INTO trip_data FROM public.trips WHERE id = trip_uuid;

  -- Get members with profiles
  SELECT jsonb_agg(
    jsonb_build_object(
      'id', tm.id,
      'user_id', tm.user_id,
      'role', tm.role,
      'joined_at', tm.joined_at,
      'profile', jsonb_build_object(
        'id', p.id,
        'full_name', p.full_name,
        'avatar_url', p.avatar_url
      )
    )
  ) INTO members
  FROM public.trip_members tm
  JOIN public.profiles p ON tm.user_id = p.id
  WHERE tm.trip_id = trip_uuid;

  -- Get budget summary
  SELECT jsonb_build_object(
    'total_budget', t.total_budget,
    'total_spent', COALESCE(SUM(e.amount), 0),
    'amount_remaining', t.total_budget - COALESCE(SUM(e.amount), 0),
    'member_count', COUNT(DISTINCT tm.id)
  ) INTO budget
  FROM public.trips t
  LEFT JOIN public.expenses e ON t.id = e.trip_id
  LEFT JOIN public.trip_members tm ON t.id = tm.trip_id
  WHERE t.id = trip_uuid
  GROUP BY t.id, t.total_budget;

  -- Get recent expenses
  SELECT jsonb_agg(
    jsonb_build_object(
      'id', e.id,
      'title', e.title,
      'amount', e.amount,
      'category', e.category,
      'expense_date', e.expense_date,
      'paid_by', jsonb_build_object(
        'id', p.id,
        'full_name', p.full_name
      )
    )
    ORDER BY e.expense_date DESC, e.created_at DESC
    LIMIT 5
  ) INTO expenses
  FROM public.expenses e
  JOIN public.profiles p ON e.paid_by = p.id
  WHERE e.trip_id = trip_uuid;

  -- Get upcoming itinerary items
  SELECT jsonb_agg(
    jsonb_build_object(
      'id', i.id,
      'title', i.title,
      'start_time', i.start_time,
      'location', i.location,
      'day_number', i.day_number
    )
    ORDER BY i.start_time ASC NULLS LAST, i.day_number ASC
    LIMIT 5
  ) INTO itinerary
  FROM public.itinerary_items i
  WHERE i.trip_id = trip_uuid
  AND (i.start_time >= NOW() OR i.start_time IS NULL);

  -- Get top ideas by votes
  SELECT jsonb_agg(
    jsonb_build_object(
      'id', i.id,
      'title', i.title,
      'estimated_cost', i.estimated_cost,
      'upvotes', vote_counts.upvotes,
      'total_votes', vote_counts.total_votes,
      'creator', jsonb_build_object(
        'id', p.id,
        'full_name', p.full_name
      )
    )
    ORDER BY vote_counts.vote_score DESC, vote_counts.total_votes DESC
    LIMIT 5
  ) INTO ideas
  FROM public.ideas i
  JOIN public.profiles p ON i.created_by = p.id
  LEFT JOIN (
    SELECT
      idea_id,
      COUNT(CASE WHEN vote_type = 1 THEN 1 END) as upvotes,
      COUNT(CASE WHEN vote_type = -1 THEN 1 END) as downvotes,
      COUNT(id) as total_votes,
      COUNT(CASE WHEN vote_type = 1 THEN 1 END) - COUNT(CASE WHEN vote_type = -1 THEN 1 END) as vote_score
    FROM public.votes
    GROUP BY idea_id
  ) vote_counts ON i.id = vote_counts.idea_id
  WHERE i.trip_id = trip_uuid AND i.status = 'pending'
  ORDER BY vote_counts.vote_score DESC, vote_counts.total_votes DESC
  LIMIT 5;

  RETURN QUERY SELECT trip_data, members, budget, expenses, itinerary, ideas;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to create expense with automatic split calculations
CREATE OR REPLACE FUNCTION create_expense_with_splits(
  p_trip_id UUID,
  p_paid_by UUID,
  p_title TEXT,
  p_description TEXT DEFAULT NULL,
  p_category public.expense_category DEFAULT 'other',
  p_amount DECIMAL,
  p_split_type public.split_type DEFAULT 'equal',
  p_receipt_url TEXT DEFAULT NULL,
  p_expense_date DATE DEFAULT CURRENT_DATE,
  p_split_members UUID[] DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
  expense_id UUID;
  split_amount DECIMAL;
  member_record RECORD;
BEGIN
  -- Create the expense
  INSERT INTO public.expenses (
    trip_id, paid_by, title, description, category,
    amount, split_type, receipt_url, expense_date
  ) VALUES (
    p_trip_id, p_paid_by, p_title, p_description, p_category,
    p_amount, p_split_type, p_receipt_url, p_expense_date
  ) RETURNING id INTO expense_id;

  -- Handle splitting
  IF p_split_type = 'equal' THEN
    -- Split equally among all trip members or specified members
    IF p_split_members IS NULL THEN
      -- Get all trip members
      FOR member_record IN
        SELECT user_id FROM public.trip_members
        WHERE trip_id = p_trip_id
      LOOP
        split_amount := p_amount / (
          SELECT COUNT(*) FROM public.trip_members
          WHERE trip_id = p_trip_id
        );

        INSERT INTO public.expense_splits (
          expense_id, user_id, amount
        ) VALUES (
          expense_id, member_record.user_id, split_amount
        );
      END LOOP;
    ELSE
      -- Split among specified members
      split_amount := p_amount / array_length(p_split_members, 1);

      FOREACH member_id IN ARRAY p_split_members
      LOOP
        INSERT INTO public.expense_splits (
          expense_id, user_id, amount
        ) VALUES (
          expense_id, member_id, split_amount
        );
      END LOOP;
    END IF;
  END IF;

  RETURN expense_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to suggest optimal settlements
CREATE OR REPLACE FUNCTION suggest_settlements(trip_uuid UUID)
RETURNS TABLE(
  from_user_id UUID,
  to_user_id UUID,
  amount DECIMAL,
  from_user_name TEXT,
  to_user_name TEXT
) AS $$
BEGIN
  RETURN QUERY
  WITH balances AS (
    SELECT
      user_id,
      net_balance
    FROM public.user_trip_balances
    WHERE trip_id = trip_uuid AND net_balance != 0
  ),
  debtors AS (
    SELECT user_id, -net_balance as debt
    FROM balances
    WHERE net_balance < 0
    ORDER BY debt DESC
  ),
  creditors AS (
    SELECT user_id, net_balance as credit
    FROM balances
    WHERE net_balance > 0
    ORDER BY credit DESC
  )
  SELECT
    d.user_id as from_user_id,
    c.user_id as to_user_id,
    LEAST(d.debt, c.credit) as amount,
    dp.full_name as from_user_name,
    cp.full_name as to_user_name
  FROM debtors d
  CROSS JOIN creditors c
  JOIN public.profiles dp ON d.user_id = dp.id
  JOIN public.profiles cp ON c.user_id = cp.id
  WHERE d.debt > 0 AND c.credit > 0
  ORDER BY LEAST(d.debt, c.credit) DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get trip statistics
CREATE OR REPLACE FUNCTION get_trip_statistics(trip_uuid UUID)
RETURNS JSONB AS $$
DECLARE
  stats JSONB;
BEGIN
  SELECT jsonb_build_object(
    'total_members', (SELECT COUNT(*) FROM public.trip_members WHERE trip_id = trip_uuid),
    'total_expenses', (SELECT COALESCE(SUM(amount), 0) FROM public.expenses WHERE trip_id = trip_uuid),
    'total_ideas', (SELECT COUNT(*) FROM public.ideas WHERE trip_id = trip_uuid),
    'approved_ideas', (SELECT COUNT(*) FROM public.ideas WHERE trip_id = trip_uuid AND status = 'approved'),
    'total_itinerary_items', (SELECT COUNT(*) FROM public.itinerary_items WHERE trip_id = trip_uuid),
    'upcoming_items', (SELECT COUNT(*) FROM public.itinerary_items WHERE trip_id = trip_uuid AND start_time >= NOW()),
    'expense_categories', (
      SELECT jsonb_agg(
        jsonb_build_object(
          'category', category,
          'count', expense_count,
          'total', total_amount
        )
      )
      FROM public.expense_category_summaries
      WHERE trip_id = trip_uuid
    ),
    'most_expensive_category', (
      SELECT category
      FROM public.expense_category_summaries
      WHERE trip_id = trip_uuid
      ORDER BY total_amount DESC
      LIMIT 1
    ),
    'average_expense', (
      SELECT COALESCE(AVG(amount), 0)
      FROM public.expenses
      WHERE trip_id = trip_uuid
    ),
    'budget_usage_percentage', (
      SELECT CASE
        WHEN t.total_budget > 0 THEN
          ROUND((COALESCE(SUM(e.amount), 0) / t.total_budget) * 100, 2)
        ELSE 0
      END
      FROM public.trips t
      LEFT JOIN public.expenses e ON t.id = e.trip_id
      WHERE t.id = trip_uuid
      GROUP BY t.id, t.total_budget
    )
  ) INTO stats;

  RETURN stats;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ========================================
-- Triggers for Automatic Updates
-- ========================================

-- Function to update idea vote counts when votes change
CREATE OR REPLACE FUNCTION update_idea_vote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
    -- Update idea status based on votes
    UPDATE public.ideas
    SET status = CASE
      WHEN (SELECT COUNT(*) FROM public.votes WHERE idea_id = NEW.idea_id AND vote_type = 1) >= 3
           AND (SELECT COUNT(*) FROM public.votes WHERE idea_id = NEW.idea_id) > 3
           THEN 'approved'
      ELSE status
    END
    WHERE id = NEW.idea_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.ideas
    SET status = CASE
      WHEN (SELECT COUNT(*) FROM public.votes WHERE idea_id = OLD.idea_id AND vote_type = 1) < 3
           THEN 'pending'
      ELSE status
    END
    WHERE id = OLD.idea_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for vote updates
CREATE TRIGGER update_idea_votes_trigger
    AFTER INSERT OR UPDATE OR DELETE ON public.votes
    FOR EACH ROW EXECUTE FUNCTION update_idea_vote_count();

-- Function to validate trip dates
CREATE OR REPLACE FUNCTION validate_trip_dates()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.end_date < NEW.start_date THEN
    RAISE EXCEPTION 'End date cannot be before start date';
  END IF;

  IF NEW.start_date < CURRENT_DATE - INTERVAL '1 day' THEN
    RAISE EXCEPTION 'Start date cannot be in the past';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for trip date validation
CREATE TRIGGER validate_trip_dates_trigger
    BEFORE INSERT OR UPDATE ON public.trips
    FOR EACH ROW EXECUTE FUNCTION validate_trip_dates();