import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { DatabaseService } from '../../config/database.service';
import {
  AIQueryRequest,
  AIQueryResponse,
  AIRecommendationRequest,
  AIRecommendationResponse,
  AIConversationRequest,
  AIConversationResponse,
  AIRecommendation,
  TripWithDetails,
  Idea,
  Expense,
  Profile,
} from '../../interfaces';

import { GeminiAiService } from './services/gemini-ai.service';
import { RagService } from './services/rag.service';
import { ExternalDataService } from './services/external-data.service';
import { CacheService } from './services/cache.service';

@Injectable()
export class AiTripAdvisorService {
  private readonly logger = new Logger(AiTripAdvisorService.name);

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly geminiAiService: GeminiAiService,
    private readonly ragService: RagService,
    private readonly externalDataService: ExternalDataService,
    private readonly cacheService: CacheService,
    private readonly configService: ConfigService,
  ) {}

  async processQuery(queryRequest: AIQueryRequest, userId: string): Promise<AIQueryResponse> {
    try {
      // Validate user has access to the trip
      const trip = await this.validateTripAccess(queryRequest.trip_id, userId);

      // Build RAG context
      const ragContext = await this.ragService.buildContext(queryRequest.trip_id, userId, queryRequest.context);

      // Get real-time external data if needed
      const externalData = await this.externalDataService.enrichContext(trip, ragContext);

      // Generate AI response
      const aiResponse = await this.geminiAiService.generateResponse(
        queryRequest.query,
        { ...ragContext, ...externalData },
        trip
      );

      // Save conversation for future reference
      await this.saveConversation({
        trip_id: queryRequest.trip_id,
        user_query: queryRequest.query,
        ai_response: JSON.stringify(aiResponse.recommendations),
        context_used: JSON.stringify(ragContext),
      }, userId);

      // Cache popular queries
      if (this.isPopularQuery(queryRequest.query)) {
        await this.cacheService.cacheQueryResult(queryRequest, aiResponse);
      }

      return aiResponse;
    } catch (error) {
      this.logger.error(`Error processing AI query: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to process AI query');
    }
  }

  async getRecommendations(
    recommendationRequest: AIRecommendationRequest,
    userId: string,
  ): Promise<AIRecommendationResponse> {
    try {
      // Validate user has access to the trip
      const trip = await this.validateTripAccess(recommendationRequest.trip_id, userId);

      // Check cache first
      const cachedRecommendations = await this.cacheService.getCachedRecommendations(
        recommendationRequest.trip_id,
        recommendationRequest.category
      );

      if (cachedRecommendations) {
        this.logger.log(`Returning cached recommendations for trip ${recommendationRequest.trip_id}`);
        return cachedRecommendations;
      }

      // Build comprehensive context
      const ragContext = await this.ragService.buildContext(recommendationRequest.trip_id, userId);

      // Get external data based on category
      const externalData = await this.externalDataService.getCategorySpecificData(
        trip,
        recommendationRequest.category,
        ragContext
      );

      // Generate category-specific recommendations
      const recommendations = await this.geminiAiService.generateCategoryRecommendations(
        recommendationRequest.category,
        { ...ragContext, ...externalData },
        trip
      );

      const response: AIRecommendationResponse = {
        trip_id: recommendationRequest.trip_id,
        category: recommendationRequest.category,
        recommendations,
        context_used: {
          budget_remaining: ragContext.budgetSummary?.amount_remaining || 0,
          trip_location: trip.destination,
          member_preferences: ragContext.userPreferences || [],
          trip_duration: this.calculateTripDuration(trip),
        },
        generated_at: new Date().toISOString(),
      };

      // Cache the recommendations
      await this.cacheService.cacheRecommendations(recommendationRequest.trip_id, response);

      return response;
    } catch (error) {
      this.logger.error(`Error generating recommendations: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to generate recommendations');
    }
  }

  async getConversations(
    tripId: string,
    userId: string,
    options: { limit?: number; offset?: number } = {},
  ): Promise<AIConversationResponse[]> {
    try {
      await this.validateTripAccess(tripId, userId);

      const { limit = 50, offset = 0 } = options;

      const { data, error } = await this.databaseService.getClient()
        .from('ai_conversations')
        .select('*')
        .eq('trip_id', tripId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      this.logger.error(`Error retrieving conversations: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to retrieve conversations');
    }
  }

  async saveConversation(
    conversationRequest: AIConversationRequest,
    userId: string,
  ): Promise<AIConversationResponse> {
    try {
      await this.validateTripAccess(conversationRequest.trip_id, userId);

      const conversationData = {
        trip_id: conversationRequest.trip_id,
        user_id: userId,
        user_query: conversationRequest.user_query,
        ai_response: conversationRequest.ai_response,
        context_used: conversationRequest.context_used || null,
        created_at: new Date().toISOString(),
      };

      const { data, error } = await this.databaseService.getClient()
        .from('ai_conversations')
        .insert(conversationData)
        .select()
        .single();

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return data;
    } catch (error) {
      this.logger.error(`Error saving conversation: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to save conversation');
    }
  }

  async getCachedSuggestions(
    tripId: string,
    userId: string,
    category?: string,
  ): Promise<AIRecommendationResponse> {
    try {
      await this.validateTripAccess(tripId, userId);

      return this.cacheService.getCachedRecommendations(tripId, category);
    } catch (error) {
      this.logger.error(`Error retrieving cached suggestions: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to retrieve cached suggestions');
    }
  }

  async submitFeedback(
    suggestionId: string,
    feedback: { rating: number; comment?: string; helpful: boolean },
    userId: string,
  ): Promise<{ message: string }> {
    try {
      const feedbackData = {
        suggestion_id: suggestionId,
        user_id: userId,
        rating: feedback.rating,
        comment: feedback.comment || null,
        helpful: feedback.helpful,
        created_at: new Date().toISOString(),
      };

      const { error } = await this.databaseService.getClient()
        .from('ai_suggestion_feedback')
        .insert(feedbackData);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      // Update suggestion's average rating
      await this.updateSuggestionRating(suggestionId);

      return { message: 'Feedback submitted successfully' };
    } catch (error) {
      this.logger.error(`Error submitting feedback: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to submit feedback');
    }
  }

  async healthCheck(): Promise<{
    status: string;
    services: {
      gemini: boolean;
      external_apis: boolean;
      cache: boolean;
    };
    timestamp: string;
  }> {
    const healthStatus = {
      status: 'healthy',
      services: {
        gemini: await this.geminiAiService.isHealthy(),
        external_apis: await this.externalDataService.isHealthy(),
        cache: await this.cacheService.isHealthy(),
      },
      timestamp: new Date().toISOString(),
    };

    // If any service is unhealthy, set overall status to degraded
    const unhealthyServices = Object.values(healthStatus.services).filter(status => !status);
    if (unhealthyServices.length > 0) {
      healthStatus.status = 'degraded';
    }

    return healthStatus;
  }

  private async validateTripAccess(tripId: string, userId: string): Promise<TripWithDetails> {
    const trip = await this.databaseService.getTripById(tripId);

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    const isMember = await this.databaseService.getClient()
      .from('trip_members')
      .select('id')
      .eq('trip_id', tripId)
      .eq('user_id', userId)
      .single();

    if (!isMember.data) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Get full trip details for context
    const tripDetails = await this.getTripDetails(tripId);
    return tripDetails;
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

  private isPopularQuery(query: string): boolean {
    const popularPatterns = [
      /what to do/i,
      /where to eat/i,
      /best restaurants/i,
      /activities/i,
      /attractions/i,
      /things to see/i,
      /places to visit/i,
    ];

    return popularPatterns.some(pattern => pattern.test(query));
  }

  private calculateTripDuration(trip: TripWithDetails): number {
    const startDate = new Date(trip.start_date);
    const endDate = new Date(trip.end_date);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }

  private async updateSuggestionRating(suggestionId: string): Promise<void> {
    const { data: feedbackData } = await this.databaseService.getClient()
      .from('ai_suggestion_feedback')
      .select('rating')
      .eq('suggestion_id', suggestionId);

    if (!feedbackData || feedbackData.length === 0) return;

    const averageRating = feedbackData.reduce((sum, feedback) => sum + feedback.rating, 0) / feedbackData.length;

    await this.databaseService.getClient()
      .from('ai_suggestions')
      .update({ average_rating: averageRating, feedback_count: feedbackData.length })
      .eq('id', suggestionId);
  }
}