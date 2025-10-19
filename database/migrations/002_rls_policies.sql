-- ========================================
-- Row Level Security (RLS) Policies
-- ========================================
-- Migration: 002_rls_policies.sql
-- Description: RLS policies for secure data access
-- Author: Backend Engineer
-- Date: 2025-10-17

-- ========================================
-- Profiles RLS Policies
-- ========================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Users can insert their own profile (triggered by auth.signup)
CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- ========================================
-- Trips RLS Policies
-- ========================================

-- Trip members can view their trips
CREATE POLICY "Trip members can view trips" ON public.trips
    FOR SELECT USING (
        id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Trip organizers can update trips
CREATE POLICY "Trip organizers can update trips" ON public.trips
    FOR UPDATE USING (
        created_by = auth.uid() OR
        id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid() AND role = 'organizer'
        )
    );

-- Users can create trips (become organizers automatically)
CREATE POLICY "Users can create trips" ON public.trips
    FOR INSERT WITH CHECK (auth.uid() = created_by);

-- Only organizers can delete trips
CREATE POLICY "Trip organizers can delete trips" ON public.trips
    FOR DELETE USING (
        created_by = auth.uid() OR
        id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid() AND role = 'organizer'
        )
    );

-- ========================================
-- Trip Members RLS Policies
-- ========================================

-- Trip members can view other members of their trips
CREATE POLICY "Trip members can view trip members" ON public.trip_members
    FOR SELECT USING (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Trip organizers can manage members
CREATE POLICY "Trip organizers can manage members" ON public.trip_members
    FOR ALL USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- Users can view their own trip memberships
CREATE POLICY "Users can view own memberships" ON public.trip_members
    FOR SELECT USING (user_id = auth.uid());

-- ========================================
-- Ideas RLS Policies
-- ========================================

-- Trip members can view ideas for their trips
CREATE POLICY "Trip members can view ideas" ON public.ideas
    FOR SELECT USING (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Trip members can create ideas for their trips
CREATE POLICY "Trip members can create ideas" ON public.ideas
    FOR INSERT WITH CHECK (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        ) AND
        created_by = auth.uid()
    );

-- Idea creators can update their own ideas
CREATE POLICY "Idea creators can update own ideas" ON public.ideas
    FOR UPDATE USING (created_by = auth.uid());

-- Organizers can update any idea in their trips
CREATE POLICY "Organizers can update trip ideas" ON public.ideas
    FOR UPDATE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- Idea creators can delete their own ideas
CREATE POLICY "Idea creators can delete own ideas" ON public.ideas
    FOR DELETE USING (created_by = auth.uid());

-- Organizers can delete any idea in their trips
CREATE POLICY "Organizers can delete trip ideas" ON public.ideas
    FOR DELETE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- ========================================
-- Votes RLS Policies
-- ========================================

-- Users can view votes for ideas in their trips
CREATE POLICY "Trip members can view votes" ON public.votes
    FOR SELECT USING (
        idea_id IN (
            SELECT id FROM public.ideas
            WHERE trip_id IN (
                SELECT trip_id FROM public.trip_members
                WHERE user_id = auth.uid()
            )
        )
    );

-- Users can vote on ideas in their trips
CREATE POLICY "Trip members can vote" ON public.votes
    FOR INSERT WITH CHECK (
        idea_id IN (
            SELECT id FROM public.ideas
            WHERE trip_id IN (
                SELECT trip_id FROM public.trip_members
                WHERE user_id = auth.uid()
            )
        ) AND
        user_id = auth.uid()
    );

-- Users can update their own votes
CREATE POLICY "Users can update own votes" ON public.votes
    FOR UPDATE USING (user_id = auth.uid());

-- Users can delete their own votes
CREATE POLICY "Users can delete own votes" ON public.votes
    FOR DELETE USING (user_id = auth.uid());

-- ========================================
-- Itinerary Items RLS Policies
-- ========================================

-- Trip members can view itinerary items for their trips
CREATE POLICY "Trip members can view itinerary items" ON public.itinerary_items
    FOR SELECT USING (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Trip members can create itinerary items for their trips
CREATE POLICY "Trip members can create itinerary items" ON public.itinerary_items
    FOR INSERT WITH CHECK (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        ) AND
        created_by = auth.uid()
    );

-- Item creators can update their own items
CREATE POLICY "Creators can update own itinerary items" ON public.itinerary_items
    FOR UPDATE USING (created_by = auth.uid());

-- Organizers can update any item in their trips
CREATE POLICY "Organizers can update itinerary items" ON public.itinerary_items
    FOR UPDATE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- Item creators can delete their own items
CREATE POLICY "Creators can delete own itinerary items" ON public.itinerary_items
    FOR DELETE USING (created_by = auth.uid());

-- Organizers can delete any item in their trips
CREATE POLICY "Organizers can delete itinerary items" ON public.itinerary_items
    FOR DELETE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- ========================================
-- Expenses RLS Policies
-- ========================================

-- Trip members can view expenses for their trips
CREATE POLICY "Trip members can view expenses" ON public.expenses
    FOR SELECT USING (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Trip members can create expenses for their trips
CREATE POLICY "Trip members can create expenses" ON public.expenses
    FOR INSERT WITH CHECK (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        ) AND
        paid_by = auth.uid()
    );

-- Anyone who paid for an expense can update it
CREATE POLICY "Expense payers can update expenses" ON public.expenses
    FOR UPDATE USING (paid_by = auth.uid());

-- Organizers can update any expense in their trips
CREATE POLICY "Organizers can update expenses" ON public.expenses
    FOR UPDATE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- Anyone who paid for an expense can delete it
CREATE POLICY "Expense payers can delete expenses" ON public.expenses
    FOR DELETE USING (paid_by = auth.uid());

-- Organizers can delete any expense in their trips
CREATE POLICY "Organizers can delete expenses" ON public.expenses
    FOR DELETE USING (
        trip_id IN (
            SELECT trip_id FROM public.trips
            WHERE created_by = auth.uid()
        )
    );

-- ========================================
-- Expense Splits RLS Policies
-- ========================================

-- Users can view splits for expenses in their trips
CREATE POLICY "Trip members can view expense splits" ON public.expense_splits
    FOR SELECT USING (
        expense_id IN (
            SELECT id FROM public.expenses
            WHERE trip_id IN (
                SELECT trip_id FROM public.trip_members
                WHERE user_id = auth.uid()
            )
        )
    );

-- Users can view their own splits
CREATE POLICY "Users can view own expense splits" ON public.expense_splits
    FOR SELECT USING (user_id = auth.uid());

-- Only expense creators or organizers can manage splits
CREATE POLICY "Expense creators can manage splits" ON public.expense_splits
    FOR ALL USING (
        expense_id IN (
            SELECT id FROM public.expenses
            WHERE paid_by = auth.uid() OR
            trip_id IN (
                SELECT trip_id FROM public.trips
                WHERE created_by = auth.uid()
            )
        )
    );

-- ========================================
-- Settlements RLS Policies
-- ========================================

-- Users can view settlements for their trips
CREATE POLICY "Trip members can view settlements" ON public.settlements
    FOR SELECT USING (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        )
    );

