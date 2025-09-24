import React, { useState } from 'react';
import { Award, Gift, Book, Star, Trophy } from 'lucide-react';

const REWARD_OPTIONS = [
  {
    id: 'digital_badge',
    name: 'Digital Badge',
    points: 10,
    icon: <Award className="h-6 w-6 text-primary-600" />,
    description: 'Earn a special digital badge for your profile'
  },
  {
    id: 'teaching_credits',
    name: 'Teaching Resource Credits',
    points: 25,
    icon: <Book className="h-6 w-6 text-primary-600" />,
    description: 'Credits for teaching resources and materials'
  },
  {
    id: 'pd_points',
    name: 'Professional Development Points',
    points: 50,
    icon: <Star className="h-6 w-6 text-primary-600" />,
    description: 'Points towards professional development courses'
  },
  {
    id: 'teacher_spotlight',
    name: 'Featured Teacher Spotlight',
    points: 75,
    icon: <Trophy className="h-6 w-6 text-primary-600" />,
    description: 'Get featured on our teacher spotlight section'
  },
  {
    id: 'classroom_supplies',
    name: 'Custom Classroom Supplies',
    points: 100,
    icon: <Gift className="h-6 w-6 text-primary-600" />,
    description: 'Choose custom supplies for your classroom'
  }
];

export const RedeemPoints: React.FC = () => {
  const [selectedReward, setSelectedReward] = useState<string | null>(null);
  const currentPoints = 150; // This should come from your state management

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Available Rewards</h2>
          <div className="bg-primary-50 px-4 py-2 rounded-full">
            <span className="text-primary-700 font-semibold">
              {currentPoints} points available
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REWARD_OPTIONS.map((reward) => (
            <div
              key={reward.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                selectedReward === reward.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              } ${currentPoints < reward.points ? 'opacity-50' : ''}`}
              onClick={() => currentPoints >= reward.points && setSelectedReward(reward.id)}
            >
              <div className="flex items-start">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                  {reward.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{reward.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                  <div className="flex items-center">
                    <span className="text-primary-600 font-semibold">{reward.points} points</span>
                    {currentPoints < reward.points && (
                      <span className="ml-2 text-sm text-red-600">
                        ({reward.points - currentPoints} more points needed)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedReward && (
          <div className="mt-6">
            <button
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              onClick={() => {
                // Handle redemption
                alert('Reward redeemed successfully!');
                setSelectedReward(null);
              }}
            >
              Redeem Selected Reward
            </button>
          </div>
        )}
      </div>
    </div>
  );
};