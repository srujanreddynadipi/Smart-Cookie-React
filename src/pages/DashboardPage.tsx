import React, { useState, useEffect } from 'react';
import { 
  Award, 
  BarChart2, 
  Bell, 
  Gift, 
  Mail, 
  Settings, 
  User,
  LogOut,
  Book,
  Users,
  School,
  FileText,
  Ticket,
  UserPlus,
  BookOpen,
  PlusSquare,
  Map,
  MessageSquare,
  Video,
  Monitor,
  Star,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Home
} from 'lucide-react';
import { FolderPlus } from 'react-feather';
import { useNavigate, useLocation } from 'react-router-dom';

// Import components
import { AwardPoints } from '../components/AwardPoints';
import { RedeemPoints } from '../components/RedeemPoints';

// Import dashboard components
import { StudentDashboard } from './Student/StudentDashboard';

// Glass Card Component
const GlassCard = ({ children, className = "", gradient = "bg-white/20", blur = "backdrop-blur-lg", hover = true }) => (
  <div className={`${gradient} ${blur} border border-white/20 rounded-2xl shadow-xl ${hover ? 'hover:shadow-2xl hover:scale-[1.02] transition-all duration-300' : ''} ${className}`}>
    {children}
  </div>
);

// Glass Button Component
const GlassButton = ({ children, variant = "default", className = "", onClick, active = false, ...props }) => {
  const [isPressed, setIsPressed] = useState(false);
  
  const baseClasses = "transition-all duration-300 font-medium rounded-xl border border-white/20";
  const variantClasses = {
    default: active 
      ? 'bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-blue-700 shadow-lg backdrop-blur-lg' 
      : 'bg-white/10 backdrop-blur-sm text-gray-700 hover:bg-white/20 hover:text-blue-600',
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg',
    danger: 'bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700 shadow-lg'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${isPressed ? 'scale-95' : ''} ${className}`}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

// Animated Dropdown Component
const AnimatedDropdown = ({ 
  icon: Icon, 
  label, 
  items, 
  onItemClick, 
  isActive = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full">
      <GlassButton
        className="w-full flex items-center px-3 py-2 text-left"
        active={isActive}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
        <span className="flex-1 text-sm font-medium">{label}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </GlassButton>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 mt-1 z-[100] animate-fadeIn">
          <GlassCard className="py-1 bg-white/95 backdrop-blur-xl shadow-lg border border-white/30">
            {items.map((item, index) => (
              <button
                key={item.id}
                onClick={() => {
                  onItemClick(item.href);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-white/30 hover:text-blue-600 transition-all duration-200 block"
              >
                {item.label}
              </button>
            ))}
          </GlassCard>
        </div>
      )}
    </div>
  );
};

// Sidebar Item Component
const SidebarItem = ({ icon: Icon, label, badge, active, onClick }) => (
  <GlassButton
    className="w-full flex items-center px-3 py-2 text-left"
    active={active}
    onClick={onClick}
  >
    <Icon className={`h-4 w-4 mr-3 flex-shrink-0 ${active ? 'text-blue-600' : 'group-hover:text-blue-500'} transition-colors duration-200`} />
    <span className="flex-1 text-sm font-medium">{label}</span>
    {badge && (
      <span className="ml-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-[1.2rem] text-center flex-shrink-0">
        {badge}
      </span>
    )}
  </GlassButton>
);

// Main Dashboard Page Component
export const DashboardPage: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const userType = localStorage.getItem('userType') || 'student';

  // Add useEffect to handle admin navigation
  useEffect(() => {
    if (userType === 'admin') {
      navigate('/admin-dashboard');
    }
  }, [userType, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'aicte-feedback') {
      navigate('/aicte-feedback', { replace: true });
    }
    // For rewards, just set the active tab - no navigation needed
    // as it will show StudentDashboard content
  };

  const handleNavigate = (href: string) => {
    navigate(href);
  };

  const getDashboardContent = () => {
    switch(activeTab) {
      case 'award':
        return <AwardPoints teacherId="teacher-123" />;
      case 'redeem':
        return <RedeemPoints />;
      case 'overview':
        return getOverviewContent();
      case 'rewards':
        // Show StudentDashboard for My Rewards
        return <StudentDashboard />;
      default:
        return (
          <GlassCard className="p-8 min-h-[400px] flex items-center justify-center bg-white/30">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Coming Soon
              </h2>
              <p className="text-gray-600 mb-6">
                This amazing feature is currently under development.
              </p>
              <GlassButton variant="primary" className="px-6 py-3" onClick={() => {}}>
                Get Notified
              </GlassButton>
            </div>
          </GlassCard>
        );
    }
  };

  const getOverviewContent = () => {
    // Always return StudentDashboard as the default for all user types
    return <StudentDashboard />;
  };

  // Dropdown configurations
  const pointsDropdownItems = [
    { id: 'overview', label: 'Points Overview', href: '/points/overview' },
    { id: 'share', label: 'Share Points', href: '/points/share-points' },
    { id: 'thanq', label: 'ThanQ Points', href: '/points/thanq-points' },
    { id: 'purchase', label: 'Purchase Points', href: '/points/purchase-points' },
    { id: 'motivation', label: 'Self Motivation', href: '/points/self-motivation' },
    { id: 'soft', label: 'Soft Rewards', href: '/points/soft-rewards' },
  ];

  const logsDropdownItems = [
    { id: 'soft-reward-log', label: 'Soft Reward Log', href: '/logs/soft-reward' },
    { id: 'reward-points-log', label: 'Reward Points Log', href: '/logs/reward-points' },
    { id: 'brown-points-log', label: 'Brown Points Log', href: '/logs/brown-points' },
    { id: 'used-coupons-log', label: 'Used Coupons Log', href: '/logs/used-coupons' },
    { id: 'self-motivation-log', label: 'Self Motivation Log', href: '/logs/self-motivation' },
    { id: 'thanq-points-log', label: 'ThanQ Points Log', href: '/logs/thanq-points' },
    { id: 'shared-points-log', label: 'Shared Points Log', href: '/logs/shared-points' },
    { id: 'family-points-log', label: 'Family Points Log', href: '/logs/family-points' },
    { id: 'water-points-log', label: 'Water Points Log', href: '/logs/water-points' },
    { id: 'accepted-requests-log', label: 'Accepted Requests Points Log', href: '/logs/accepted-requests' },
    { id: 'send-requests-log', label: 'Send Requests Points Log', href: '/logs/send-requests' },
    { id: 'activity-log', label: 'Activity Log', href: '/logs/activity' }
  ];

  const couponsDropdownItems = [
    { id: 'unused-coupons', label: 'Unused SmartCookie Coupons', href: '/coupons/unused' },
    { id: 'partial-used', label: 'Partial Used Coupons', href: '/coupons/partial-used' },
    { id: 'redeemed', label: 'Redeemed Coupons', href: '/coupons/redeemed' }
  ];

  const requestsDropdownItems = [
    { id: 'student-requests', label: 'Points Requests from Students', href: '/requests/student-requests' },
    { id: 'teacher-requests', label: 'Points Request to Teacher', href: '/requests/teacher-requests' },
    { id: 'student-to-student', label: 'Points Request To Other Student', href: '/requests/student-to-student' },
    { id: 'join-request', label: 'Request To Join SmartCookie', href: '/requests/join' },
    { id: 'coordinator-request', label: 'Coordinator Request To Teacher', href: '/requests/coordinator' }
  ];

  const clubDropdownItems = [
    { id: 'my-club', label: 'My Club', href: '/club/my-club' },
    { id: 'join-club', label: 'Join A Club', href: '/club/join' },
    { id: 'add-club', label: 'Add Club', href: '/club/add' },
    { id: 'add-event', label: 'Add Event', href: '/club/add-event' },
    { id: 'event', label: 'Event', href: '/club/event' }
  ];

  const sponsorCouponsDropdownItems = [
    { id: 'select-coupon', label: 'Select Coupon', href: '/sponsor/select-coupon' },
    { id: 'cart', label: 'Cart', href: '/sponsor/cart' },
    { id: 'my-coupons', label: 'My Coupons', href: '/sponsor/my-coupons' },
    { id: 'used-coupons', label: 'Used Coupons', href: '/sponsor/used-coupons' }
  ];

  const getSidebarItems = () => {
    const commonItems = [
      { icon: Home, label: 'Overview', id: 'overview' },
      { icon: Bell, label: 'Notifications', id: 'notifications', badge: 3 },
      { icon: Settings, label: 'Settings', id: 'settings' }
    ];

    const roleSpecificItems = {
      student: [
        { icon: Award, label: 'My Rewards', id: 'rewards' },
        { 
          id: 'points-dropdown',
          component: (
            <AnimatedDropdown
              icon={Gift}
              label="Points"
              items={pointsDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('points')}
            />
          ),
          isDropdown: true 
        },
        { icon: Gift, label: 'Redeem Points', id: 'redeem' },
        { icon: Star, label: 'Achievements', id: 'achievements' },
        { icon: FileText, label: 'AICTE Feedback', id: 'aicte-feedback' },
        { 
          id: 'logs-dropdown',
          component: (
            <AnimatedDropdown
              icon={BarChart2}
              label="Logs"
              items={logsDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('logs')}
            />
          ),
          isDropdown: true 
        },
        { 
          id: 'coupons-dropdown',
          component: (
            <AnimatedDropdown
              icon={Ticket}
              label="SmartCookie Coupons"
              items={couponsDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('coupons')}
            />
          ),
          isDropdown: true 
        },
        { 
          id: 'requests-dropdown',
          component: (
            <AnimatedDropdown
              icon={Users}
              label="Requests"
              items={requestsDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('requests')}
            />
          ),
          isDropdown: true 
        },
        { icon: BookOpen, label: 'My Subjects', id: 'subjects' },
        { icon: PlusSquare, label: 'Add Subject', id: 'add-subject' },
        { icon: Map, label: 'Sponsor Map', id: 'sponsor-map' },
        { icon: UserPlus, label: 'Suggest Sponsor', id: 'suggest-sponsor' },
        { icon: Users, label: 'My Parent', id: 'my-parent' },
        { 
          id: 'club-dropdown',
          component: (
            <AnimatedDropdown
              icon={FolderPlus}
              label="Club"
              items={clubDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('club')}
            />
          ),
          isDropdown: true 
        },
        { icon: MessageSquare, label: 'Blog', id: 'blog' },
        { icon: Video, label: 'College Video Upload', id: 'college-video' },
      ],
      teacher: [
        { icon: Users, label: 'My Students', id: 'students' },
        { icon: Book, label: 'Assignments', id: 'assignments' },
        { icon: Award, label: 'Award Points', id: 'award' }
      ],
      sponsor: [
        { 
          id: 'sponsor-coupons-dropdown',
          component: (
            <AnimatedDropdown
              icon={Monitor}
              label="Sponsor Coupons"
              items={sponsorCouponsDropdownItems}
              onItemClick={handleNavigate}
              isActive={activeTab.startsWith('sponsor')}
            />
          ),
          isDropdown: true 
        },
        { icon: School, label: 'Sponsored Schools', id: 'schools' },
        { icon: Gift, label: 'Rewards Program', id: 'rewards' },
        { icon: BarChart2, label: 'Impact Report', id: 'impact' },
      ],
      parent: [
        { icon: Users, label: 'My Children', id: 'children' },
        { icon: BarChart2, label: 'Progress Report', id: 'progress' },
        { icon: Bell, label: 'School Updates', id: 'updates' }
      ]
    };

    const currentRoleItems = roleSpecificItems[userType as keyof typeof roleSpecificItems] || [];
    return [...currentRoleItems, ...commonItems];
  };

  useEffect(() => {
    // Update active tab based on current route
    if (location.pathname === '/aicte-feedback') {
      setActiveTab('aicte-feedback');
    }
    // Set default tab to 'overview' for students to show StudentDashboard
    if (userType === 'student' && activeTab === 'overview') {
      // StudentDashboard is already the default for overview
    }
  }, [location, userType, activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <div className="flex h-screen relative">
        {/* Mobile Sidebar Overlay */}
        {sidebarCollapsed && (
          <div 
            className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setSidebarCollapsed(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`${sidebarCollapsed ? 'md:w-16 w-0 md:block hidden' : 'w-72'} fixed md:relative inset-y-0 left-0 z-50 md:z-auto transition-all duration-300 flex flex-col p-3 bg-white/5 backdrop-blur-sm`}>
          {/* Profile Section - Only show when not collapsed */}
          {!sidebarCollapsed && (
            <GlassCard className="p-3 mb-4 bg-white/30 backdrop-blur-xl">
              <div className="flex items-center">
                <div className="relative">
                  <GlassCard className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs mr-2 flex-shrink-0">
                    ST
                  </GlassCard>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border border-white rounded-full flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="ml-2 min-w-0 flex-1">
                  <p className="font-bold text-gray-800 text-xs truncate">Student User</p>
                  <p className="text-xs text-gray-600 capitalize truncate">
                    {userType}
                  </p>
                </div>
              </div>
            </GlassCard>
          )}
          
          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-hide">
            {getSidebarItems().map((item: any) => (
              <div key={item.id} className="w-full">
                {item.isDropdown ? (
                  <div className="w-full">
                    {item.component}
                  </div>
                ) : (
                  <SidebarItem
                    icon={item.icon}
                    label={!sidebarCollapsed ? item.label : ''}
                    badge={item.badge}
                    active={activeTab === item.id}
                    onClick={() => handleTabClick(item.id)}
                  />
                )}
              </div>
            ))}
          </nav>
          
          {/* Logout Button */}
          <div className="pt-3 border-t border-white/20 mt-3">
            <GlassButton
              variant="danger"
              className="w-full flex items-center justify-center px-3 py-2"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              {!sidebarCollapsed && <span className="ml-2 font-medium truncate text-sm">Sign Out</span>}
            </GlassButton>
          </div>
        </div>
        
        {/* Main Content */}
        <div className={`flex-1 flex flex-col min-h-0 ${!sidebarCollapsed ? 'md:ml-0' : 'md:ml-0'}`}>
          {/* Header */}
          <GlassCard className="mx-4 mt-4 p-4 bg-white/40 backdrop-blur-xl border-white/30">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="p-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-all duration-300"
                >
                  <User className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                   {userType.charAt(0).toUpperCase() + userType.slice(1)} Dashboard
                  </h1>
                  {/* <p className="text-gray-600 text-sm hidden md:block">Welcome back! Here's your overview.</p> */}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <GlassButton className="p-2 rounded-lg" onClick={() => {}}>
                  <Bell className="h-5 w-5" />
                </GlassButton>
                <GlassButton className="p-2 rounded-lg" onClick={() => {}}>
                  <Mail className="h-5 w-5" />
                </GlassButton>
              </div>
            </div>
          </GlassCard>
          
          {/* Dashboard Content */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {children || getDashboardContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <GlassButton 
          className="w-14 h-14 rounded-full shadow-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-blue-500/50 hover:scale-110 flex items-center justify-center"
          onClick={() => console.log('Quick action')}
        >
          <Sparkles className="h-6 w-6" />
        </GlassButton>
      </div>

      {/* Custom animations and styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* Prevent text selection on dropdown items */
        .dropdown-item {
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
        }

        /* Ensure proper text wrapping */
        .sidebar-text {
          word-wrap: break-word;
          overflow-wrap: break-word;
          hyphens: auto;
        }

        .animate-fadeIn {
          animation: fadeInUp 0.3s ease-out forwards;
        }

        /* Dropdown specific styles */
        .dropdown-menu {
          max-height: 300px;
          overflow-y: auto;
        }

        /* Fix z-index stacking */
        .dropdown-container {
          position: relative;
          z-index: 100;
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;