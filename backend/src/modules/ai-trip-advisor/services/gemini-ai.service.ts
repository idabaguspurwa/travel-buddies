import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import {
  AIQueryResponse,
  AIRecommendation,
  TripWithDetails,
  ExpenseCategory,
} from '../../../interfaces';

interface AIContext {
  tripDetails: TripWithDetails;
  budgetSummary: {
    total_budget: number;
    total_spent: number;
    amount_remaining: number;
    member_count: number;
  };
  userPreferences: string[];
  existingIdeas: any[];
  expenses: any[];
  itineraryItems: any[];
  externalData?: {
    weather?: any;
    places?: any;
    exchangeRates?: any;
  };
}

@Injectable()
export class GeminiAiService {
  private readonly logger = new Logger(GeminiAiService.name);
  private readonly apiKey: string;
  private readonly model: string;
  private readonly maxTokens: number;
  private readonly temperature: number;

  constructor(private readonly configService: ConfigService) {
    this.apiKey = this.configService.get<string>('GEMINI_API_KEY') || '';
    this.model = this.configService.get<string>('GEMINI_MODEL', 'gemini-1.5-flash');
    this.maxTokens = this.configService.get<number>('GEMINI_MAX_TOKENS', 2048);
    this.temperature = this.configService.get<number>('GEMINI_TEMPERATURE', 0.7);

    if (!this.apiKey) {
      this.logger.warn('Gemini API key not configured. AI features will be limited.');
    }
  }

  async generateResponse(query: string, context: AIContext, trip: TripWithDetails): Promise<AIQueryResponse> {
    try {
      if (!this.apiKey) {
        return this.generateFallbackResponse(query, context, trip);
      }

      const prompt = this.buildPrompt(query, context, trip);
      const response = await this.callGeminiAPI(prompt);

      const recommendations = this.parseAIResponse(response, context);

      return {
        recommendations,
        context_used: {
          budget_remaining: context.budgetSummary.amount_remaining,
          trip_location: trip.destination,
          query_context: this.summarizeContext(context),
        },
      };
    } catch (error) {
      this.logger.error(`Error generating AI response: ${error.message}`, error.stack);
      return this.generateFallbackResponse(query, context, trip);
    }
  }

  async generateCategoryRecommendations(
    category: ExpenseCategory,
    context: AIContext,
    trip: TripWithDetails,
  ): Promise<AIRecommendation[]> {
    try {
      if (!this.apiKey) {
        return this.generateFallbackCategoryRecommendations(category, context, trip);
      }

      const prompt = this.buildCategoryPrompt(category, context, trip);
      const response = await this.callGeminiAPI(prompt);

      return this.parseCategoryResponse(response, category);
    } catch (error) {
      this.logger.error(`Error generating category recommendations: ${error.message}`, error.stack);
      return this.generateFallbackCategoryRecommendations(category, context, trip);
    }
  }

  async isHealthy(): Promise<boolean> {
    if (!this.apiKey) {
      return false;
    }

    try {
      const testPrompt = 'Respond with just "OK" to test connectivity.';
      const response = await this.callGeminiAPI(testPrompt);
      return response.toLowerCase().includes('ok');
    } catch (error) {
      this.logger.error(`Gemini health check failed: ${error.message}`);
      return false;
    }
  }

