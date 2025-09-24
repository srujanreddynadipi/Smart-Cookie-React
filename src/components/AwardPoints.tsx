import React, { useState } from 'react';
import { useRewardStore } from '../stores/rewardStore';

interface AwardPointsProps {
  teacherId: string;
}

const AWARD_CATEGORIES = [
  { id: 'excellent_teaching', label: 'Excellent Teaching', points: 5 },
  { id: 'helpful_feedback', label: 'Helpful Feedback', points: 3 },
  { id: 'quick_response', label: 'Quick Response', points: 2 },
  { id: 'creative_lessons', label: 'Creative Lessons', points: 4 },
  { id: 'extra_support', label: 'Extra Support', points: 3 }
];

export const AwardPoints: React.FC<AwardPointsProps> = ({ teacherId }) => {
  const [category, setCategory] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const awardPoints = useRewardStore(state => state.awardPoints);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!category) {
      setError('Please select a category');
      return;
    }

    if (reason.length < 50) {
      setError('Please provide a detailed reason (minimum 50 characters)');
      return;
    }

    const selectedCategory = AWARD_CATEGORIES.find(c => c.id === category);
    if (!selectedCategory) return;

    try {
      const result = await awardPoints(
        teacherId,
        category,
        selectedCategory.points,
        reason
      );

      if (result) {
        setSuccess('Points awarded successfully!');
        setCategory('');
        setReason('');
      } else {
        setError('Failed to award points. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Award Points to Teacher</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select a category</option>
            {AWARD_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label} ({cat.points} points)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reason
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please provide a detailed reason for awarding these points..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <p className="mt-1 text-sm text-gray-500">
            {reason.length}/50 characters (minimum)
          </p>
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          Award Points
        </button>
      </form>
    </div>
  );
};