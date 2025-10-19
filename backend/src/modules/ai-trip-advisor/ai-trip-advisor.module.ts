import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

import { AiTripAdvisorController } from './ai-trip-advisor.controller';
import { AiTripAdvisorService } from './ai-trip-advisor.service';
import { GeminiAiService } from './services/gemini-ai.service';
import { RagService } from './services/rag.service';
import { ExternalDataService } from './services/external-data.service';
import { CacheService } from './services/cache.service';

@Module({
  imports: [
    ConfigModule,
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 minute
      limit: 20, // 20 AI requests per minute
    }]),
  ],
  controllers: [AiTripAdvisorController],
  providers: [
    AiTripAdvisorService,
    GeminiAiService,
    RagService,
    ExternalDataService,
    CacheService,
  ],
  exports: [
    AiTripAdvisorService,
    RagService,
    ExternalDataService,
    CacheService,
  ],
})
export class AiTripAdvisorModule {}