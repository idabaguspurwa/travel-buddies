import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { AppController } from './app.controller';
import { AppService } from './app.service';

// Feature Modules
import { AuthModule } from './auth/auth.module';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { TripsModule } from './modules/trips/trips.module';
import { IdeasModule } from './modules/ideas/ideas.module';
import { ExpensesModule } from './modules/expenses/expenses.module';
import { ItineraryModule } from './modules/itinerary/itinerary.module';
import { AiTripAdvisorModule } from './modules/ai-trip-advisor/ai-trip-advisor.module';

// WebSocket Module
import { WebSocketsModule } from './websockets/websockets.module';

// Common Modules
import { DatabaseModule } from './config/database.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 minute
      limit: 100, // 100 requests per minute
    }]),

    // Database
    DatabaseModule,

    // Common utilities
    CommonModule,

    // Feature modules
    AuthModule,
    ProfilesModule,
    TripsModule,
    IdeasModule,
    ExpensesModule,
    ItineraryModule,
    AiTripAdvisorModule,

    // WebSocket support
    WebSocketsModule,

    // Static files (for uploads if needed)
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      exclude: ['/api/*'],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}