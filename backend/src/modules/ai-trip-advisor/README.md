# AI Trip Advisor Module

The AI Trip Advisor module provides intelligent, budget-aware travel recommendations for TravelBuddies users using Retrieval-Augmented Generation (RAG) with Google Gemini API.

## Features

### Core Capabilities
- **Budget-Aware Recommendations**: All suggestions consider trip budget constraints
- **Context-Aware Responses**: Analyzes trip details, member preferences, and spending patterns
- **Real-Time Data Integration**: Weather, places, and exchange rate information
- **Conversation History**: Maintains AI conversation threads for continuity
- **Performance Optimization**: Intelligent caching and rate limiting

### AI Features
- **Smart Query Processing**: Natural language understanding for travel queries
- **Category-Specific Recommendations**: Tailored suggestions for different expense categories
- **Learning from Feedback**: Improves recommendations based on user ratings
- **Fallback Responses**: Graceful degradation when AI services are unavailable

## Architecture

### Module Structure
```
src/modules/ai-trip-advisor/
├── ai-trip-advisor.module.ts     # Module definition and configuration
├── ai-trip-advisor.controller.ts # HTTP endpoints and API interface
├── ai-trip-advisor.service.ts    # Main business logic and orchestration
├── services/
│   ├── gemini-ai.service.ts      # Google Gemini AI integration
│   ├── rag.service.ts            # Retrieval-Augmented Generation pipeline
│   ├── external-data.service.ts  # External API integrations
│   └── cache.service.ts          # Performance caching layer
└── README.md                     # This documentation
```

### RAG Pipeline
1. **Context Collection**: Gather trip data, user preferences, spending patterns
2. **External Data Enrichment**: Weather, places, exchange rates
3. **Intent Analysis**: Understand user query purpose and requirements
4. **Prompt Engineering**: Build context-aware prompts for AI
5. **Response Processing**: Parse and validate AI responses
6. **Caching**: Store frequently accessed data for performance

## API Endpoints

### Query AI Assistant
```http
POST /api/ai/query
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "trip_id": "uuid",
  "query": "What are some budget-friendly activities in Paris?",
  "context": {
    "remaining_budget": 500,
    "preferences": ["museums", "outdoor activities"],
    "include_history": true
  }
}
```

### Get Category Recommendations
```http
POST /api/ai/recommendations
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "trip_id": "uuid",
  "category": "activities",
  "preferences": ["art", "history"],
  "budget_limit": 100
}
```

### Get Conversation History
```http
GET /api/ai/conversations/{tripId}?limit=20&offset=0
Authorization: Bearer <jwt_token>
```

### Save Conversation
```http
POST /api/ai/conversations
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "trip_id": "uuid",
  "user_query": "Best restaurants near Eiffel Tower",
  "ai_response": "Here are some great restaurants...",
  "context_used": "Budget: $50, Preferences: French cuisine"
}
```

### Submit Feedback
```http
POST /api/ai/feedback/{suggestionId}
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "rating": 5,
  "comment": "Great recommendation! We loved it.",
  "helpful": true
}
```

### Health Check
```http
GET /api/ai/health
Authorization: Bearer <jwt_token>
```

## Configuration

### Environment Variables
```bash
# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-1.5-flash
GEMINI_MAX_TOKENS=2048
GEMINI_TEMPERATURE=0.7

# External APIs
GOOGLE_PLACES_API_KEY=your_google_places_api_key
WEATHER_API_KEY=your_weather_api_key
EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key

# Cache Configuration
CACHE_DEFAULT_TTL=300000
CACHE_MAX_SIZE=1000

# Feature Flags
ENABLE_AI_FEATURES=true
ENABLE_EXTERNAL_APIS=true
ENABLE_CACHING=true
```

## Database Schema

### Tables Created
- `ai_conversations`: Stores AI conversation history
- `ai_suggestions`: AI-generated recommendations
- `ai_suggestion_feedback`: User feedback on suggestions
- `ai_query_analytics`: Performance analytics
- `ai_model_performance`: Model tracking metrics
- `ai_context_cache`: Context caching for performance

### Key Relationships
- All AI tables reference `trips` and `profiles` tables
- Row-level security ensures users only see their trip data
- Automatic cleanup of expired cache entries

## Integration Points

