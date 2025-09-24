# Smart Cookie - System Architecture Documentation

## Table of Contents
1. [System Overview](#system-overview)
2. [Frontend Architecture](#frontend-architecture)
3. [Backend Architecture](#backend-architecture)
4. [Database Design](#database-design)
5. [State Management](#state-management)
6. [Authentication & Authorization](#authentication--authorization)
7. [API Design](#api-design)
8. [Component Architecture](#component-architecture)
9. [Deployment Architecture](#deployment-architecture)
10. [Security Architecture](#security-architecture)

## System Overview

Smart Cookie is a comprehensive student-teacher reward system built with modern web technologies. The system follows a client-server architecture with a React frontend and a PostgreSQL backend.

### High-Level Architecture

```
┌─────────────────┐    ┌────────────────────┐    ┌─────────────────┐
│   React Client  │    │   PostgreSQL DB    │    │   External      │
│                 │    │   Backend          │    │   Services      │
│  - Components   │◄──►│  - Database        │    │  - Email        │
│  - State Mgmt   │    │  - Auth (custom)   │    │  - Analytics    │
│  - Routing      │    │  - Real-time (opt) │    │  - Monitoring   │
└─────────────────┘    └────────────────────┘    └─────────────────┘
```

### Technology Stack

**Frontend:**
- React 18 with TypeScript
- Tailwind CSS for styling
- Zustand for state management
- React Router for navigation
- Lucide React for icons
- Vite for build tooling

**Backend:**
- PostgreSQL database
- Custom authentication (email/password, JWT, etc.)
- Optional: Real-time updates via websockets or polling
- Row Level Security (RLS) if needed

**Development Tools:**
- ESLint for code quality
- TypeScript for type safety
- PostCSS for CSS processing
- Git for version control

## Frontend Architecture

### Component Hierarchy

```
App
├── Router
│   ├── Header
│   │   ├── Logo
│   │   └── Navigation
│   ├── Main Content
│   │   ├── Home
│   │   ├── Dashboard
│   │   │   ├── Overview
│   │   │   ├── AwardPoints
│   │   │   ├── RedeemPoints
│   │   │   └── Analytics
│   │   ├── Admin Dashboard
│   │   ├── Login/Register
│   │   └── Other Pages
│   └── Footer
└── Global Components
    ├── ProtectedRoute
    ├── ScrollToTop
    └── Analytics
```

### Component Design Patterns

1. **Container/Presentational Pattern**
   - Container components handle logic and state
   - Presentational components handle UI rendering

2. **Compound Components**
   - Complex components broken into smaller, focused pieces
   - Example: Dashboard with multiple tabs and sections

3. **Render Props & Custom Hooks**
   - Reusable logic extracted into custom hooks
   - State management through Zustand stores

### File Organization

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI elements
│   ├── forms/          # Form components
│   └── layout/         # Layout components
├── pages/              # Page-level components
├── stores/             # Zustand stores
├── lib/                # Utilities and services
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── utils/              # Helper functions
```

## Backend Architecture

### Backend Services

1. **Database (PostgreSQL)**
   - Stores all application data
   - Enforces data integrity with constraints
   - Optimized with indexes for performance

2. **Authentication**
   - Email/password authentication
   - JWT token-based sessions
   - Role-based access control

3. **Real-time Subscriptions (Optional)**
   - Live updates for rewards and achievements (implement via websockets or polling)
   - Instant notifications for users

4. **Server-side Functions (Optional)**
   - Server-side logic for complex operations
   - Background jobs and scheduled tasks

### Database Schema

```sql
-- Core Tables
users                   -- User authentication and info
public.profiles         -- Extended user profiles
public.rewards          -- Point transactions
public.achievements     -- Available achievements
public.user_achievements -- User-earned achievements
public.redemptions      -- Point redemptions
public.notifications    -- User notifications

-- Lookup Tables
public.reward_categories -- Award categories
public.reward_types     -- Available rewards
public.institutions     -- Schools/colleges
```

## Database Design

### Entity Relationship Diagram

```
Users (users)
├── 1:1 → Profiles
├── 1:M → Rewards (as from_user)
├── 1:M → Rewards (as to_user)
├── 1:M → User_Achievements
├── 1:M → Redemptions
└── 1:M → Notifications

Achievements
├── 1:M → User_Achievements
└── M:1 → Achievement_Categories

Rewards
├── M:1 → Users (from_user)
├── M:1 → Users (to_user)
└── M:1 → Reward_Categories
```

### Table Specifications

#### Rewards Table
```sql
CREATE TABLE rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id uuid REFERENCES users(id),
  to_user_id uuid REFERENCES users(id),
  category text NOT NULL,
  points integer NOT NULL CHECK (points > 0),
  reason text NOT NULL CHECK (length(reason) >= 50),
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '6 months')
);
```

#### Achievements Table
```sql
CREATE TABLE achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  points_required integer NOT NULL CHECK (points_required > 0),
  category text NOT NULL,
  icon text,
  created_at timestamptz DEFAULT now()
);
```

### Indexes and Performance

```sql
-- Performance indexes
CREATE INDEX idx_rewards_to_user ON rewards(to_user_id);
CREATE INDEX idx_rewards_from_user ON rewards(from_user_id);
CREATE INDEX idx_rewards_created_at ON rewards(created_at);
CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);
```

## State Management

### Zustand Store Architecture

```typescript
// Store Structure
interface AppState {
  // Authentication
  auth: {
    user: User | null;
    session: Session | null;
    loading: boolean;
  };
  
  // Rewards
  rewards: {
    items: Reward[];
    loading: boolean;
    error: string | null;
  };
  
  // Achievements
  achievements: {
    items: Achievement[];
    userAchievements: UserAchievement[];
    loading: boolean;
  };
  
  // UI State
  ui: {
    sidebarOpen: boolean;
    theme: 'light' | 'dark';
    notifications: Notification[];
  };
}
```

### Store Patterns

1. **Slice Pattern**
   - Each domain has its own store slice
   - Stores can be combined or used independently

2. **Action Pattern**
   - Actions are async functions that update state
   - Consistent error handling across all actions

3. **Selector Pattern**
   - Computed values derived from state
   - Memoized for performance

## Authentication & Authorization

### Authentication Flow

```
1. User enters credentials
2. The backend validates credentials using PostgreSQL queries
3. JWT token returned and stored
4. Token included in all API requests
5. Server validates token on each request
```

### Role-Based Access Control

```typescript
enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
  SPONSOR = 'sponsor',
  PARENT = 'parent'
}

// Permission matrix
const permissions = {
  [UserRole.STUDENT]: ['award_points', 'view_own_rewards'],
  [UserRole.TEACHER]: ['redeem_points', 'view_student_progress'],
  [UserRole.ADMIN]: ['manage_users', 'view_analytics'],
  [UserRole.SPONSOR]: ['create_rewards', 'view_impact'],
  [UserRole.PARENT]: ['view_child_progress']
};
```

### Row Level Security (RLS)

```sql
-- Example RLS policy
CREATE POLICY "Users can view their own rewards"
  ON rewards
  FOR SELECT
  TO authenticated
  USING (auth.uid() = to_user_id OR auth.uid() = from_user_id);
```

## API Design

### RESTful Endpoints

```typescript
// Rewards API
GET    /api/rewards              // List user's rewards
POST   /api/rewards              // Create new reward
GET    /api/rewards/:id          // Get specific reward
DELETE /api/rewards/:id          // Delete reward (admin only)

// Achievements API
GET    /api/achievements         // List all achievements
GET    /api/achievements/user    // List user's achievements
POST   /api/achievements/unlock  // Unlock achievement

// Users API
GET    /api/users/profile        // Get user profile
PUT    /api/users/profile        // Update user profile
GET    /api/users/leaderboard    // Get points leaderboard
```

### Real-time Subscriptions

```typescript
// Subscribe to reward updates
// Example: Listen for reward changes using PostgreSQL triggers and NOTIFY/LISTEN
-- SQL Trigger Example
-- CREATE OR REPLACE FUNCTION notify_reward_insert() RETURNS trigger AS $$
-- BEGIN
--   PERFORM pg_notify('reward_insert', row_to_json(NEW)::text);
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql;

-- Application code would use a PostgreSQL client to LISTEN for notifications.
```

## Component Architecture

### Component Categories

1. **Layout Components**
   - Header, Footer, Sidebar
   - Page wrappers and containers

2. **UI Components**
   - Buttons, inputs, modals
   - Reusable across the application

3. **Feature Components**
   - AwardPoints, RedeemPoints
   - Domain-specific functionality

4. **Page Components**
   - Full page implementations
   - Compose multiple components

### Component Props Pattern

```typescript
// Base component props
interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// Feature component props
interface AwardPointsProps extends BaseProps {
  teacherId: string;
  onSuccess?: (reward: Reward) => void;
  onError?: (error: string) => void;
}
```

## Deployment Architecture

### Development Environment

```
Local Development
├── Vite Dev Server (localhost:5173)
├── PostgreSQL Local (optional)
└── Environment Variables (.env.local)
```

### Production Environment

```
Production
├── CDN (Static Assets)
├── PostgreSQL Cloud (e.g., AWS RDS, Azure Database, etc.)
│   ├── Database
│   ├── Authentication
│   └── Real-time
└── Monitoring & Analytics
```

### Environment Configuration

```typescript
// Environment variables
interface Config {
  VITE_DATABASE_URL: string; // PostgreSQL connection string
  VITE_APP_ENV: 'development' | 'staging' | 'production';
  VITE_ANALYTICS_ID?: string;
}
```

## Security Architecture

### Security Measures

1. **Authentication Security**
   - JWT tokens with expiration
   - Secure token storage
   - Automatic token refresh

2. **Authorization Security**
   - Row Level Security (RLS)
   - Role-based permissions
   - API endpoint protection

3. **Data Security**
   - Input validation and sanitization
   - SQL injection prevention
   - XSS protection

4. **Transport Security**
   - HTTPS enforcement
   - Secure headers
   - CORS configuration

### Security Best Practices

```typescript
// Input validation example
const validateRewardInput = (input: RewardInput): ValidationResult => {
  const errors: string[] = [];
  
  if (!input.reason || input.reason.length < 50) {
    errors.push('Reason must be at least 50 characters');
  }
  
  if (!input.points || input.points <= 0) {
    errors.push('Points must be greater than 0');
  }
  
  return { isValid: errors.length === 0, errors };
};
```

## Performance Considerations

### Frontend Performance

1. **Code Splitting**
   - Route-based code splitting
   - Component lazy loading

2. **State Management**
   - Selective subscriptions
   - Memoized selectors

3. **Rendering Optimization**
   - React.memo for expensive components
   - useMemo and useCallback for expensive calculations

### Backend Performance

1. **Database Optimization**
   - Proper indexing strategy
   - Query optimization
   - Connection pooling

2. **Caching Strategy**
   - Browser caching for static assets
   - API response caching
   - Database query caching

## Monitoring & Analytics

### Application Monitoring

1. **Error Tracking**
   - Frontend error boundaries
   - Backend error logging
   - User feedback collection

2. **Performance Monitoring**
   - Page load times
   - API response times
   - Database query performance

3. **User Analytics**
   - Page views and navigation
   - Feature usage tracking
   - User engagement metrics

### Health Checks

```typescript
// Health check endpoint
const healthCheck = async (): Promise<HealthStatus> => {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: await checkDatabase(),
      authentication: await checkAuth(),
      realtime: await checkRealtime()
    }
  };
};
```

This architecture documentation provides a comprehensive overview of the Smart Cookie system design and implementation details. It serves as a reference for developers working on the project and helps maintain consistency across the codebase.