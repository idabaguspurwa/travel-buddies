-- ========================================
-- AI Trip Advisor Database Migration
-- ========================================
-- Author: AI Trip Advisor Engineer
-- Date: 2025-10-19
-- Description: Create tables for AI conversations, suggestions, and feedback

-- ========================================
-- AI Conversations Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_conversations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    user_query TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    context_used TEXT,
    query_intent VARCHAR(50),
    response_time_ms INTEGER,
    tokens_used INTEGER,
    satisfaction_rating INTEGER CHECK (satisfaction_rating >= 1 AND satisfaction_rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- AI Suggestions Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_suggestions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL CHECK (category IN ('accommodation', 'transportation', 'food', 'activities', 'shopping', 'other')),
    estimated_cost DECIMAL(10,2),
    location VARCHAR(255),
    url TEXT,
    rating DECIMAL(3,2) CHECK (rating >= 0.0 AND rating <= 5.0),
    relevance_score DECIMAL(3,2) CHECK (relevance_score >= 0.0 AND relevance_score <= 1.0),
    budget_friendly BOOLEAN DEFAULT false,
    group_suitable BOOLEAN DEFAULT false,
    best_time_to_visit VARCHAR(100),
    tips TEXT,
    source_data JSONB,
    average_rating DECIMAL(3,2) CHECK (average_rating >= 0.0 AND average_rating <= 5.0),
    feedback_count INTEGER DEFAULT 0,
    accepted_count INTEGER DEFAULT 0,
    rejected_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- AI Suggestion Feedback Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_suggestion_feedback (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    suggestion_id UUID NOT NULL REFERENCES ai_suggestions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    helpful BOOLEAN NOT NULL,
    implemented BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- AI Query Analytics Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_query_analytics (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    query_hash VARCHAR(64) NOT NULL,
    query TEXT NOT NULL,
    response_category VARCHAR(50),
    response_time_ms INTEGER,
    tokens_used INTEGER,
    cache_hit BOOLEAN DEFAULT false,
    user_satisfied BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- AI Model Performance Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_model_performance (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    request_type VARCHAR(50) NOT NULL,
    total_requests INTEGER DEFAULT 0,
    successful_requests INTEGER DEFAULT 0,
    failed_requests INTEGER DEFAULT 0,
    average_response_time_ms INTEGER,
    average_tokens_used INTEGER,
    last_used TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- AI Context Cache Table
-- ========================================
CREATE TABLE IF NOT EXISTS ai_context_cache (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    context_hash VARCHAR(64) NOT NULL,
    context_data JSONB NOT NULL,
    cache_key VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    hit_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- Indexes
-- ========================================

-- AI Conversations indexes
CREATE INDEX IF NOT EXISTS idx_ai_conversations_trip_id ON ai_conversations(trip_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_user_id ON ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_created_at ON ai_conversations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_query_intent ON ai_conversations(query_intent);

-- AI Suggestions indexes
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_trip_id ON ai_suggestions(trip_id);
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_category ON ai_suggestions(category);
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_relevance_score ON ai_suggestions(relevance_score DESC);
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_average_rating ON ai_suggestions(average_rating DESC);
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_created_at ON ai_suggestions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_suggestions_estimated_cost ON ai_suggestions(estimated_cost);

-- AI Suggestion Feedback indexes
CREATE INDEX IF NOT EXISTS idx_ai_suggestion_feedback_suggestion_id ON ai_suggestion_feedback(suggestion_id);
CREATE INDEX IF NOT EXISTS idx_ai_suggestion_feedback_user_id ON ai_suggestion_feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_suggestion_feedback_rating ON ai_suggestion_feedback(rating);
CREATE INDEX IF NOT EXISTS idx_ai_suggestion_feedback_helpful ON ai_suggestion_feedback(helpful);

-- AI Query Analytics indexes
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_trip_id ON ai_query_analytics(trip_id);
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_user_id ON ai_query_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_query_hash ON ai_query_analytics(query_hash);
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_response_category ON ai_query_analytics(response_category);
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_created_at ON ai_query_analytics(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_query_analytics_cache_hit ON ai_query_analytics(cache_hit);

-- AI Model Performance indexes
CREATE INDEX IF NOT EXISTS idx_ai_model_performance_model_name ON ai_model_performance(model_name);
CREATE INDEX IF NOT EXISTS idx_ai_model_performance_request_type ON ai_model_performance(request_type);
CREATE INDEX IF NOT EXISTS idx_ai_model_performance_last_used ON ai_model_performance(last_used DESC);

-- AI Context Cache indexes
CREATE INDEX IF NOT EXISTS idx_ai_context_cache_trip_id ON ai_context_cache(trip_id);
CREATE INDEX IF NOT EXISTS idx_ai_context_cache_user_id ON ai_context_cache(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_context_cache_context_hash ON ai_context_cache(context_hash);
CREATE INDEX IF NOT EXISTS idx_ai_context_cache_cache_key ON ai_context_cache(cache_key);
CREATE INDEX IF NOT EXISTS idx_ai_context_cache_expires_at ON ai_context_cache(expires_at);

-- ========================================
-- Unique Constraints
-- ========================================

-- Prevent duplicate context cache entries
CREATE UNIQUE INDEX IF NOT EXISTS idx_ai_context_cache_unique_key ON ai_context_cache(cache_key, context_hash);

-- Prevent duplicate model performance entries
CREATE UNIQUE INDEX IF NOT EXISTS idx_ai_model_performance_unique_entry ON ai_model_performance(model_name, model_version, request_type);

-- ========================================
-- RLS (Row Level Security) Policies
-- ========================================

-- Enable RLS on all AI tables
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_suggestion_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_query_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_context_cache ENABLE ROW LEVEL SECURITY;

-- AI Conversations policies
CREATE POLICY "Users can view own trip conversations" ON ai_conversations
    FOR SELECT USING (
        user_id = auth.uid() OR
        EXISTS (
            SELECT 1 FROM trip_members
            WHERE trip_members.trip_id = ai_conversations.trip_id
            AND trip_members.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own conversations" ON ai_conversations
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- AI Suggestions policies
CREATE POLICY "Trip members can view suggestions" ON ai_suggestions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trip_members
            WHERE trip_members.trip_id = ai_suggestions.trip_id
            AND trip_members.user_id = auth.uid()
        )
    );

CREATE POLICY "AI system can insert suggestions" ON ai_suggestions
    FOR INSERT WITH CHECK (true);

-- AI Suggestion Feedback policies
CREATE POLICY "Users can view feedback on their trip suggestions" ON ai_suggestion_feedback
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trip_members
            WHERE trip_members.trip_id = ai_suggestion_feedback.suggestion_id
            AND trip_members.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own feedback" ON ai_suggestion_feedback
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- AI Query Analytics policies
CREATE POLICY "Users can view own analytics" ON ai_query_analytics
    FOR SELECT USING (
        user_id = auth.uid() OR
        EXISTS (
            SELECT 1 FROM trip_members
            WHERE trip_members.trip_id = ai_query_analytics.trip_id
            AND trip_members.user_id = auth.uid()
            AND trip_members.role = 'organizer'
        )
    );

CREATE POLICY "System can insert analytics" ON ai_query_analytics
    FOR INSERT WITH CHECK (true);

-- AI Context Cache policies
CREATE POLICY "Users can view own context cache" ON ai_context_cache
    FOR SELECT USING (
        user_id = auth.uid()
    );

CREATE POLICY "Users can insert own context cache" ON ai_context_cache
    FOR INSERT WITH CHECK (user_id = auth.uid());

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

-- Triggers for updated_at
CREATE TRIGGER update_ai_conversations_updated_at
    BEFORE UPDATE ON ai_conversations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ai_suggestions_updated_at
    BEFORE UPDATE ON ai_suggestions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ai_model_performance_updated_at
    BEFORE UPDATE ON ai_model_performance
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update suggestion rating and feedback count
CREATE OR REPLACE FUNCTION update_suggestion_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE ai_suggestions
    SET
        average_rating = (
            SELECT AVG(rating)
            FROM ai_suggestion_feedback
            WHERE suggestion_id = NEW.suggestion_id
        ),
        feedback_count = (
            SELECT COUNT(*)
            FROM ai_suggestion_feedback
            WHERE suggestion_id = NEW.suggestion_id
        )
    WHERE id = NEW.suggestion_id;

    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to update suggestion rating when feedback is added
CREATE TRIGGER update_suggestion_rating_trigger
    AFTER INSERT ON ai_suggestion_feedback
    FOR EACH ROW EXECUTE FUNCTION update_suggestion_rating();

-- Function to clean up expired context cache entries
CREATE OR REPLACE FUNCTION cleanup_expired_context_cache()
RETURNS void AS $$
BEGIN
    DELETE FROM ai_context_cache
    WHERE expires_at < NOW();
END;
$$ language 'plpgsql';

-- ========================================
-- Initial Data
-- ========================================

-- Insert initial model performance entries
INSERT INTO ai_model_performance (model_name, model_version, request_type)
VALUES
    ('gemini-1.5-flash', '1.0.0', 'query'),
    ('gemini-1.5-flash', '1.0.0', 'recommendations'),
    ('gemini-1.5-pro', '1.0.0', 'query'),
    ('gemini-1.5-pro', '1.0.0', 'recommendations')
ON CONFLICT (model_name, model_version, request_type) DO NOTHING;

-- ========================================
-- Comments
-- ========================================

COMMENT ON TABLE ai_conversations IS 'Stores conversations between users and the AI trip advisor';
COMMENT ON TABLE ai_suggestions IS 'Stores AI-generated recommendations and suggestions';
COMMENT ON TABLE ai_suggestion_feedback IS 'Stores user feedback on AI suggestions';
COMMENT ON TABLE ai_query_analytics IS 'Analytics for AI queries and performance';
COMMENT ON TABLE ai_model_performance IS 'Tracks AI model performance metrics';
COMMENT ON TABLE ai_context_cache IS 'Caches AI context data for performance optimization';

COMMENT ON COLUMN ai_conversations.query_intent IS 'The detected intent of the user query';
COMMENT ON COLUMN ai_conversations.response_time_ms IS 'Time taken to generate AI response in milliseconds';
COMMENT ON COLUMN ai_conversations.tokens_used IS 'Number of tokens used in the AI response';
COMMENT ON COLUMN ai_suggestions.relevance_score IS 'AI-determined relevance score (0.0 to 1.0)';
COMMENT ON COLUMN ai_suggestions.source_data IS 'Raw data source information used to generate suggestion';
COMMENT ON COLUMN ai_query_analytics.query_hash IS 'Hash of the query for identifying duplicate queries';
COMMENT ON COLUMN ai_query_analytics.cache_hit IS 'Whether the response was served from cache';
COMMENT ON COLUMN ai_context_cache.context_hash IS 'Hash of the context data for cache lookup';
COMMENT ON COLUMN ai_context_cache.expires_at IS 'Expiration time for cache entry';