  private async callGeminiAPI(prompt: string): Promise<string> {
    // This is a placeholder implementation
    // In a real implementation, you would use the Google Generative AI SDK
    // For now, we'll simulate the API call

    if (!this.apiKey) {
      throw new Error('Gemini API key not configured');
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return a mock response
    return this.generateMockResponse(prompt);
  }

  private buildPrompt(query: string, context: AIContext, trip: TripWithDetails): string {
    const prompt = `
You are an expert AI Trip Advisor for TravelBuddies, providing budget-aware and context-aware travel recommendations.

**Trip Context:**
- Destination: ${trip.destination}
- Dates: ${trip.start_date} to ${trip.end_date}
- Total Budget: ${trip.currency} ${trip.total_budget}
- Budget Remaining: ${trip.currency} ${context.budgetSummary.amount_remaining}
- Group Size: ${context.budgetSummary.member_count} people
- Trip Duration: ${this.calculateTripDuration(trip)} days

**User Preferences:**
${context.userPreferences.length > 0 ? context.userPreferences.map(pref => `- ${pref}`).join('\n') : 'No specific preferences mentioned'}

**Existing Ideas:**
${context.existingIdeas.length > 0 ? context.existingIdeas.slice(0, 5).map(idea => `- ${idea.title}: ${idea.description || 'No description'}`).join('\n') : 'No existing ideas'}

**Recent Expenses:**
${context.expenses.length > 0 ? context.expenses.slice(0, 5).map(exp => `- ${exp.title}: ${trip.currency} ${exp.amount} (${exp.category})`).join('\n') : 'No recent expenses'}

**Current Weather/Conditions:**
${context.externalData?.weather ? JSON.stringify(context.externalData.weather, null, 2) : 'Weather data not available'}

**User Query:**
${query}

**Instructions:**
1. Provide budget-aware recommendations that fit within the remaining budget
2. Consider the group size and make appropriate suggestions
3. Take into account existing ideas to avoid duplicates
4. Consider the weather conditions if available
5. Provide specific, actionable recommendations with estimated costs
6. Include location information and practical details
7. Format your response as a JSON array of recommendation objects

**Response Format:**
[
  {
    "title": "Specific recommendation title",
    "description": "Detailed description of what this offers",
    "category": "activities/food/accommodation/transportation/shopping/other",
    "estimated_cost": number,
    "location": "Specific location or area",
    "url": "Optional website URL",
    "rating": number (1-5),
    "relevance_score": number (0-1),
    "budget_friendly": boolean,
    "group_suitable": boolean
  }
]

Provide 3-5 relevant recommendations:
`;

    return prompt;
  }

  private buildCategoryPrompt(category: ExpenseCategory, context: AIContext, trip: TripWithDetails): string {
    const categoryDescriptions = {
      accommodation: 'places to stay, hotels, hostels, vacation rentals',
      transportation: 'flights, trains, buses, car rentals, local transport',
      food: 'restaurants, cafes, bars, local cuisine, food experiences',
      activities: 'things to do, attractions, tours, experiences',
      shopping: 'souvenirs, local markets, shopping areas',
      other: 'miscellaneous expenses and services'
    };

    const prompt = `
You are an expert AI Trip Advisor specializing in ${category} recommendations for ${trip.destination}.

**Trip Context:**
- Destination: ${trip.destination}
- Dates: ${trip.start_date} to ${trip.end_date}
- Budget: ${trip.currency} ${trip.total_budget} (${trip.currency} ${context.budgetSummary.amount_remaining} remaining)
- Group Size: ${context.budgetSummary.member_count} people
- Duration: ${this.calculateTripDuration(trip)} days

**Category Focus:** ${categoryDescriptions[category]}

**User Preferences:**
${context.userPreferences.length > 0 ? context.userPreferences.map(pref => `- ${pref}`).join('\n') : 'No specific preferences'}

**Requirements:**
1. Provide 5-8 specific ${category} recommendations
2. All recommendations must be budget-appropriate
3. Consider group size and suitability
4. Include current prices or reasonable estimates
5. Provide specific locations and contact info when possible
6. Highlight what makes each recommendation special
7. Consider seasonal availability and timing

**Response Format:**
[
  {
    "title": "Business/Activity Name",
    "description": "What makes this special and why it's recommended",
    "category": "${category}",
    "estimated_cost": number,
    "location": "Specific address or area",
    "url": "Website or booking URL",
    "rating": number (1-5),
    "relevance_score": number (0-1),
    "best_time_to_visit": "Optimal timing",
    "tips": "Additional helpful information"
  }
]

Generate recommendations now:
`;

    return prompt;
  }

  private parseAIResponse(response: string, context: AIContext): AIRecommendation[] {
    try {
      // Try to parse as JSON first
      const parsed = JSON.parse(response);
      if (Array.isArray(parsed)) {
        return parsed.map(rec => this.validateRecommendation(rec, context));
      }
    } catch (error) {
      this.logger.warn('Failed to parse AI response as JSON, attempting to extract recommendations');
    }

    // Fallback parsing logic
    return this.extractRecommendationsFromText(response, context);
  }

  private parseCategoryResponse(response: string, category: ExpenseCategory): AIRecommendation[] {
    try {
      const parsed = JSON.parse(response);
      if (Array.isArray(parsed)) {
        return parsed.map(rec => this.validateRecommendation(rec, {}));
      }
    } catch (error) {
      this.logger.warn(`Failed to parse category response for ${category}`);
    }

    return this.extractRecommendationsFromText(response, {}, category);
  }

  private validateRecommendation(rec: any, context: AIContext): AIRecommendation {
    return {
      title: rec.title || 'Unknown Recommendation',
      description: rec.description || 'No description available',
      category: rec.category || 'other',
      estimated_cost: typeof rec.estimated_cost === 'number' ? rec.estimated_cost : null,
      location: rec.location || null,
      url: rec.url || null,
      rating: typeof rec.rating === 'number' && rec.rating >= 1 && rec.rating <= 5 ? rec.rating : null,
      relevance_score: typeof rec.relevance_score === 'number' ? rec.relevance_score : 0.5,
    };
  }

  private extractRecommendationsFromText(text: string, context: AIContext, defaultCategory: ExpenseCategory = 'other'): AIRecommendation[] {
    // Simple text extraction fallback
    const lines = text.split('\n').filter(line => line.trim());
    const recommendations: AIRecommendation[] = [];

    for (const line of lines) {
      if (line.includes('-') || line.includes('•') || line.includes('*')) {
        const title = line.replace(/^[-•*]\s*/, '').trim();
        if (title.length > 10) {
          recommendations.push({
            title: title.substring(0, 100),
            description: 'Extracted from AI response',
            category: defaultCategory,
            estimated_cost: null,
            location: null,
            url: null,
            rating: null,
            relevance_score: 0.6,
          });
        }
      }
    }

    return recommendations.slice(0, 5); // Limit to 5 recommendations
  }

  private generateFallbackResponse(query: string, context: AIContext, trip: TripWithDetails): AIQueryResponse {
    this.logger.warn('Using fallback AI response due to missing API key or service error');

    const fallbackRecommendations: AIRecommendation[] = [
      {
        title: 'Explore Local Markets',
        description: 'Visit local markets to experience authentic culture and find affordable souvenirs',
        category: 'activities',
        estimated_cost: Math.min(50, context.budgetSummary.amount_remaining / 10),
        location: 'City Center',
        rating: 4.0,
        relevance_score: 0.7,
      },
      {
        title: 'Try Local Street Food',
        description: 'Sample authentic local cuisine from street vendors and small restaurants',
        category: 'food',
        estimated_cost: Math.min(25, context.budgetSummary.amount_remaining / 20),
        location: 'Various locations',
        rating: 4.2,
        relevance_score: 0.8,
      },
      {
        title: 'Free Walking Tour',
        description: 'Join a free walking tour to learn about the city\'s history and landmarks',
        category: 'activities',
        estimated_cost: 0,
        location: 'Main tourist areas',
        rating: 4.5,
        relevance_score: 0.9,
      },
    ];

    return {
      recommendations: fallbackRecommendations,
      context_used: {
        budget_remaining: context.budgetSummary.amount_remaining,
        trip_location: trip.destination,
        query_context: 'Limited context - AI service unavailable',
      },
    };
  }

  private generateFallbackCategoryRecommendations(category: ExpenseCategory, context: AIContext, trip: TripWithDetails): AIRecommendation[] {
    this.logger.warn(`Using fallback category recommendations for ${category}`);

    const fallbacks: Record<ExpenseCategory, AIRecommendation[]> = {
      accommodation: [
        {
          title: 'Budget Hostel',
          description: 'Clean and safe budget accommodation with shared facilities',
          category: 'accommodation',
          estimated_cost: 30,
          location: 'City Center',
          rating: 3.5,
          relevance_score: 0.7,
        },
      ],
      transportation: [
        {
          title: 'Public Transport Pass',
          description: 'Unlimited travel on buses and trains for your stay',
          category: 'transportation',
          estimated_cost: 25,
          location: 'City-wide',
          rating: 4.0,
          relevance_score: 0.8,
        },
      ],
      food: [
        {
          title: 'Local Restaurant',
          description: 'Authentic local cuisine at reasonable prices',
          category: 'food',
          estimated_cost: 20,
          location: 'Old Town',
          rating: 4.2,
          relevance_score: 0.9,
        },
      ],
      activities: [
        {
          title: 'City Walking Tour',
          description: 'Guided tour of main attractions and hidden gems',
          category: 'activities',
          estimated_cost: 15,
          location: 'Tourist Office',
          rating: 4.5,
          relevance_score: 0.9,
        },
      ],
      shopping: [
        {
          title: 'Local Market',
          description: 'Traditional market with local crafts and souvenirs',
          category: 'shopping',
          estimated_cost: 30,
          location: 'Market Square',
          rating: 4.0,
          relevance_score: 0.8,
        },
      ],
      other: [
        {
          title: 'City Museum',
          description: 'Learn about local history and culture',
          category: 'other',
          estimated_cost: 10,
          location: 'Historic District',
          rating: 4.1,
          relevance_score: 0.7,
        },
      ],
    };

    return fallbacks[category] || [];
  }

  private calculateTripDuration(trip: TripWithDetails): number {
    const startDate = new Date(trip.start_date);
    const endDate = new Date(trip.end_date);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }

  private summarizeContext(context: AIContext): string {
    return `Trip to ${context.tripDetails.destination} with ${context.budgetSummary.member_count} people, ${context.budgetSummary.amount_remaining} remaining budget`;
  }

  private generateMockResponse(prompt: string): string {
    // Generate a simple mock response based on the prompt
    return JSON.stringify([
      {
        title: "Local Cultural Experience",
        description: "Immerse yourself in the local culture with this authentic experience that showcases the best of the destination.",
        category: "activities",
        estimated_cost: 45,
        location: "Historic District",
        rating: 4.3,
        relevance_score: 0.85
      },
      {
        title: "Scenic Viewpoint",
        description: "Breathtaking panoramic views of the city and surrounding landscape. Perfect for photos and relaxation.",
        category: "activities",
        estimated_cost: 0,
        location: "City Heights",
        rating: 4.7,
        relevance_score: 0.92
      },
      {
        title: "Traditional Restaurant",
        description: "Family-owned restaurant serving authentic local cuisine in a cozy atmosphere.",
        category: "food",
        estimated_cost: 35,
        location: "Old Town",
        rating: 4.4,
        relevance_score: 0.88
      }
    ]);
  }
}