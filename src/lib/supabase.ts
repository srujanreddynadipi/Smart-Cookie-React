/**
 * SMART COOKIE - DATABASE INTERFACE
 * 
 * This file serves as the main database interface for the Smart Cookie reward system.
 * Currently implemented with in-memory storage for development purposes.
 * 
 * ARCHITECTURE OVERVIEW:
 * =====================
 * 
 * The system is designed around a points-based reward mechanism with the following entities:
 * 
 * 1. REWARDS - Individual point transactions between users
 * 2. ACHIEVEMENTS - Predefined milestones users can unlock
 * 3. USER_ACHIEVEMENTS - Junction table tracking which achievements users have earned
 * 
 * DATABASE SCHEMA (Future Supabase Implementation):
 * ================================================
 * 
 * REWARDS TABLE:
 * - id: UUID primary key
 * - from_user_id: UUID reference to auth.users (who gave the reward)
 * - to_user_id: UUID reference to auth.users (who received the reward)
 * - type: TEXT (category of reward: excellent_teaching, helpful_feedback, etc.)
 * - points: INTEGER (number of points awarded)
 * - reason: TEXT (detailed explanation for the reward)
 * - created_at: TIMESTAMP (when the reward was given)
 * 
 * ACHIEVEMENTS TABLE:
 * - id: UUID primary key
 * - user_id: UUID reference to auth.users (achievement creator/owner)
 * - title: TEXT (achievement name)
 * - description: TEXT (achievement description)
 * - points_required: INTEGER (points needed to unlock)
 * - created_at: TIMESTAMP (when achievement was created)
 * 
 * USER_ACHIEVEMENTS TABLE:
 * - id: UUID primary key
 * - user_id: UUID reference to auth.users (user who earned it)
 * - achievement_id: UUID reference to achievements table
 * - earned_at: TIMESTAMP (when the achievement was unlocked)
 * 
 * POINT CATEGORIES:
 * ================
 * 
 * The system supports multiple point types, each with specific purposes:
 * 
 * 1. GREEN POINTS - Time management and organizational skills
 * 2. BLUE POINTS - Thanks from students to teachers
 * 3. BROWN POINTS - Sponsor-provided achievements
 * 4. WATER POINTS - Purchasable points for additional rewards
 * 5. YELLOW POINTS - Generosity and helping fellow students
 * 6. PURPLE POINTS - Creativity and innovative thinking
 * 
 * AWARD CATEGORIES:
 * ================
 * 
 * Teachers can be awarded points in these categories:
 * - excellent_teaching: 5 points
 * - helpful_feedback: 3 points
 * - quick_response: 2 points
 * - creative_lessons: 4 points
 * - extra_support: 3 points
 * 
 * BUSINESS RULES:
 * ==============
 * 
 * 1. Students can award maximum 10 tokens per teacher per week
 * 2. Must provide specific reason (minimum 50 characters)
 * 3. Cannot award same category within 24 hours
 * 4. Tokens expire after 6 months
 * 5. Rate limiting to prevent spam
 * 
 * REDEMPTION OPTIONS:
 * ==================
 * 
 * Teachers can redeem accumulated points for:
 * - Digital badges: 10 points
 * - Teaching resource credits: 25 points
 * - Professional development points: 50 points
 * - Featured teacher spotlight: 75 points
 * - Custom classroom supplies: 100 points
 * 
 * HOW TO MODIFY:
 * =============
 * 
 * 1. ADDING NEW POINT CATEGORIES:
 *    - Update the point types in components/PointsSystem.tsx
 *    - Add new color schemes in tailwind.config.js
 *    - Update dashboard displays in pages/DashboardPage.tsx
 * 
 * 2. ADDING NEW AWARD CATEGORIES:
 *    - Update AWARD_CATEGORIES in components/AwardPoints.tsx
 *    - Ensure point values align with business requirements
 * 
 * 3. ADDING NEW REWARDS:
 *    - Update REWARD_OPTIONS in components/RedeemPoints.tsx
 *    - Add appropriate icons and descriptions
 * 
 * 4. SWITCHING TO SUPABASE:
 *    - Set up Supabase project and get credentials
 *    - Add environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
 *    - Uncomment and configure the Supabase client code below
 *    - Run the migration files in supabase/migrations/
 *    - Update all functions to use Supabase instead of in-memory storage
 * 
 * MIGRATION TO SUPABASE:
 * =====================
 * 
 * To switch from in-memory to Supabase:
 * 
 * 1. Uncomment the Supabase client setup:
 * 
 * import { createClient } from '@supabase/supabase-js';
 * 
 * const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
 * const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
 * 
 * if (!supabaseUrl || !supabaseKey) {
 *   throw new Error('Missing Supabase environment variables');
 * }
 * 
 * export const supabase = createClient(supabaseUrl, supabaseKey);
 * 
 * 2. Replace function implementations with Supabase queries:
 * 
 * export const createReward = async (toUserId, type, points, reason) => {
 *   const { data, error } = await supabase
 *     .from('rewards')
 *     .insert([{ to_user_id: toUserId, type, points, reason }])
 *     .select()
 *     .single();
 *   
 *   if (error) throw error;
 *   return data;
 * };
 * 
 * SECURITY CONSIDERATIONS:
 * =======================
 * 
 * When implementing with Supabase:
 * 1. Enable Row Level Security (RLS) on all tables
 * 2. Create policies to ensure users can only access their own data
 * 3. Validate all inputs on both client and server side
 * 4. Implement rate limiting for point awards
 * 5. Add audit logging for all transactions
 * 
 * PERFORMANCE OPTIMIZATION:
 * ========================
 * 
 * 1. Use database indexes on frequently queried columns
 * 2. Implement pagination for large datasets
 * 3. Cache frequently accessed data
 * 4. Use database functions for complex calculations
 * 5. Optimize queries to minimize round trips
 */

