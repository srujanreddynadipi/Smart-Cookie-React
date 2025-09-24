import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Calendar, 
  Clock, 
  Heart, 
  Star, 
  Zap,
  TrendingUp,
  Trophy,
  Target,
  Sparkles,
  Gift,
  Users,
  BookOpen,
  ChevronRight,
  Plus,
  Activity,
  ArrowUpRight
} from 'lucide-react';

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count}</span>;
};

// Glass Card Component
const GlassCard = ({ children, className = "", gradient = "bg-white/20", blur = "backdrop-blur-lg" }) => (
  <div className={`${gradient} ${blur} border border-white/20 rounded-3xl shadow-2xl ${className}`}>
    {children}
  </div>
);

// Point Card Component
const PointCard = ({ icon: Icon, points, label, gradient, iconColor, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <GlassCard className={`relative overflow-hidden group hover:scale-105 transition-all duration-500 cursor-pointer p-6`}>
        {/* Gradient Background */}
        <div className={`absolute inset-0 ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
        
        {/* Sparkle Effect */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles className={`h-4 w-4 ${iconColor}`} />
        </div>
        
        {/* Content */}
        <div className="relative text-center space-y-3">
          {/* Icon Container */}
          <div className={`relative mx-auto w-16 h-16 rounded-2xl ${gradient} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
            <Icon className={`h-8 w-8 ${iconColor}`} />
            
            {/* Pulse Ring */}
            <div className={`absolute inset-0 rounded-2xl ${gradient} opacity-30 animate-pulse`} />
          </div>
          
          {/* Points */}
          <div className={`text-3xl font-black ${iconColor.replace('text-', 'text-')} tracking-tight`}>
            <AnimatedCounter value={points} />
          </div>
          
          {/* Label */}
          <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            {label}
          </div>
          
          {/* Trend Indicator */}
          <div className="flex items-center justify-center space-x-1 text-emerald-500">
            <TrendingUp className="h-3 w-3" />
            <span className="text-xs font-medium">+12%</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

// Activity Item Component
const ActivityItem = ({ icon: Icon, title, description, time, gradient, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
      <GlassCard className="group hover:scale-[1.02] transition-all duration-300 cursor-pointer p-6">
        <div className="flex items-start space-x-4">
          {/* Icon */}
          <div className={`relative flex-shrink-0 w-12 h-12 rounded-xl ${gradient} flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
            <Icon className="h-6 w-6 text-white" />
            <div className={`absolute inset-0 rounded-xl ${gradient} opacity-50 animate-pulse`} />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                {title}
              </h3>
              <div className="flex items-center space-x-1 text-gray-500 text-sm">
                <Clock className="h-3 w-3" />
                <span>{time}</span>
              </div>
            </div>
            <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
              {description}
            </p>
          </div>
          
          {/* Arrow */}
          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </GlassCard>
    </div>
  );
};

export const StudentDashboard = () => {
  const [totalPoints, setTotalPoints] = useState(0);
  const [userName, setUserName] = useState('Student');

  const pointsData = [
    { icon: Clock, points: 75, label: 'Green Points', gradient: 'bg-gradient-to-br from-emerald-400 to-green-600', iconColor: 'text-emerald-600' },
    { icon: Award, points: 124, label: 'Blue Points', gradient: 'bg-gradient-to-br from-blue-400 to-indigo-600', iconColor: 'text-blue-600' },
    { icon: Star, points: 86, label: 'Brown Points', gradient: 'bg-gradient-to-br from-amber-400 to-orange-600', iconColor: 'text-amber-600' },
    { icon: Zap, points: 45, label: 'Water Points', gradient: 'bg-gradient-to-br from-cyan-400 to-blue-500', iconColor: 'text-cyan-600' },
    { icon: Heart, points: 62, label: 'Yellow Points', gradient: 'bg-gradient-to-br from-yellow-400 to-amber-500', iconColor: 'text-yellow-600' },
    { icon: Trophy, points: 38, label: 'Purple Points', gradient: 'bg-gradient-to-br from-purple-400 to-violet-600', iconColor: 'text-purple-600' }
  ];

  const activities = [
    {
      icon: Clock,
      title: "Green Points Earned!",
      description: "Completed math assignment on time - keep up the excellent work!",
      time: "2h ago",
      gradient: "bg-gradient-to-r from-emerald-500 to-green-600"
    },
    {
      icon: Award,
      title: "Blue Points Achievement",
      description: "Ms. Sharma awarded you for helping classmates with their project",
      time: "1d ago",
      gradient: "bg-gradient-to-r from-blue-500 to-indigo-600"
    },
    {
      icon: Trophy,
      title: "Weekly Goal Reached!",
      description: "You've successfully completed all weekly targets",
      time: "2d ago",
      gradient: "bg-gradient-to-r from-purple-500 to-violet-600"
    }
  ];

  useEffect(() => {
    const total = pointsData.reduce((sum, item) => sum + item.points, 0);
    setTotalPoints(total);
    
    // Get user name from localStorage
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setUserName(storedUserName);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      {/* Header Section */}
      <div className="mb-8">
        <GlassCard className="p-8 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Welcome back, {userName}! 🎉
              </h1>
              <p className="text-gray-600 text-lg">Track your progress and achievements</p>
            </div>
            
            <GlassCard className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-6 text-center">
              <div className="text-3xl font-black text-blue-600 mb-1">
                <AnimatedCounter value={totalPoints} />
              </div>
              <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                Total Points
              </div>
              <div className="flex items-center justify-center mt-2 text-emerald-500">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-xs font-medium ml-1">+15% this week</span>
              </div>
            </GlassCard>
          </div>
        </GlassCard>
      </div>

      {/* Points Summary Grid */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Points Overview</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {pointsData.map((point, index) => (
            <PointCard
              key={point.label}
              {...point}
              delay={index * 100}
            />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Recent Activity</h2>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
            <span>View All</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <ActivityItem
              key={index}
              {...activity}
              delay={index * 150}
            />
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Upcoming Events</h2>
          </div>
        </div>
        
        <GlassCard className="group hover:scale-[1.02] transition-all duration-500 cursor-pointer p-8 bg-gradient-to-r from-orange-500/10 to-red-500/10">
          <div className="flex items-start space-x-6">
            {/* Event Icon */}
            <div className="relative w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
              <Calendar className="h-8 w-8 text-white" />
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl opacity-50 animate-pulse" />
            </div>
            
            {/* Event Details */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                Science Fair 2025
              </h3>
              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">July 15, 2025 • 10:00 AM</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Showcase your scientific innovations and compete for amazing prizes! 
                This is your opportunity to shine and earn up to 100 bonus points.
              </p>
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <Plus className="h-4 w-4" />
                  <span>Register Now</span>
                </button>
                
                <div className="flex items-center space-x-2 text-emerald-600 font-semibold">
                  <Gift className="h-5 w-5" />
                  <span>Up to 100 points</span>
                </div>
              </div>
            </div>
            
            {/* Arrow */}
            <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-2 transition-all duration-300" />
          </div>
        </GlassCard>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8">
        <button className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-blue-500/50">
          <Plus className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
};