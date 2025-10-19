import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

import { AiTripAdvisorService } from './ai-trip-advisor.service';
import {
  AIQueryRequest,
  AIQueryResponse,
  AIConversationRequest,
  AIConversationResponse,
  AIRecommendationRequest,
  AIRecommendationResponse,
} from '../../interfaces';

@ApiTags('AI Trip Advisor')
@Controller('ai')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AiTripAdvisorController {
  constructor(private readonly aiTripAdvisorService: AiTripAdvisorService) {}

  @Post('query')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get AI-powered travel advice',
    description: 'Query the AI trip advisor for budget-aware and context-aware travel recommendations'
  })
  @ApiResponse({
    status: 200,
    description: 'AI recommendations returned successfully',
    type: AIQueryResponse
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request parameters'
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized'
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - User is not a trip member'
  })
  @ApiResponse({
    status: 429,
    description: 'Too many requests - Rate limit exceeded'
  })
  async queryAI(
    @Body(ValidationPipe) queryRequest: AIQueryRequest,
    @Request() req: any,
  ): Promise<AIQueryResponse> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.processQuery(queryRequest, userId);
  }

  @Post('recommendations')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get personalized recommendations',
    description: 'Get AI-generated recommendations based on trip context and user preferences'
  })
  @ApiResponse({
    status: 200,
    description: 'Recommendations generated successfully',
    type: AIRecommendationResponse
  })
  async getRecommendations(
    @Body(ValidationPipe) recommendationRequest: AIRecommendationRequest,
    @Request() req: any,
  ): Promise<AIRecommendationResponse> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.getRecommendations(recommendationRequest, userId);
  }

  @Get('conversations/:tripId')
  @ApiOperation({
    summary: 'Get AI conversation history',
    description: 'Retrieve the history of AI conversations for a specific trip'
  })
  @ApiResponse({
    status: 200,
    description: 'Conversation history retrieved successfully',
    type: [AIConversationResponse]
  })
  async getConversations(
    @Param('tripId') tripId: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
    @Request() req: any,
  ): Promise<AIConversationResponse[]> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.getConversations(tripId, userId, { limit, offset });
  }

  @Post('conversations')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Save AI conversation',
    description: 'Save a conversation with the AI for future reference'
  })
  @ApiResponse({
    status: 201,
    description: 'Conversation saved successfully',
    type: AIConversationResponse
  })
  async saveConversation(
    @Body(ValidationPipe) conversationRequest: AIConversationRequest,
    @Request() req: any,
  ): Promise<AIConversationResponse> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.saveConversation(conversationRequest, userId);
  }

  @Get('suggestions/:tripId')
  @ApiOperation({
    summary: 'Get cached AI suggestions',
    description: 'Retrieve previously generated AI suggestions for a trip'
  })
  @ApiResponse({
    status: 200,
    description: 'Suggestions retrieved successfully',
    type: AIRecommendationResponse
  })
  async getCachedSuggestions(
    @Param('tripId') tripId: string,
    @Query('category') category?: string,
    @Request() req: any,
  ): Promise<AIRecommendationResponse> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.getCachedSuggestions(tripId, userId, category);
  }

  @Post('feedback/:suggestionId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Submit feedback on AI suggestion',
    description: 'Provide feedback on AI suggestions to improve future recommendations'
  })
  @ApiResponse({
    status: 200,
    description: 'Feedback submitted successfully'
  })
  async submitFeedback(
    @Param('suggestionId') suggestionId: string,
    @Body() feedback: {
      rating: number;
      comment?: string;
      helpful: boolean;
    },
    @Request() req: any,
  ): Promise<{ message: string }> {
    const userId = req.user.sub;
    return this.aiTripAdvisorService.submitFeedback(suggestionId, feedback, userId);
  }

  @Get('health')
  @ApiOperation({
    summary: 'AI Service Health Check',
    description: 'Check the health and availability of AI services'
  })
  @ApiResponse({
    status: 200,
    description: 'AI services are healthy'
  })
  async healthCheck(): Promise<{
    status: string;
    services: {
      gemini: boolean;
      external_apis: boolean;
      cache: boolean;
    };
    timestamp: string;
  }> {
    return this.aiTripAdvisorService.healthCheck();
  }
}