// ============================================================================
// CURRENT IMPLEMENTATION: IN-MEMORY STORAGE
// ============================================================================
// This is a temporary solution for development. All data is lost on page refresh.
// Replace with Supabase implementation for production use.

// In-memory storage arrays
const rewards: Reward[] = [];
const achievements: Achievement[] = [];
const userAchievements: UserAchievement[] = [];

// TypeScript interfaces defining the data structure
export interface Reward {
  id: string;                    // Unique identifier for the reward
  from_user_id: string;         // ID of user who gave the reward
  to_user_id: string;           // ID of user who received the reward
  type: string;                 // Category of reward (excellent_teaching, etc.)
  points: number;               // Number of points awarded
  reason: string;               // Detailed explanation for the reward
  created_at: string;           // ISO timestamp when reward was created
}

export interface Achievement {
  id: string;                   // Unique identifier for the achievement
  user_id: string;              // ID of user who owns this achievement
  title: string;                // Display name of the achievement
  description: string;          // Detailed description of the achievement
  points_required: number;      // Points needed to unlock this achievement
  created_at: string;           // ISO timestamp when achievement was created
}

export interface UserAchievement {
  id: string;                   // Unique identifier for this user-achievement link
  user_id: string;              // ID of user who earned the achievement
  achievement_id: string;       // ID of the achievement that was earned
  earned_at: string;            // ISO timestamp when achievement was earned
}

/**
 * Creates a new reward record
 * 
 * @param toUserId - ID of the user receiving the reward
 * @param type - Category of the reward (excellent_teaching, helpful_feedback, etc.)
 * @param points - Number of points to award
 * @param reason - Detailed explanation for the reward (minimum 50 characters)
 * @returns Promise<Reward | null> - The created reward or null if failed
 * 
 * BUSINESS RULES ENFORCED:
 * - Validates that reason is at least 50 characters
 * - Generates unique ID using crypto.randomUUID()
 * - Sets from_user_id to 'system' (placeholder for current user)
 * - Adds timestamp for created_at
 * 
 * FUTURE ENHANCEMENTS:
 * - Add rate limiting (max 10 tokens per teacher per week)
 * - Prevent same category within 24 hours
 * - Validate user permissions
 * - Add transaction logging
 */
