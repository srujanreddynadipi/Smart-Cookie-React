/**
 * REWARD STORE - ZUSTAND STATE MANAGEMENT
 * 
 * This file manages the global state for the rewards and achievements system.
 * It uses Zustand for lightweight, TypeScript-friendly state management.
 * 
 * STORE ARCHITECTURE:
 * ==================
 * 
 * The store follows a simple pattern:
 * 1. State properties hold the current data
 * 2. Actions modify the state and interact with the database
 * 3. Loading and error states provide UI feedback
 * 
 * STATE PROPERTIES:
 * ================
 * 
 * - rewards: Array of Reward objects for the current user
 * - achievements: Array of Achievement objects earned by the current user
 * - loading: Boolean indicating if any async operation is in progress
 * - error: String containing the last error message, or null if no error
 * 
 * ACTIONS:
 * =======
 * 
 * - fetchUserRewards: Loads all rewards for a specific user
 * - fetchUserAchievements: Loads all achievements for a specific user
 * - awardPoints: Creates a new reward and updates the local state
 * 
 * HOW TO USE:
 * ==========
 * 
 * In a React component:
 * 
 * import { useRewardStore } from '../stores/rewardStore';
 * 
 * const MyComponent = () => {
 *   const { rewards, loading, error, fetchUserRewards, awardPoints } = useRewardStore();
 *   
 *   useEffect(() => {
 *     fetchUserRewards('user-id');
 *   }, []);
 *   
 *   const handleAwardPoints = async () => {
 *     const success = await awardPoints('teacher-id', 'excellent_teaching', 5, 'Great lesson!');
 *     if (success) {
 *       // Handle success
 *     }
 *   };
 *   
 *   if (loading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error}</div>;
 *   
 *   return (
 *     <div>
 *       {rewards.map(reward => (
 *         <div key={reward.id}>{reward.reason}</div>
 *       ))}
 *     </div>
 *   );
 * };
 * 
 * HOW TO EXTEND:
 * =============
 * 
 * 1. ADDING NEW STATE:
 *    - Add new properties to the RewardStore interface
 *    - Initialize them in the create() function
 * 
 * 2. ADDING NEW ACTIONS:
 *    - Add function signature to RewardStore interface
 *    - Implement the function in the create() callback
 *    - Follow the pattern: set loading, try operation, update state, handle errors
 * 
 * 3. ADDING COMPUTED VALUES:
 *    - Add getter functions that derive values from existing state
 *    - Example: getTotalPoints: () => get().rewards.reduce((sum, r) => sum + r.points, 0)
 * 
 * PERFORMANCE CONSIDERATIONS:
 * ==========================
 * 
 * - Zustand automatically optimizes re-renders
 * - Use selectors to subscribe to specific state slices
 * - Consider splitting large stores into smaller, focused stores
 * - Use immer for complex state updates if needed
 * 
 * ERROR HANDLING:
 * ==============
 * 
 * - All async operations are wrapped in try-catch blocks
 * - Errors are stored in the error state property
 * - Loading states are properly managed for all operations
 * - Functions return success/failure indicators where appropriate
 */

import { create } from 'zustand';
import { createReward, getUserRewards, getUserAchievements } from '../lib/supabase';

// TypeScript interface defining the store's shape
interface RewardStore {
  // STATE PROPERTIES
  rewards: any[];              // Array of rewards for the current user
  achievements: any[];         // Array of achievements earned by the current user
  loading: boolean;            // Indicates if any async operation is in progress
  error: string | null;        // Last error message, or null if no error
  
  // ACTIONS
  fetchUserRewards: (userId: string) => Promise<void>;
  fetchUserAchievements: (userId: string) => Promise<void>;
  awardPoints: (toUserId: string, type: string, points: number, reason: string) => Promise<boolean>;
}

