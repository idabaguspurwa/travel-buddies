import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): object {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'TravelBuddies API',
      version: '1.0.0',
    };
  }

  getApiInfo(): object {
    return {
      name: 'TravelBuddies API',
      description: 'Collaborative travel planning platform API',
      version: '1.0.0',
      endpoints: {
        health: '/',
        docs: '/api/docs',
        api: '/api',
      },
      features: [
        'User authentication with Supabase Auth',
        'Trip management and collaboration',
        'Expense tracking and splitting',
        'Itinerary planning',
        'Idea voting system',
        'Real-time updates with WebSockets',
      ],
    };
  }
}