export const createReward = async (
  toUserId: string,
  type: string,
  points: number,
  reason: string
): Promise<Reward | null> => {
  try {
    // Validate business rules
    if (reason.length < 50) {
      throw new Error('Reason must be at least 50 characters long');
    }

    if (points <= 0) {
      throw new Error('Points must be greater than 0');
    }

    // Create new reward object
    const reward: Reward = {
      id: crypto.randomUUID(),              // Generate unique ID
      from_user_id: 'system',              // TODO: Replace with actual current user ID
      to_user_id: toUserId,
      type,
      points,
      reason,
      created_at: new Date().toISOString()  // Current timestamp
    };
    
    // Add to in-memory storage (prepend for newest-first ordering)
    rewards.unshift(reward);
    
    // TODO: Add to Supabase when migrating
    // const { data, error } = await supabase
    //   .from('rewards')
    //   .insert([reward])
    //   .select()
    //   .single();
    
    return reward;
  } catch (error) {
    console.error('Error creating reward:', error);
    return null;
  }
};

/**
 * Retrieves all rewards for a specific user
 * 
 * @param userId - ID of the user to get rewards for
 * @returns Promise<Reward[]> - Array of rewards (given or received by user)
 * 
 * FILTERING LOGIC:
 * - Returns rewards where user is either sender (from_user_id) or receiver (to_user_id)
 * - Results are ordered by creation date (newest first)
 * 
 * FUTURE ENHANCEMENTS:
 * - Add pagination for large datasets
 * - Add filtering by date range
 * - Add filtering by reward type
 * - Add sorting options
 */
export const getUserRewards = async (userId: string): Promise<Reward[]> => {
  try {
    // Filter rewards for the specific user
    const userRewards = rewards.filter(reward => 
      reward.to_user_id === userId || reward.from_user_id === userId
    );
    
    // TODO: Replace with Supabase query when migrating
    // const { data, error } = await supabase
    //   .from('rewards')
    //   .select('*')
    //   .or(`to_user_id.eq.${userId},from_user_id.eq.${userId}`)
    //   .order('created_at', { ascending: false });
    
    return userRewards;
  } catch (error) {
    console.error('Error fetching rewards:', error);
    return [];
  }
};

/**
 * Retrieves all achievements earned by a specific user
 * 
 * @param userId - ID of the user to get achievements for
 * @returns Promise<Achievement[]> - Array of achievements earned by the user
 * 
 * JOIN LOGIC:
 * - Joins user_achievements with achievements table
 * - Filters by user_id to get only achievements for the specified user
 * - Returns full achievement details, not just IDs
 * 
 * FUTURE ENHANCEMENTS:
 * - Add achievement progress tracking
 * - Add achievement categories
 * - Add achievement rarity levels
 * - Add achievement sharing functionality
 */
export const getUserAchievements = async (userId: string): Promise<Achievement[]> => {
  try {
    // Get achievement IDs for the user
    const userAchievementIds = userAchievements
      .filter(ua => ua.user_id === userId)
      .map(ua => ua.achievement_id);
    
    // Get full achievement details
    const userAchievementsList = achievements.filter(achievement => 
      userAchievementIds.includes(achievement.id)
    );
    
    // TODO: Replace with Supabase query when migrating
    // const { data, error } = await supabase
    //   .from('user_achievements')
    //   .select(`
    //     achievements (
    //       id,
    //       title,
    //       description,
    //       points_required,
    //       created_at
    //     )
    //   `)
    //   .eq('user_id', userId);
    
    return userAchievementsList;
  } catch (error) {
    console.error('Error fetching achievements:', error);
    return [];
  }
};

