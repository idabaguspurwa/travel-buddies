# TravelBuddies Database Schema

This directory contains the complete database schema for TravelBuddies, including migrations, type definitions, and seed data.

## 📁 File Structure

```
database/
├── migrations/
│   ├── 001_initial_schema.sql     # Core tables and basic structure
│   ├── 002_rls_policies.sql       # Row Level Security policies
│   ├── 003_functions_and_views.sql # Helper functions and views
│   └── 004_seed_data.sql          # Sample data for development
├── types/
│   └── database.types.ts          # TypeScript type definitions
└── README.md                      # This file
```

## 🗄️ Database Architecture

### Core Tables

| Table | Description | Key Features |
|-------|-------------|--------------|
| `profiles` | User profiles (extends Supabase Auth) | Links to auth.users, stores user metadata |
| `trips` | Trip information | Budget-first design, status tracking |
| `trip_members` | Trip membership | Role-based access (organizer/member) |
| `ideas` | Collaborative idea board | Voting system, cost estimates |
| `votes` | Idea voting | Upvote/downvote system |
| `itinerary_items` | Shared itinerary | Time-based scheduling, location data |
| `expenses` | Expense tracking | Multiple categories, receipt storage |
| `expense_splits` | Expense splitting | Equal/unequal splitting support |
| `settlements` | Debt settlements | Track payments between members |

### Key Features

- **Budget-First Design**: Every trip must have a budget
- **Real-Time Collaboration**: All tables support real-time updates
- **Row Level Security**: Comprehensive security policies
- **Expense Splitting**: Support for equal and unequal splits
- **Voting System**: Democratic decision making for ideas
- **Settlement Tracking**: Clear debt management between members

## 🚀 Setup Instructions

### 1. Prerequisites

- Supabase CLI installed
- Supabase project created
- Node.js (for TypeScript compilation)

### 2. Database Migration

```bash
# Clone the repository
git clone <repository-url>
cd TravelBuddies

# Navigate to database directory
cd database

# Run migrations in order
supabase db push migrations/001_initial_schema.sql
supabase db push migrations/002_rls_policies.sql
supabase db push migrations/003_functions_and_views.sql
supabase db push migrations/004_seed_data.sql  # Only for development
```

### 3. TypeScript Setup

```bash
# Install dependencies
npm install

# Generate types (if using Supabase CLI)
supabase gen types typescript --project-id <your-project-id> > types/generated.ts

# Or use the provided types
cp types/database.types.ts ../src/types/database.ts
```

## 🔒 Security Model

### Row Level Security (RLS)

All tables have RLS enabled with policies that ensure:

- **Users can only access data from trips they're members of**
- **Organizers have additional management permissions**
- **Users can only modify their own votes and settlements**
- **Profile data is only accessible to the owner**

### Key Security Functions

- `is_trip_member(trip_id)`: Check if current user is a trip member
- `is_trip_organizer(trip_id)`: Check if current user is a trip organizer
- `get_user_trips()`: Get all trips for the current user

## 📊 Database Functions

### Core Functions

1. **`calculate_trip_budget_summary(trip_id)`**
   - Returns budget, spent, remaining, and member count

2. **`calculate_user_trip_balance(user_id, trip_id)`**
   - Calculates user's financial position in a trip

3. **`create_expense_with_splits(...)`**
   - Creates expense with automatic split calculations

4. **`suggest_settlements(trip_id)`**
   - Calculates optimal debt settlements

5. **`get_trip_details(trip_id)`**
   - Returns comprehensive trip data with all related information

6. **`get_trip_statistics(trip_id)`**
   - Provides detailed trip statistics and metrics

### Views

- **`trip_overviews`**: Trip summary with member count and budget info
- **`idea_summaries`**: Ideas with vote counts and creator info
- **`user_trip_balances`**: User balances across all trips
- `settlement_suggestions`: Who owes whom calculations
- `active_trip_stats`: Most active trips by activity
- `user_activity_summary`: User participation statistics

## 🔧 Development Tools

### Seed Data

The seed data includes:

- **4 test users** with profiles
- **2 sample trips** (Bali & Yogyakarta)
- **Sample ideas with votes**
- **Itinerary items**
- **Expenses with splits**
- **Settlement records**

### Testing Functions

- **`reset_test_data()`**: Clears all test data
- **`generate_sample_trip(...)`**: Creates a new sample trip
- **`check_data_integrity()`**: Validates data consistency

### Data Integrity

The schema includes:

- **Foreign key constraints** for referential integrity
- **CHECK constraints** for data validation
- **UNIQUE constraints** to prevent duplicates
- **TRIGGERS** for automatic timestamp updates
- **Functions** for complex validations

## 📝 Type Definitions

The `database.types.ts` file includes:

- **Complete TypeScript interfaces** for all tables
- **Extended types** with relationships
- **API request/response types**
- **Real-time event types**
- **AI integration types**
- **Error handling types**
- **Pagination and filtering types**

## 🔄 Real-Time Features

All tables support real-time subscriptions. Key events:

- **Trip updates**: Budget changes, status updates
- **New ideas**: Collaborative brainstorming
- **Votes**: Live voting results
- **Expenses**: Budget tracking updates
- **Settlements**: Debt status changes

## 📈 Performance Optimizations

### Indexes

Strategic indexes on:
- Foreign key columns
- Frequently queried columns
- Date ranges
- Status fields

### Query Optimization

- **Views** for complex queries
- **Functions** for repeated calculations
- **Materialized views** for expensive aggregations (future)

## 🛠️ Usage Examples

### Creating a Trip

```sql
SELECT create_trip(
  'Weekend Getaway',
  'Bandung',
  '2024-12-20'::date,
  '2024-12-22'::date,
  5000000::decimal,
  'user-uuid'
);
```

### Adding an Expense with Splits

```sql
SELECT create_expense_with_splits(
  'trip-uuid',
  'payer-uuid',
  'Group Dinner',
  'Dinner at local restaurant',
  'food',
  800000::decimal,
  'equal',
  NULL,
  CURRENT_DATE,
  ARRAY['user1', 'user2', 'user3']
);
```

### Getting Settlement Suggestions

```sql
SELECT * FROM suggest_settlements('trip-uuid');
```

### Trip Budget Summary

```sql
SELECT * FROM calculate_trip_budget_summary('trip-uuid');
```

## 🚨 Important Notes

### Production Deployment

1. **NEVER run seed data migrations** in production
2. **Always backup before migrations**
3. **Test migrations in staging first**
4. **Monitor performance after deployment**

### Security Considerations

1. **Always use RLS policies**
2. **Validate all inputs in application code**
3. **Use parameterized queries**
4. **Never expose raw SQL to frontend**

### Performance Monitoring

```sql
-- Check for orphaned records
SELECT * FROM check_data_integrity();

-- Monitor active trips
SELECT * FROM active_trip_stats;

-- User activity overview
SELECT * FROM user_activity_summary;
```

## 🤝 Contributing

When modifying the schema:

1. **Always create new migration files**
2. **Update TypeScript types**
3. **Add RLS policies for new tables**
4. **Include test data if needed**
5. **Update this README**

## 📞 Support

For database issues:
- Check the data integrity function
- Review RLS policies
- Verify indexes are applied
- Check migration order

---

**Last Updated**: 2025-10-17
**Author**: Backend Engineer
**Version**: 1.0