/**
 * Creates the reward store using Zustand
 * 
 * STORE PATTERN:
 * - State is immutable (use set() to update)
 * - Actions can access current state with get()
 * - Async operations follow: loading -> try/catch -> update state
 */
export const useRewardStore = create<RewardStore>((set, get) => ({
  // INITIAL STATE
  rewards: [],
  achievements: [],
  loading: false,
  error: null,

  /**
   * Fetches all rewards for a specific user
   * 
   * @param userId - ID of the user to fetch rewards for
   * 
   * FLOW:
   * 1. Set loading to true and clear any previous errors
   * 2. Call the database function to get user rewards
   * 3. Update state with the fetched rewards
   * 4. Handle any errors that occur during the process
   * 5. Set loading to false when complete
   * 
   * ERROR HANDLING:
   * - Catches all errors and stores them in the error state
   * - Logs errors to console for debugging
   * - Ensures loading state is always reset
   */
  fetchUserRewards: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const rewards = await getUserRewards(userId);
      set({ rewards, loading: false });
    } catch (error) {
      console.error('Store: Error fetching rewards:', error);
      set({ 
        error: 'Failed to fetch rewards. Please try again.', 
        loading: false 
      });
    }
  },

  /**
   * Fetches all achievements for a specific user
   * 
   * @param userId - ID of the user to fetch achievements for
   * 
   * FLOW:
   * 1. Set loading to true and clear any previous errors
   * 2. Call the database function to get user achievements
   * 3. Update state with the fetched achievements
   * 4. Handle any errors that occur during the process
   * 5. Set loading to false when complete
   * 
   * FUTURE ENHANCEMENTS:
   * - Add caching to avoid repeated API calls
   * - Add pagination for users with many achievements
   * - Add filtering and sorting options
   */
  fetchUserAchievements: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const achievements = await getUserAchievements(userId);
      set({ achievements, loading: false });
    } catch (error) {
      console.error('Store: Error fetching achievements:', error);
      set({ 
        error: 'Failed to fetch achievements. Please try again.', 
        loading: false 
      });
    }
  },

  /**
   * Awards points to a user and updates the local state
   * 
   * @param toUserId - ID of the user receiving the points
   * @param type - Category of the award (excellent_teaching, etc.)
   * @param points - Number of points to award
   * @param reason - Detailed explanation for the award
   * @returns Promise<boolean> - True if successful, false if failed
   * 
   * FLOW:
   * 1. Set loading to true and clear any previous errors
   * 2. Call the database function to create the reward
   * 3. If successful, add the new reward to the local state
   * 4. Return success/failure indicator
   * 5. Handle any errors and update error state
   * 6. Set loading to false when complete
   * 
   * STATE UPDATE PATTERN:
   * - Uses functional update to access current state
   * - Prepends new reward to maintain newest-first ordering
   * - Only updates state if the database operation succeeds
   * 
   * BUSINESS LOGIC:
   * - Validates input parameters (handled by database layer)
   * - Enforces business rules (handled by database layer)
   * - Provides immediate UI feedback through state updates
   */
  awardPoints: async (toUserId: string, type: string, points: number, reason: string) => {
    set({ loading: true, error: null });
    try {
      // Attempt to create the reward in the database
      const reward = await createReward(toUserId, type, points, reason);
      
      if (reward) {
        // Success: Update local state with the new reward
        set((state) => ({
          rewards: [reward, ...state.rewards], // Prepend to maintain order
          loading: false
        }));
        return true;
      } else {
        // Database operation failed but didn't throw an error
        set({ 
          error: 'Failed to create reward. Please check your input and try again.', 
          loading: false 
        });
        return false;
      }
    } catch (error) {
      // Handle any errors that occurred during the operation
      console.error('Store: Error awarding points:', error);
      set({ 
        error: 'An unexpected error occurred while awarding points. Please try again.', 
        loading: false 
      });
      return false;
    }
  }

  // FUTURE ACTIONS TO IMPLEMENT:
  // ============================
  
  /**
   * Redeems points for a reward
   * 
   * redeemPoints: async (rewardId: string, pointsCost: number) => {
   *   set({ loading: true, error: null });
   *   try {
   *     const success = await redeemReward(rewardId, pointsCost);
   *     if (success) {
   *       // Update user's point balance
   *       // Add redemption to history
   *       set({ loading: false });
   *       return true;
   *     }
   *     return false;
   *   } catch (error) {
   *     set({ error: 'Failed to redeem reward', loading: false });
   *     return false;
   *   }
   * }
   */
  
  /**
   * Gets user's total points across all categories
   * 
   * getTotalPoints: () => {
   *   const { rewards } = get();
   *   return rewards.reduce((total, reward) => total + reward.points, 0);
   * }
   */
  
  /**
   * Gets points breakdown by category
   * 
   * getPointsByCategory: () => {
   *   const { rewards } = get();
   *   const breakdown = {};
   *   rewards.forEach(reward => {
   *     breakdown[reward.type] = (breakdown[reward.type] || 0) + reward.points;
   *   });
   *   return breakdown;
   * }
   */
  
  /**
   * Clears all error states
   * 
   * clearError: () => {
   *   set({ error: null });
   * }
   */
  
  /**
   * Resets the entire store to initial state
   * 
   * reset: () => {
   *   set({
   *     rewards: [],
   *     achievements: [],
   *     loading: false,
   *     error: null
   *   });
   * }
   */
}));

