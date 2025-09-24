import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Gift,
  Plus,
  ArrowUpRight,
  Clock,
  Zap,
  History
} from 'lucide-react';
import { 
  pointsService,
  StudentPoints,
  TeacherPoints,
  PointsLog
} from '../services/pointsService';

// Glass Card Component
const GlassCard = ({ children, className = "", gradient = "bg-white/20", blur = "backdrop-blur-lg" }: {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  blur?: string;
}) => (
  <div className={`${gradient} ${blur} border border-white/20 rounded-3xl shadow-2xl ${className}`}>
    {children}
  </div>
);

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2000 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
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

// Point Card Component
const PointCard = ({ icon: Icon, points, label, gradient, iconColor, delay = 0 }: {
  icon: React.ComponentType<{ className?: string }>;
  points: number;
  label: string;
  gradient: string;
  iconColor: string;
  delay?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
      <GlassCard className={`relative overflow-hidden group hover:scale-105 transition-all duration-500 cursor-pointer p-6`}>
        {/* Background Decoration */}
        <div className={`absolute top-0 right-0 w-24 h-24 ${gradient} opacity-10 rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-500`} />
        
        {/* Icon */}
        <div className={`relative flex items-center justify-center w-12 h-12 rounded-xl ${gradient} mb-4 group-hover:rotate-12 transition-transform duration-300`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        
        {/* Content */}
        <div className="relative">
          <div className="text-3xl font-black text-gray-800 mb-1">
            <AnimatedCounter value={points} />
          </div>
          <div className={`text-sm font-semibold ${iconColor} uppercase tracking-wide`}>
            {label}
          </div>
        </div>
        
        {/* Hover Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
      </GlassCard>
    </div>
  );
};

// Points Log Item Component
const PointsLogItem = ({ entry, delay = 0 }: { entry: PointsLog; delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
      <GlassCard className="group hover:scale-[1.02] transition-all duration-300 cursor-pointer p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className={`w-3 h-3 rounded-full ${entry.sc_point > 0 ? 'bg-green-400' : 'bg-red-400'}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-800">{entry.activity_name || 'Points Transaction'}</h3>
              <p className="text-xs text-gray-500">{entry.reason || entry.reason_text || 'No reason provided'}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium text-blue-600 bg-blue-50`}>
                  Points
                </span>
                <span className="text-xs text-gray-400">{entry.point_date}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-lg font-bold ${entry.sc_point > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {entry.sc_point > 0 ? '+' : ''}{entry.sc_point}
            </div>
            <div className="text-xs text-gray-400">{entry.teacher_name || 'System'}</div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

// Assign Points Form Component
const AssignPointsForm = ({ onAssign, isLoading }: { onAssign: (data: any) => void; isLoading: boolean }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    pointType: 'Blue Points',
    points: '',
    reason: '',
    activity: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAssign(formData);
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
        <Plus className="h-5 w-5 mr-2 text-blue-600" />
        Assign Points
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student ID/PRN</label>
          <input
            type="text"
            value={formData.studentId}
            onChange={(e) => setFormData(prev => ({ ...prev, studentId: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter student ID or PRN"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Point Type</label>
          <select
            value={formData.pointType}
            onChange={(e) => setFormData(prev => ({ ...prev, pointType: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Blue Points">Blue Points</option>
            <option value="Green Points">Green Points</option>
            <option value="Brown Points">Brown Points</option>
            <option value="Water Points">Water Points</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
          <input
            type="number"
            value={formData.points}
            onChange={(e) => setFormData(prev => ({ ...prev, points: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter points amount"
            min="1"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Activity</label>
          <input
            type="text"
            value={formData.activity}
            onChange={(e) => setFormData(prev => ({ ...prev, activity: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Activity name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
          <textarea
            value={formData.reason}
            onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Reason for assigning points"
            rows={3}
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Assigning...' : 'Assign Points'}
        </button>
      </form>
    </GlassCard>
  );
};

// Main Points Management Component
export const PointsManagement: React.FC = () => {
  const [userType, setUserType] = useState<string>('');
  const [studentPoints, setStudentPoints] = useState<StudentPoints | null>(null);
  const [teacherPoints, setTeacherPoints] = useState<TeacherPoints | null>(null);
  const [pointsLog, setPointsLog] = useState<PointsLog[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Get user data from localStorage
    const storedUserType = localStorage.getItem('userType') || 'student';
    
    setUserType(storedUserType);

    // Load initial data
    loadPointsData(storedUserType);
  }, []);

  const loadPointsData = async (type: string) => {
    setIsLoading(true);
    try {
      if (type === 'student') {
        const points = await pointsService.getStudentPoints();
        setStudentPoints(points);
      } else if (type === 'teacher') {
        const points = await pointsService.getTeacherPoints();
        setTeacherPoints(points);
      }
      
      // Load points logs
      const logs = await pointsService.getPointsLogs();
      setPointsLog(logs);
      
    } catch (error) {
      console.error('Error loading points data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssignPoints = async (formData: any) => {
    setIsLoading(true);
    try {
      const success = await pointsService.assignPoints({
        User_Std_id: formData.studentId,
        activity_id: 1, // You can map this from activities
        reward_value: parseInt(formData.points),
        User_date: new Date().toISOString().split('T')[0],
        point_type: formData.pointType,
        Comment: formData.reason
      });

      if (success) {
        alert('Points assigned successfully!');
        // Reload data
        loadPointsData(userType);
      } else {
        alert('Failed to assign points. Please try again.');
      }
    } catch (error) {
      console.error('Error assigning points:', error);
      alert('An error occurred while assigning points.');
    } finally {
      setIsLoading(false);
    }
  };

  const pointsData = studentPoints ? [
    { icon: Clock, points: studentPoints.green_points, label: 'Green Points', gradient: 'bg-gradient-to-br from-emerald-400 to-green-600', iconColor: 'text-emerald-600' },
    { icon: Zap, points: studentPoints.water_points, label: 'Water Points', gradient: 'bg-gradient-to-br from-cyan-400 to-blue-500', iconColor: 'text-cyan-600' },
  ] : [];

  const totalPoints = studentPoints ? 
    (studentPoints.green_points + studentPoints.water_points) :
    teacherPoints ? 
    (teacherPoints.blue_points + teacherPoints.water_points + teacherPoints.gift_points.available) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <GlassCard className="p-8 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Points Management
              </h1>
              <p className="text-gray-600 text-lg">
                {userType === 'student' ? 'Track your points and achievements' : 'Manage and assign points to students'}
              </p>
            </div>
            
            {(studentPoints || teacherPoints) && (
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
            )}
          </div>
        </GlassCard>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="flex space-x-4">
          {['overview', 'history', userType === 'teacher' ? 'assign' : 'share'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white/20 backdrop-blur-sm text-gray-700 hover:bg-white/30'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <>
          {/* Points Cards for Students */}
          {userType === 'student' && pointsData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {pointsData.map((item, index) => (
                <PointCard
                  key={index}
                  icon={item.icon}
                  points={item.points}
                  label={item.label}
                  gradient={item.gradient}
                  iconColor={item.iconColor}
                  delay={index * 100}
                />
              ))}
            </div>
          )}

          {/* Teacher Points Overview */}
          {userType === 'teacher' && teacherPoints && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <PointCard
                icon={Award}
                points={teacherPoints.blue_points}
                label="Blue Points"
                gradient="bg-gradient-to-br from-blue-400 to-indigo-600"
                iconColor="text-blue-600"
              />
              <PointCard
                icon={Zap}
                points={teacherPoints.water_points}
                label="Water Points"
                gradient="bg-gradient-to-br from-cyan-400 to-blue-500"
                iconColor="text-cyan-600"
              />
              <PointCard
                icon={Gift}
                points={teacherPoints.gift_points.available}
                label="Gift Points"
                gradient="bg-gradient-to-br from-emerald-400 to-green-600"
                iconColor="text-emerald-600"
              />
            </div>
          )}
        </>
      )}

      {activeTab === 'history' && (
        <div className="space-y-6">
          {/* Points Log */}
          {pointsLog.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <History className="h-5 w-5 mr-2 text-blue-600" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {pointsLog.map((entry, index) => (
                  <PointsLogItem key={entry.id} entry={entry} delay={index * 100} />
                ))}
              </div>
            </div>
          )}

          {/* No data message */}
          {pointsLog.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <GlassCard className="p-8">
                <History className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Activity Yet</h3>
                <p className="text-gray-500">
                  {userType === 'student' 
                    ? 'Your points activity will appear here once you start earning points.'
                    : 'Points assignment activity will appear here.'
                  }
                </p>
              </GlassCard>
            </div>
          )}
        </div>
      )}

      {activeTab === 'assign' && userType === 'teacher' && (
        <div className="max-w-md mx-auto">
          <AssignPointsForm onAssign={handleAssignPoints} isLoading={isLoading} />
        </div>
      )}

      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
          <GlassCard className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-700 font-medium">Loading points data...</p>
          </GlassCard>
        </div>
      )}
    </div>
  );
};