/**
 * Calculates total points for a user across all categories
 * 
 * @param userId - ID of the user to calculate points for
 * @returns Promise<number> - Total points earned by the user
 * 
 * CALCULATION LOGIC:
 * - Sums all points from rewards where user is the recipient (to_user_id)
 * - Does not include points from rewards the user gave to others
 * - Only counts positive point values
 * 
 * FUTURE ENHANCEMENTS:
 * - Add point expiration (6 months)
 * - Add point categories breakdown
 * - Add point history tracking
 * - Add point transfer functionality
 */
export const getUserTotalPoints = async (userId: string): Promise<number> => {
  try {
    const userRewards = rewards.filter(reward => reward.to_user_id === userId);
    const totalPoints = userRewards.reduce((sum, reward) => sum + reward.points, 0);
    
    // TODO: Replace with Supabase query when migrating
    // const { data, error } = await supabase
    //   .from('rewards')
    //   .select('points')
    //   .eq('to_user_id', userId);
    // 
    // const totalPoints = data?.reduce((sum, reward) => sum + reward.points, 0) || 0;
    
    return totalPoints;
  } catch (error) {
    console.error('Error calculating total points:', error);
    return 0;
  }
};

/**
 * Gets leaderboard of top users by points
 * 
 * @param limit - Maximum number of users to return (default: 10)
 * @returns Promise<Array> - Array of users with their total points
 * 
 * RANKING LOGIC:
 * - Groups rewards by recipient user
 * - Calculates total points for each user
 * - Sorts by total points (highest first)
 * - Limits results to specified number
 * 
 * FUTURE ENHANCEMENTS:
 * - Add time-based leaderboards (weekly, monthly)
 * - Add category-specific leaderboards
 * - Add user profile information
 * - Add achievement counts in leaderboard
 */
export const getLeaderboard = async (limit: number = 10): Promise<Array<{userId: string, totalPoints: number}>> => {
  try {
    // Group rewards by recipient and calculate totals
    const userPoints: { [key: string]: number } = {};
    
    rewards.forEach(reward => {
      if (!userPoints[reward.to_user_id]) {
        userPoints[reward.to_user_id] = 0;
      }
      userPoints[reward.to_user_id] += reward.points;
    });
    
    // Convert to array and sort by points
    const leaderboard = Object.entries(userPoints)
      .map(([userId, totalPoints]) => ({ userId, totalPoints }))
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .slice(0, limit);
    
    // TODO: Replace with Supabase query when migrating
    // const { data, error } = await supabase
    //   .from('rewards')
    //   .select('to_user_id, sum(points)')
    //   .group('to_user_id')
    //   .order('sum', { ascending: false })
    //   .limit(limit);
    
    return leaderboard;
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return [];
  }
};

// ============================================================================
// FUTURE SUPABASE IMPLEMENTATION TEMPLATE
// ============================================================================
// Uncomment and modify these functions when migrating to Supabase

/*
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Example Supabase implementation for createReward
export const createReward = async (toUserId: string, type: string, points: number, reason: string): Promise<Reward | null> => {
  try {
    const { data, error } = await supabase
      .from('rewards')
      .insert([{
        to_user_id: toUserId,
        // from_user_id: get user id from your authentication/session logic
        type,
        points,
        reason
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating reward:', error);
    return null;
  }
};

// Example Supabase implementation for getUserRewards
export const getUserRewards = async (userId: string): Promise<Reward[]> => {
  try {
    const { data, error } = await supabase
      .from('rewards')
      .select('*')
      .or(`to_user_id.eq.${userId},from_user_id.eq.${userId}`)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching rewards:', error);
    return [];
  }
};

// Example Supabase implementation for getUserAchievements
export const getUserAchievements = async (userId: string): Promise<Achievement[]> => {
  try {
    const { data, error } = await supabase
      .from('user_achievements')
      .select(`
        achievements (
          id,
          title,
          description,
          points_required,
          created_at
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data?.map(item => item.achievements).filter(Boolean) || [];
  } catch (error) {
    console.error('Error fetching achievements:', error);
    return [];
  }
};
*/