/**
 * USAGE EXAMPLES:
 * ==============
 * 
 * 1. BASIC USAGE IN COMPONENT:
 * 
 * const RewardsComponent = () => {
 *   const { rewards, loading, fetchUserRewards } = useRewardStore();
 *   
 *   useEffect(() => {
 *     fetchUserRewards('current-user-id');
 *   }, []);
 *   
 *   if (loading) return <Spinner />;
 *   
 *   return (
 *     <div>
 *       {rewards.map(reward => (
 *         <RewardCard key={reward.id} reward={reward} />
 *       ))}
 *     </div>
 *   );
 * };
 * 
 * 2. SELECTIVE SUBSCRIPTION (PERFORMANCE OPTIMIZATION):
 * 
 * const PointsDisplay = () => {
 *   const rewards = useRewardStore(state => state.rewards);
 *   const totalPoints = rewards.reduce((sum, r) => sum + r.points, 0);
 *   
 *   return <div>Total Points: {totalPoints}</div>;
 * };
 * 
 * 3. AWARDING POINTS:
 * 
 * const AwardButton = ({ teacherId }) => {
 *   const awardPoints = useRewardStore(state => state.awardPoints);
 *   
 *   const handleAward = async () => {
 *     const success = await awardPoints(
 *       teacherId,
 *       'excellent_teaching',
 *       5,
 *       'Outstanding explanation of complex concepts'
 *     );
 *     
 *     if (success) {
 *       toast.success('Points awarded successfully!');
 *     } else {
 *       toast.error('Failed to award points');
 *     }
 *   };
 *   
 *   return <button onClick={handleAward}>Award Points</button>;
 * };
 * 
 * TESTING:
 * =======
 * 
 * To test the store:
 * 
 * 1. Mock the database functions in tests
 * 2. Test each action independently
 * 3. Verify state updates correctly
 * 4. Test error handling scenarios
 * 5. Test loading states
 * 
 * Example test:
 * 
 * import { renderHook, act } from '@testing-library/react';
 * import { useRewardStore } from './rewardStore';
 * 
 * test('should award points successfully', async () => {
 *   const { result } = renderHook(() => useRewardStore());
 *   
 *   await act(async () => {
 *     const success = await result.current.awardPoints('user1', 'test', 5, 'test reason');
 *     expect(success).toBe(true);
 *     expect(result.current.rewards).toHaveLength(1);
 *   });
 * });
 */