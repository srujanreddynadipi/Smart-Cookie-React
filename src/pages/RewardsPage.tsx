import React from 'react';
import { Award, Gift, Star } from 'lucide-react';

interface RewardCardProps {
  title: string;
  points: number;
  description: string;
  icon: React.ReactNode;
  pointType: string;
  delay?: number;
}

const RewardCard: React.FC<RewardCardProps> = ({ title, points, description, icon, pointType, delay = 0 }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all hover:shadow-xl hover:-translate-y-2 animate-on-scroll opacity-0 duration-1000"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="p-6">
        <div className="flex items-center mb-4">
          <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{pointType}</p>
          </div>
        </div>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-600">{points} points</span>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
            Redeem
          </button>
        </div>
      </div>
    </div>
  );
};

export const RewardsPage: React.FC = () => {
  const rewards = [
    {
      title: "Excellence Certificate",
      points: 50,
      description: "Digital certificate recognizing academic excellence and achievement",
      icon: <Award className="h-6 w-6 text-primary-600" />,
      pointType: "Green Points",
    },
    {
      title: "School Store Voucher",
      points: 100,
      description: "Voucher for school supplies and merchandise",
      icon: <Gift className="h-6 w-6 text-primary-600" />,
      pointType: "Blue Points",
    },
    {
      title: "Achievement Badge",
      points: 75,
      description: "Digital badge for your student profile",
      icon: <Star className="h-6 w-6 text-primary-600" />,
      pointType: "Brown Points",
    },
    {
      title: "Lunch Voucher",
      points: 150,
      description: "Free lunch voucher for the school cafeteria",
      icon: <Gift className="h-6 w-6 text-primary-600" />,
      pointType: "Water Points",
    },
    {
      title: "Special Recognition",
      points: 200,
      description: "Special mention in school assembly",
      icon: <Award className="h-6 w-6 text-primary-600" />,
      pointType: "Yellow Points",
    },
    {
      title: "Innovation Award",
      points: 250,
      description: "Recognition for creative thinking and innovation",
      icon: <Star className="h-6 w-6 text-primary-600" />,
      pointType: "Purple Points",
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Available Rewards</h1>
          <p className="text-xl text-gray-600">
            Redeem your points for exciting rewards and recognition. Each reward is carefully selected to motivate and inspire excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rewards.map((reward, index) => (
            <RewardCard 
              key={reward.title}
              {...reward}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </div>
  );
};