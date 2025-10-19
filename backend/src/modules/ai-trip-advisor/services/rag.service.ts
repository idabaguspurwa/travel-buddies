import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from '../../../config/database.service';
import { TripWithDetails, Idea, Expense, ItineraryItem, Profile } from '../../../interfaces';

interface RAGContext {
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
  tripPhase: 'planning' | 'active' | 'completed';
}

interface ContextOptions {
  remaining_budget?: number;
  current_location?: string;
  preferences?: string[];
  include_history?: boolean;
  include_expenses?: boolean;
}

@Injectable()
export class RagService {
  private readonly logger = new Logger(RagService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async buildContext(tripId: string, userId: string, options: ContextOptions = {}): Promise<RAGContext> {
    try {
      // Get comprehensive trip data
      const tripDetails = await this.getTripDetails(tripId);

      // Build budget summary
      const budgetSummary = this.buildBudgetSummary(tripDetails);

      // Extract user preferences from ideas, votes, and profile
      const userPreferences = await this.extractUserPreferences(tripId, userId);

      // Analyze spending patterns
      const spendingPatterns = this.analyzeSpendingPatterns(tripDetails);

      // Determine popular categories
      const popularCategories = this.getPopularCategories(tripDetails);

      // Determine trip phase
      const tripPhase = this.determineTripPhase(tripDetails);

      const context: RAGContext = {
        tripDetails,
        budgetSummary,
        userPreferences,
        existingIdeas: tripDetails.ideas || [],
        expenses: tripDetails.expenses || [],
        itineraryItems: tripDetails.itinerary_items || [],
        memberProfiles: (tripDetails.trip_members || []).map(member => member.profiles),
        spendingPatterns,
        popularCategories,
        tripPhase,
      };

      // Apply custom options
      if (options.remaining_budget) {
        context.budgetSummary.amount_remaining = options.remaining_budget;
      }

      if (options.preferences) {
        context.userPreferences = [...context.userPreferences, ...options.preferences];
      }

      if (!options.include_expenses) {
        context.expenses = [];
      }

      if (!options.include_history) {
        context.existingIdeas = [];
        context.itineraryItems = [];
      }

      this.logger.log(`Built RAG context for trip ${tripId} with ${context.userPreferences.length} preferences`);

      return context;
    } catch (error) {
      this.logger.error(`Error building RAG context: ${error.message}`, error.stack);
      throw error;
    }
  }

  async enrichQueryContext(
    tripId: string,
    userId: string,
    query: string,
    options: ContextOptions = {}
  ): Promise<{
    context: RAGContext;
    queryIntent: string;
    suggestedCategories: string[];
    budgetConstraints: {
      max_suggestion_cost: number;
      recommended_spend_range: [number, number];
    };
  }> {
    const context = await this.buildContext(tripId, userId, options);

    // Analyze query intent
    const queryIntent = this.analyzeQueryIntent(query);

    // Suggest relevant categories based on query
    const suggestedCategories = this.suggestCategoriesFromQuery(query, context);

    // Calculate budget constraints for suggestions
    const budgetConstraints = this.calculateBudgetConstraints(context, queryIntent);

    return {
      context,
      queryIntent,
      suggestedCategories,
      budgetConstraints,
    };
  }

  async findSimilarIdeas(tripId: string, query: string, limit: number = 5): Promise<Idea[]> {
    try {
      const tripDetails = await this.getTripDetails(tripId);
      const ideas = tripDetails.ideas || [];

      // Simple keyword-based similarity (in production, use vector embeddings)
      const queryKeywords = this.extractKeywords(query.toLowerCase());

      const scoredIdeas = ideas.map(idea => {
        const ideaText = `${idea.title} ${idea.description || ''} ${idea.category || ''}`.toLowerCase();
        const ideaKeywords = this.extractKeywords(ideaText);

        const score = this.calculateSimilarityScore(queryKeywords, ideaKeywords);

        return { ...idea, similarityScore: score };
      });

      return scoredIdeas
        .filter(idea => idea.similarityScore > 0.2)
        .sort((a, b) => b.similarityScore - a.similarityScore)
        .slice(0, limit);
    } catch (error) {
      this.logger.error(`Error finding similar ideas: ${error.message}`, error.stack);
      return [];
    }
  }

  async getTrendingActivities(tripId: string, userId: string): Promise<string[]> {
    try {
      const context = await this.buildContext(tripId, userId);

      // Analyze successful activities from similar trips (simplified)
      const activities = context.existingIdeas
        .filter(idea => idea.category === 'activities' && idea.status === 'approved')
        .map(idea => idea.title);

      // Add popular categories as general activities
      const popularActivities = context.popularCategories
        .filter(cat => cat !== 'other')
        .map(cat => `${cat.charAt(0).toUpperCase() + cat.slice(1)} activities`);

      return [...new Set([...activities, ...popularActivities])].slice(0, 10);
    } catch (error) {
      this.logger.error(`Error getting trending activities: ${error.message}`, error.stack);
      return ['Sightseeing', 'Local cuisine', 'Cultural experiences', 'Outdoor activities'];
    }
  }

  private async getTripDetails(tripId: string): Promise<TripWithDetails> {
    const { data, error } = await this.databaseService.getClient()
      .from('trips')
      .select(`
        *,
        trip_members(
          user_id,
          role,
          profiles(*)
        ),
        ideas(
          *,
          profiles(*),
          votes(*)
        ),
        itinerary_items(
          *,
          profiles(*)
        ),
        expenses(
          *,
          profiles(*),
          expense_splits(
            *,
            profiles(*)
          )
        )
      `)
      .eq('id', tripId)
      .single();

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    return data;
  }

  private buildBudgetSummary(trip: TripWithDetails): RAGContext['budgetSummary'] {
    const totalExpenses = (trip.expenses || []).reduce((sum, expense) => sum + expense.amount, 0);
    const memberCount = trip.trip_members?.length || 1;
    const amountRemaining = trip.total_budget - totalExpenses;
    const averageSpentPerPerson = memberCount > 0 ? totalExpenses / memberCount : 0;

    return {
      total_budget: trip.total_budget,
      total_spent: totalExpenses,
      amount_remaining: amountRemaining,
      member_count: memberCount,
      average_spent_per_person: averageSpentPerPerson,
    };
  }

  private async extractUserPreferences(tripId: string, userId: string): Promise<string[]> {
    const preferences: string[] = [];

    try {
      // Get user's created ideas
      const { data: userIdeas } = await this.databaseService.getClient()
        .from('ideas')
        .select('title, description, category')
        .eq('trip_id', tripId)
        .eq('created_by', userId);

      if (userIdeas) {
        userIdeas.forEach(idea => {
          if (idea.title) preferences.push(idea.title);
          if (idea.description) preferences.push(idea.description);
          if (idea.category) preferences.push(idea.category);
        });
      }

      // Get user's votes to understand preferences
      const { data: userVotes } = await this.databaseService.getClient()
        .from('votes')
        .select(`
          vote_type,
          ideas(
            title,
            description,
            category
          )
        `)
        .eq('user_id', userId);

      if (userVotes) {
        userVotes
          .filter(vote => vote.vote_type === 1) // Upvotes
          .forEach(vote => {
            if (vote.ideas) {
              if (vote.ideas.title) preferences.push(vote.ideas.title);
              if (vote.ideas.description) preferences.push(vote.ideas.description);
              if (vote.ideas.category) preferences.push(vote.ideas.category);
            }
          });
      }

      // Get user profile information
      const { data: profile } = await this.databaseService.getClient()
        .from('profiles')
        .select('full_name')
        .eq('id', userId)
        .single();

      if (profile?.full_name) {
        preferences.push(profile.full_name);
      }

      // Extract keywords from preferences
      return this.extractKeywords(preferences.join(' '));
    } catch (error) {
      this.logger.error(`Error extracting user preferences: ${error.message}`, error.stack);
      return [];
    }
  }

  private analyzeSpendingPatterns(trip: TripWithDetails): RAGContext['spendingPatterns'] {
    const expenses = trip.expenses || [];
    const memberCount = trip.trip_members?.length || 1;

    // Spending by category
    const byCategory: Record<string, number> = {};
    expenses.forEach(expense => {
      byCategory[expense.category] = (byCategory[expense.category] || 0) + expense.amount;
    });

    // Spending by member
    const byMember: Record<string, number> = {};
    expenses.forEach(expense => {
      byMember[expense.paid_by] = (byMember[expense.paid_by] || 0) + expense.amount;
    });

    // Daily average
    const tripDuration = this.calculateTripDuration(trip);
    const dailyAverage = expenses.reduce((sum, exp) => sum + exp.amount, 0) / Math.max(tripDuration, 1);

    return {
      by_category: byCategory,
      by_member: byMember,
      daily_average: dailyAverage,
    };
  }

  private getPopularCategories(trip: TripWithDetails): string[] {
    const categoryCount: Record<string, number> = {};

    // Count ideas by category
    (trip.ideas || []).forEach(idea => {
      if (idea.category) {
        categoryCount[idea.category] = (categoryCount[idea.category] || 0) + 1;
      }
    });

    // Count expenses by category
    (trip.expenses || []).forEach(expense => {
      categoryCount[expense.category] = (categoryCount[expense.category] || 0) + 1;
    });

    // Sort by popularity and return top categories
    return Object.entries(categoryCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([category]) => category);
  }

  private determineTripPhase(trip: TripWithDetails): 'planning' | 'active' | 'completed' {
    const now = new Date();
    const startDate = new Date(trip.start_date);
    const endDate = new Date(trip.end_date);

    if (now < startDate) return 'planning';
    if (now > endDate) return 'completed';
    return 'active';
  }

  private analyzeQueryIntent(query: string): string {
    const queryLower = query.toLowerCase();

    if (queryLower.includes('food') || queryLower.includes('eat') || queryLower.includes('restaurant')) {
      return 'dining';
    }
    if (queryLower.includes('hotel') || queryLower.includes('stay') || queryLower.includes('accommodation')) {
      return 'accommodation';
    }
    if (queryLower.includes('transport') || queryLower.includes('travel') || queryLower.includes('get around')) {
      return 'transportation';
    }
    if (queryLower.includes('activity') || queryLower.includes('do') || queryLower.includes('see')) {
      return 'activities';
    }
    if (queryLower.includes('buy') || queryLower.includes('shop') || queryLower.includes('shopping')) {
      return 'shopping';
    }
    if (queryLower.includes('budget') || queryLower.includes('cost') || queryLower.includes('money')) {
      return 'budget';
    }

    return 'general';
  }

  private suggestCategoriesFromQuery(query: string, context: RAGContext): string[] {
    const intent = this.analyzeQueryIntent(query);
    const categories: string[] = [];

    if (intent === 'dining') categories.push('food');
    if (intent === 'accommodation') categories.push('accommodation');
    if (intent === 'transportation') categories.push('transportation');
    if (intent === 'activities') categories.push('activities');
    if (intent === 'shopping') categories.push('shopping');

    // Add popular categories if no specific intent
    if (categories.length === 0) {
      categories.push(...context.popularCategories.slice(0, 3));
    }

    return categories.length > 0 ? categories : ['activities', 'food'];
  }

  private calculateBudgetConstraints(context: RAGContext, queryIntent: string): RAGContext['budgetConstraints'] {
    const { budgetSummary, spendingPatterns } = context;
    const remaining = budgetSummary.amount_remaining;

    // Calculate maximum suggestion cost (25% of remaining budget)
    const maxSuggestionCost = Math.max(0, remaining * 0.25);

    // Calculate recommended spend range based on trip duration and daily average
    const tripDuration = this.calculateTripDuration(context.tripDetails);
    const dailySuggestionBudget = remaining / Math.max(tripDuration, 1);

    const minSuggestion = dailySuggestionBudget * 0.1;
    const maxSuggestion = Math.min(dailySuggestionBudget * 0.5, maxSuggestionCost);

    return {
      max_suggestion_cost: Math.round(maxSuggestionCost),
      recommended_spend_range: [Math.round(minSuggestion), Math.round(maxSuggestion)],
    };
  }

  private extractKeywords(text: string): string[] {
    // Simple keyword extraction (in production, use NLP library)
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their']);

    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !stopWords.has(word))
      .slice(0, 20); // Limit to top 20 keywords
  }

  private calculateSimilarityScore(queryKeywords: string[], ideaKeywords: string[]): number {
    if (queryKeywords.length === 0 || ideaKeywords.length === 0) return 0;

    const intersection = queryKeywords.filter(keyword => ideaKeywords.includes(keyword));
    const union = [...new Set([...queryKeywords, ...ideaKeywords])];

    return intersection.length / union.length; // Jaccard similarity
  }

  private calculateTripDuration(trip: TripWithDetails): number {
    const startDate = new Date(trip.start_date);
    const endDate = new Date(trip.end_date);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
}