-- Users can view settlements they are involved in
CREATE POLICY "Users can view involved settlements" ON public.settlements
    FOR SELECT USING (
        from_user_id = auth.uid() OR to_user_id = auth.uid()
    );

-- Users can create settlements for their trips
CREATE POLICY "Trip members can create settlements" ON public.settlements
    FOR INSERT WITH CHECK (
        trip_id IN (
            SELECT trip_id FROM public.trip_members
            WHERE user_id = auth.uid()
        ) AND
        (from_user_id = auth.uid() OR to_user_id = auth.uid())
    );

-- Users involved in settlements can update them
CREATE POLICY "Settlement parties can update settlements" ON public.settlements
    FOR UPDATE USING (
        from_user_id = auth.uid() OR to_user_id = auth.uid()
    );

-- Only settlement parties can delete settlements
CREATE POLICY "Settlement parties can delete settlements" ON public.settlements
    FOR DELETE USING (
        from_user_id = auth.uid() OR to_user_id = auth.uid()
    );

-- ========================================
-- Additional Security Functions
-- ========================================

-- Function to check if user is trip member
CREATE OR REPLACE FUNCTION is_trip_member(trip_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.trip_members
        WHERE trip_id = trip_uuid AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is trip organizer
CREATE OR REPLACE FUNCTION is_trip_organizer(trip_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.trips
        WHERE id = trip_uuid AND created_by = auth.uid()
    ) OR EXISTS (
        SELECT 1 FROM public.trip_members
        WHERE trip_id = trip_uuid AND user_id = auth.uid() AND role = 'organizer'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get user's trips
CREATE OR REPLACE FUNCTION get_user_trips()
RETURNS SETTABLE UUID AS $$
BEGIN
    RETURN QUERY
    SELECT DISTINCT tm.trip_id
    FROM public.trip_members tm
    WHERE tm.user_id = auth.uid();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;