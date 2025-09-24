import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home,
  Users,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  School,
  UserCheck,
  UsersIcon,
  UserPlus,
  Group,
  ShieldCheck
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const API_BASE_URL = 'http://your-api-server.com'; // Change this to match your API server

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenuItem, setActiveMenuItem] = useState('overview');
  
  const menuItems = [
    {
      id: 'overview',
      icon: <Home className="h-5 w-5" />,
      label: 'Overview'
    },
    {
      id: 'users',
      icon: <Users className="h-5 w-5" />,
      label: 'Users'
    },
    {
      id: 'leaderboard',
      icon: <TrendingUp className="h-5 w-5" />,
      label: 'Leaderboard'
    },
    {
      id: 'notifications',
      icon: <Bell className="h-5 w-5" />,
      label: 'Notifications',
      badge: 3
    },
    {
      id: 'settings',
      icon: <Settings className="h-5 w-5" />,
      label: 'Settings'
    }
  ];

  const handleMenuClick = (menuId: string) => {
    setActiveMenuItem(menuId);
  };

  const handleLogout = () => {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  const statsData = [
    { 
      title: "No. of Schools", 
      value: "34017", 
      icon: <School className="h-6 w-6 text-indigo-600" />,
      colorClass: "text-indigo-700"
    },
    { 
      title: "No. of Teachers", 
      value: "6416", 
      icon: <UserCheck className="h-6 w-6 text-emerald-600" />,
      colorClass: "text-emerald-700"
    },
    { 
      title: "No. of Students", 
      value: "1676", 
      icon: <UsersIcon className="h-6 w-6 text-blue-600" />,
      colorClass: "text-blue-700"
    },
    { 
      title: "No. of Sponsors", 
      value: "1114", 
      icon: <UserPlus className="h-6 w-6 text-violet-600" />,
      colorClass: "text-violet-700"
    },
    { 
      title: "No. of Parents", 
      value: "3652", 
      icon: <Users className="h-6 w-6 text-fuchsia-600" />,
      colorClass: "text-fuchsia-700"
    },
    { 
      title: "No. of Staff", 
      value: "63", 
      icon: <ShieldCheck className="h-6 w-6 text-rose-600" />,
      colorClass: "text-rose-700"
    },
    { 
      title: "No. of Groups", 
      value: "46", 
      icon: <Group className="h-6 w-6 text-cyan-600" />,
      colorClass: "text-cyan-700"
    }
  ];

  // Add this interface and data
  interface StudentData {
    rank: number;
    name: string;
    school: string;
    points: number;
  }

  const studentData: StudentData[] = [
    {
      rank: 1,
      name: "Saumya Pani",
      school: "College Of Engineering Pune",
      points: 2129161
    },
    {
      rank: 2,
      name: "BluePlanet10 MID10 LAST10",
      school: "",
      points: 94321
    },
    {
      rank: 3,
      name: "11928 MID28 LAST28",
      school: "",
      points: 68224
    },
    {
      rank: 4,
      name: "test t test",
      school: "College Of Engineering Pune",
      points: 39240
    },
    {
      rank: 5,
      name: "abhishek Roka",
      school: "PVP College",
      points: 6542
    },
    {
      rank: 6,
      name: "Madhuri V Deshmukh",
      school: "College Of Engineering Pune",
      points: 6540
    },
    {
      rank: 7,
      name: "test",
      school: "College Of Engineering Pune",
      points: 6290
    }
  ];

  // Add this component for the leaderboard section
  const LeaderboardContent = () => {
    // Add these new states
    const [apiStudents, setApiStudents] = useState<ApiStudent[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Add useEffect for API call
    useEffect(() => {
      fetchStudents();
    }, []);

    const fetchStudents = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/core/Version3/getStudentInfo_V1.php`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            t_id: '8900',
            school_id: '119',
            input_id: '0'
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        if (result.status) {
          setApiStudents(result.data || []);
        } else {
          setError(result.message || 'Failed to fetch student data');
        }
      } catch (err) {
        console.error('API Error:', err);
        setError('An error occurred while fetching students. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    // Sample data for charts
    const userData = [
      { name: "Kankshwar Akhil", taskCount: 3, hours: 45 },
      { name: "Harsha Chaudhary", taskCount: 2.8, hours: 42 },
      { name: "Bala Dhanushya T", taskCount: 2.5, hours: 40 },
      { name: "Mohnmad sufian", taskCount: 2.3, hours: 38 },
      { name: "Mridumay Saha", taskCount: 2.2, hours: 35 },
      { name: "Animesh Srivastava", taskCount: 2, hours: 32 }
    ];

    const taskTypeData = [
      { name: "Collect Indian College Club Data", value: 3 },
      { name: "Data Scrapping", value: 2.5 },
      { name: "Report Making", value: 2.3 },
      { name: "CJN", value: 2 },
      { name: "Adding USA College Details", value: 1.8 }
    ];

    const COLORS = {
      hours: '#FFD700',
      tasks: '#82ca9d',
      pie: ['#8884d8', '#83a6ed', '#8dd1e1', '#82ca9d', '#a4de6c']
    };

    const renderErrorState = () => (
      <div className="text-center py-8">
        <div className="text-red-500 mb-4">{error}</div>
        <button 
          onClick={() => {
            setError(null);
            fetchStudents();
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    );

    const renderLoadingState = () => (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading students...</span>
      </div>
    );

    return (
      <div className="space-y-8">
        {/* Task Analysis Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Task Analysis</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Task Count Bar Chart */}
            <div className="bg-white p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Task Count by User</h3>
              <BarChart width={500} height={300} data={userData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="taskCount" fill={COLORS.tasks} name="Task Count" />
              </BarChart>
            </div>

            {/* Hours Spent Bar Chart */}
            <div className="bg-white p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Hours Spent by User</h3>
              <BarChart width={500} height={300} data={userData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="hours" fill={COLORS.hours} name="Hours" />
              </BarChart>
            </div>

            {/* Task Type Distribution Pie Chart */}
            <div className="bg-white p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Task Type Distribution</h3>
              <PieChart width={400} height={400}>
                <Pie
                  data={taskTypeData}
                  cx={200}
                  cy={200}
                  labelLine={false}
                  outerRadius={150}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {taskTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS.pie[index % COLORS.pie.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          </div>
        </div>

        {/* Existing Leaderboard Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Leaderboard Rankings</h2>
            <div className="flex gap-4">
              <select className="border rounded-lg p-2">
                <option>All Time</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tasks</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hours</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {userData.map((user, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.taskCount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.hours}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-primary-600 h-2.5 rounded-full"
                          style={{ width: `${(user.taskCount / 3) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">API Student Rankings</h2>
          </div>

          {isLoading && renderLoadingState()}
          {error && renderErrorState()}
          {!isLoading && !error && apiStudents.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              No students found
            </div>
          )}
          {!isLoading && !error && apiStudents.length > 0 && (
            <div className="overflow-x-auto mb-8">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">School</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {apiStudents.map((student, index) => (
                    <tr key={student.id || index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">{student.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{student.school}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{student.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Chart and other content can be added here if needed */}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar - keeping original styling */}
      <div className="w-64 bg-white shadow-lg overflow-y-auto">
       
        {/* User Profile Section */}
        <div className="p-4 border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">AD</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">admin@smartcookie.in</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id)}
              className={`w-full flex items-center px-4 py-3 text-sm ${
                activeMenuItem === item.id
                  ? 'bg-green-50 text-green-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 w-64 p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <LogOut className="h-5 w-5" />
            <span className="ml-3">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content Area with fixed scroll */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6 overflow-y-auto">
          {activeMenuItem === 'overview' ? (
            // Dashboard Content
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {statsData.map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-8 border border-slate-200"
                >
                  <div className="flex flex-col items-center">
                    <div className="mb-4">
                      {stat.icon}
                    </div>
                    <h2 className={`text-lg font-medium mb-3 ${stat.colorClass}`}>
                      {stat.title}
                    </h2>
                    <p className={`text-4xl font-bold ${stat.colorClass}`}>
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : activeMenuItem === 'leaderboard' ? (
            // Leaderboard Content
            <LeaderboardContent />
          ) : null}
        </div>
      </div>
    </div>
  );
};

// Add after existing interfaces
interface ApiStudent {
  id: string;
  name: string;
  school: string;
  points: number;
}