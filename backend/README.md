# TravelBuddies Backend API

A comprehensive NestJS backend API for the TravelBuddies collaborative travel planning platform, built with Supabase integration.

## Features

- **Authentication**: Supabase Auth integration with JWT tokens
- **Trip Management**: CRUD operations, member management, role-based permissions
- **Idea Voting**: Collaborative trip idea suggestions with voting system
- **Expense Tracking**: Split expenses, budget management, debt calculations
- **Itinerary Planning**: Time-based trip scheduling with conflict detection
- **Real-time Updates**: WebSocket support for live collaboration
- **API Documentation**: OpenAPI/Swagger documentation
- **Security**: CORS, rate limiting, input validation

## Tech Stack

- **Framework**: NestJS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Socket.IO
- **Documentation**: Swagger/OpenAPI
- **Validation**: class-validator, class-transformer

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

4. Start the development server:
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3001`

### API Documentation

Once running, visit `http://localhost:3001/api/docs` for interactive API documentation.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `SUPABASE_URL` | Supabase project URL | Required |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | Required |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Required |
| `NODE_ENV` | Environment | development |
| `PORT` | Server port | 3001 |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |
| `JWT_SECRET` | JWT secret key | Required |
| `JWT_EXPIRES_IN` | JWT expiration | 24h |

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Sign in with email/password
- `POST /api/auth/signup` - Sign up with email/password
- `POST /api/auth/signout` - Sign out
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Profiles
- `GET /api/profiles/me` - Get current user profile
- `PUT /api/profiles/me` - Update profile
- `GET /api/profiles/search` - Search profiles

### Trips
- `GET /api/trips` - Get user trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip
- `GET /api/trips/:id/members` - Get trip members
- `POST /api/trips/:id/members` - Add member
- `PUT /api/trips/:id/members/:userId` - Update member role
- `DELETE /api/trips/:id/members/:userId` - Remove member

### Ideas
- `GET /api/trips/:tripId/ideas` - Get trip ideas
- `POST /api/trips/:tripId/ideas` - Create idea
- `PUT /api/trips/:tripId/ideas/:ideaId` - Update idea
- `DELETE /api/trips/:tripId/ideas/:ideaId` - Delete idea
- `POST /api/trips/:tripId/ideas/:ideaId/vote` - Vote on idea

### Expenses
- `GET /api/trips/:tripId/expenses` - Get trip expenses
- `POST /api/trips/:tripId/expenses` - Create expense
- `PUT /api/trips/:tripId/expenses/:expenseId` - Update expense
- `DELETE /api/trips/:tripId/expenses/:expenseId` - Delete expense
- `GET /api/trips/:tripId/expenses/budget` - Get budget summary
- `GET /api/trips/:tripId/expenses/debts` - Get debt calculations

### Itinerary
- `GET /api/trips/:tripId/itinerary` - Get trip itinerary
- `POST /api/trips/:tripId/itinerary` - Create itinerary item
- `PUT /api/trips/:tripId/itinerary/:itemId` - Update item
- `DELETE /api/trips/:tripId/itinerary/:itemId` - Delete item

## WebSocket Events

Connect to `/trips` namespace with authentication token.

### Events
- `join_trip` - Join a trip room
- `leave_trip` - Leave a trip room
- `trip_update` - Trip updates
- `idea_update` - Idea updates
- `expense_update` - Expense updates
- `itinerary_update` - Itinerary updates
- `typing` - Typing indicators

## Database Schema

The API uses the following Supabase tables:
- `profiles` - User profiles
- `trips` - Trip information
- `trip_members` - Trip membership
- `ideas` - Trip ideas
- `votes` - Idea voting
- `itinerary_items` - Itinerary items
- `expenses` - Expense tracking
- `expense_splits` - Expense splitting
- `settlements` - Debt settlements

## Security

- JWT token validation
- Role-based access control
- Input validation and sanitization
- CORS configuration
- Rate limiting
- SQL injection prevention via Supabase RLS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.