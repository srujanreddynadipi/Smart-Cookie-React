import React, { useState } from 'react';
import { 
  Users, 
  Award, 
  BarChart2, 
  Settings, 
  Search,
  Download,
  Trash2,
  Edit,
  Plus,
  Filter,
  TrendingUp,
  Crown,
  Activity,
  Zap,
  Target,
  UserCheck,
  Clock,
  Star,
  Medal,
  Trophy,
  Sparkles
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  // Update state to include leaderboard
  const [activeTab, setActiveTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy data
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'student', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'teacher', status: 'active' },
    // Add more dummy users as needed
  ];

  const stats = {
    totalUsers: 1250,
    activeUsers: 890,
    tokensDistributed: 25000,
    averageEngagement: '78%'
  };

  const tabs = [
    { id: 'users', label: 'Users', icon: Users, color: 'purple' },
    { id: 'tokens', label: 'Token Management', icon: Zap, color: 'blue' },
    { id: 'analytics', label: 'Analytics', icon: BarChart2, color: 'green' },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, color: 'yellow' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'gray' }
  ];

  const getTabColorClasses = (color: string, isActive: boolean) => {
    const colors = {
      purple: isActive ? 'border-purple-500 text-purple-600 bg-purple-50' : 'text-gray-500 hover:text-purple-600',
      blue: isActive ? 'border-blue-500 text-blue-600 bg-blue-50' : 'text-gray-500 hover:text-blue-600',
      green: isActive ? 'border-green-500 text-green-600 bg-green-50' : 'text-gray-500 hover:text-green-600',
      yellow: isActive ? 'border-yellow-500 text-yellow-600 bg-yellow-50' : 'text-gray-500 hover:text-yellow-600',
      gray: isActive ? 'border-gray-500 text-gray-600 bg-gray-50' : 'text-gray-500 hover:text-gray-600'
    }
    return colors[color as keyof typeof colors];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Header */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <Crown className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">Manage users, tokens, and system analytics</p>
            </div>
          </div>
          
          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="bg-white/70 backdrop-blur-sm overflow-hidden shadow-lg rounded-2xl border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                      <dd className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm overflow-hidden shadow-lg rounded-2xl border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Tokens Distributed</dt>
                      <dd className="text-2xl font-bold text-gray-900">{stats.tokensDistributed.toLocaleString()}</dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm overflow-hidden shadow-lg rounded-2xl border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                      <UserCheck className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Active Users</dt>
                      <dd className="text-2xl font-bold text-gray-900">{stats.activeUsers.toLocaleString()}</dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full" style={{width: '71%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-sm overflow-hidden shadow-lg rounded-2xl border border-white/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
                      <BarChart2 className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Avg. Engagement</dt>
                      <dd className="text-2xl font-bold text-gray-900">{stats.averageEngagement}</dd>
                    </dl>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{width: '78%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Main Content */}
          <div className="bg-white/70 backdrop-blur-sm shadow-lg rounded-3xl border border-white/20">
            {/* Enhanced Tabs */}
            <div className="border-b border-gray-200/50">
              <nav className="flex -mb-px overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? getTabColorClasses(tab.color, true)
                        : getTabColorClasses(tab.color, false)
                    } whitespace-nowrap py-4 px-6 border-b-2 font-medium text-sm flex items-center space-x-2 transition-all duration-200 hover:border-gray-300`}
                  >
                    <tab.icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Enhanced Content */}
            <div className="p-8">
              {activeTab === 'users' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex-1 max-w-lg">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 bg-white/80 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                        />
                        <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button className="flex items-center px-4 py-3 border-2 border-gray-200 bg-white/60 backdrop-blur-sm rounded-xl text-sm font-medium text-gray-700 hover:bg-white/80 transition-all duration-200">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </button>
                      <button className="flex items-center px-4 py-3 border-2 border-gray-200 bg-white/60 backdrop-blur-sm rounded-xl text-sm font-medium text-gray-700 hover:bg-white/80 transition-all duration-200">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </button>
                      <button className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105">
                        <Plus className="h-4 w-4 mr-2" />
                        Add User
                      </button>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200/50">
                        <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                          <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                              Name
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                              Email
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                              Role
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200/50">
                          {users.map((user) => (
                            <tr key={user.id} className="hover:bg-blue-50/50 transition-colors duration-200">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                                    <span className="text-white font-semibold text-sm">{user.name.charAt(0)}</span>
                                  </div>
                                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-600">{user.email}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-600 capitalize">{user.role}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                  {user.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <div className="flex space-x-3">
                                  <button className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
                                    <Edit className="h-5 w-5" />
                                  </button>
                                  <button className="text-gray-400 hover:text-red-500 transition-colors duration-200">
                                    <Trash2 className="h-5 w-5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tokens' && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Token Management Coming Soon</h3>
                  <p className="text-gray-600 mb-8">This feature is currently under development.</p>
                  <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl">
                    <Clock className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="text-blue-800 font-medium">Expected Release: Q2 2025</span>
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                    <Activity className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard Coming Soon</h3>
                  <p className="text-gray-600 mb-8">Detailed analytics and reporting features are being developed.</p>
                  <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                    <span className="text-green-800 font-medium">Advanced Reports & Insights</span>
                  </div>
                </div>
              )}

              {activeTab === 'leaderboard' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center">
                        <Crown className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">Student Leaderboard</h2>
                        <p className="text-gray-600">Top performing students</p>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button className="flex items-center px-4 py-3 border-2 border-gray-200 bg-white/60 backdrop-blur-sm rounded-xl text-sm font-medium text-gray-700 hover:bg-white/80 transition-all duration-200">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </button>
                      <button className="flex items-center px-4 py-3 border-2 border-gray-200 bg-white/60 backdrop-blur-sm rounded-xl text-sm font-medium text-gray-700 hover:bg-white/80 transition-all duration-200">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </button>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-white/20 overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200/50">
                      <thead className="bg-gradient-to-r from-yellow-50 to-amber-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            <div className="flex items-center space-x-2">
                              <Trophy className="h-4 w-4" />
                              <span>Rank</span>
                            </div>
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            Student
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            Total Points
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            Level
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            Achievements
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/50">
                        {[
                          { rank: 1, name: 'John Doe', points: 1250, level: 'Gold', achievements: 15, color: 'from-yellow-400 to-amber-500' },
                          { rank: 2, name: 'Jane Smith', points: 1100, level: 'Silver', achievements: 12, color: 'from-gray-300 to-gray-500' },
                          { rank: 3, name: 'Mike Johnson', points: 950, level: 'Bronze', achievements: 10, color: 'from-amber-400 to-orange-500' },
                        ].map((student) => (
                          <tr key={student.rank} className="hover:bg-yellow-50/50 transition-colors duration-200">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center space-x-3">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${student.color} flex items-center justify-center`}>
                                  <span className="text-white font-bold">#{student.rank}</span>
                                </div>
                                {student.rank <= 3 && (
                                  <Medal className={`h-6 w-6 ${student.rank === 1 ? 'text-yellow-500' : student.rank === 2 ? 'text-gray-400' : 'text-amber-600'}`} />
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                                  <span className="text-white font-semibold text-sm">{student.name.charAt(0)}</span>
                                </div>
                                <div className="text-sm font-medium text-gray-900">{student.name}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center space-x-2">
                                <Sparkles className="h-4 w-4 text-purple-500" />
                                <span className="text-lg font-bold text-gray-900">{student.points}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                                ${student.level === 'Gold' ? 'bg-yellow-100 text-yellow-800' : 
                                  student.level === 'Silver' ? 'bg-gray-100 text-gray-800' : 
                                  'bg-amber-100 text-amber-800'}`}>
                                {student.level}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span>{student.achievements} badges</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center">
                    <Settings className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Settings Panel Coming Soon</h3>
                  <p className="text-gray-600 mb-8">System configuration options will be available here.</p>
                  <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl">
                    <Settings className="h-5 w-5 text-gray-600 mr-2" />
                    <span className="text-gray-800 font-medium">Advanced Configuration Tools</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};