### With Existing Modules
- **Trips Module**: Access to trip details and member information
- **Ideas Module**: Integration with existing idea voting system
- **Expenses Module**: Budget analysis and spending patterns
- **Auth Module**: User authentication and authorization

### External Services
- **Google Gemini API**: Primary AI model for recommendations
- **Google Places API**: Location data and business information
- **Weather APIs**: Current conditions and forecasts
- **Exchange Rate APIs**: Currency conversion for budget calculations

## Performance Features

### Caching Strategy
- **Query Results**: Popular queries cached for 10 minutes
- **External Data**: Weather and places data cached for 30 minutes
- **User Preferences**: Personal preferences cached for 25 minutes
- **Context Data**: Trip context cached for 5 minutes

### Rate Limiting
- **General API**: 100 requests per minute
- **AI Endpoints**: 20 requests per minute (stricter)
- **External APIs**: Built-in throttling to respect API limits

### Monitoring
- **Response Times**: Track AI model response times
- **Cache Hit Rates**: Monitor caching effectiveness
- **User Satisfaction**: Track feedback ratings
- **Error Rates**: Monitor API failures and fallbacks

## Error Handling

### Graceful Degradation
- When AI services are unavailable, provides curated fallback recommendations
- Cache invalidation ensures fresh data when services recover
- Comprehensive logging for debugging and monitoring

### Error Types
- **Authentication Errors**: Invalid API keys or permissions
- **Rate Limit Errors**: API quota exceeded
- **Network Errors**: External service unavailable
- **Validation Errors**: Invalid request parameters
- **Database Errors**: Storage or retrieval failures

## Security

### Data Protection
- **Row-Level Security**: Users only access their trip data
- **API Key Management**: Secure storage of external API keys
- **Input Validation**: Sanitization of all user inputs
- **Rate Limiting**: Protection against abuse

### Privacy Considerations
- **Data Minimization**: Only collect necessary trip data
- **Anonymous Analytics**: No personal data in performance metrics
- **Secure Storage**: Encryption of sensitive information

## Development

### Local Development
1. Set up environment variables in `.env`
2. Run database migrations: `npm run migration:run`
3. Start development server: `npm run start:dev`

### Testing
```bash
# Run unit tests
npm test

# Run integration tests
npm run test:e2e

# Test AI endpoints manually
curl -X POST http://localhost:3001/api/ai/query \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"trip_id":"test","query":"test query"}'
```

### Mock Services
Enable mock services for development without API keys:
```bash
MOCK_EXTERNAL_APIS=true
MOCK_AI_RESPONSES=true
```

## Monitoring and Analytics

### Metrics Tracked
- **Query Performance**: Response times and success rates
- **User Engagement**: Feedback ratings and satisfaction
- **Cache Performance**: Hit rates and storage efficiency
- **Model Performance**: Token usage and response quality

### Health Monitoring
- **Service Availability**: Real-time health checks
- **API Rate Limits**: Monitor usage against quotas
- **Error Tracking**: Automatic error reporting and alerting
- **Performance Trends**: Historical performance analysis

## Future Enhancements

### Planned Features
- **Multi-Model Support**: Integration with multiple AI providers
- **Voice Interface**: Spoken query support
- **Image Recognition**: Photo-based recommendation analysis
- **Personalization Engine**: Machine learning for user preferences
- **Real-Time Collaboration**: Live AI assistance during trip planning

### Scalability Improvements
- **Distributed Caching**: Redis cluster implementation
- **Load Balancing**: Multiple AI service instances
- **Queue Processing**: Asynchronous AI query processing
- **Edge Computing**: Regional AI service deployment

## Troubleshooting

### Common Issues
1. **API Key Errors**: Verify environment variables are set correctly
2. **Rate Limiting**: Check API quotas and implement backoff strategies
3. **Cache Issues**: Clear cache or adjust TTL values
4. **Database Errors**: Run migrations and check RLS policies

### Debug Mode
Enable debug logging for detailed troubleshooting:
```bash
DEBUG_AI=true
DEBUG_CACHE=true
DEBUG_EXTERNAL_APIS=true
LOG_LEVEL=debug
```

## Support

For questions or issues with the AI Trip Advisor module:
1. Check the application logs for error details
2. Verify API key configuration and quotas
3. Test with mock services enabled
4. Review the health check endpoint status
5. Check the GitHub issues page for known problems

## License

This module is part of the TravelBuddies application and follows the same licensing terms as the main project.