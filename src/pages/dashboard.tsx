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
  Star 
} from 'lucide-react';
import { FolderPlus } from 'react-feather';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { AwardPoints } from '../components/AwardPoints';
import { RedeemPoints } from '../components/RedeemPoints';

// Import dashboard components
import { StudentDashboard } from '../pages/Student/StudentDashboard';
import { TeacherDashboard } from '../pages/Teacher/TeacherDashboard';
import { SponsorDashboard } from '../pages/Sponsor/SponsorDashboard';
import { ParentDashboard } from  '../pages/Parent/ParentDashboard';

// Update the component definition
export const DashboardPage: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  
  const userType = localStorage.getItem('userType') || 'student';
  const userEmail = localStorage.getItem('userEmail') || '';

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
  };

  const getDashboardContent = () => {
    switch(activeTab) {
      case 'award':
        return <AwardPoints teacherId="teacher-123" />;
      case 'redeem':
        return <RedeemPoints />;
      case 'overview':
        return getOverviewContent();
      default:
        return (
          <div className="bg-white rounded-lg shadow-md p-6 min-h-[500px] flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Content Coming Soon
              </h2>
              <p className="text-gray-500">
                This section is currently under development.
              </p>
            </div>
          </div>
        );
    }
  };

  const getOverviewContent = () => {
    switch(userType) {
      case 'student':
        return <StudentDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'sponsor':
        return <SponsorDashboard />;
      case 'parent':
        return <ParentDashboard />;
      default:
        return <StudentDashboard />;
    }
  };

  const PointsDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const menuItems = [
      { id: 'share', label: 'Share Points', href: '/points/share-points' },
      { id: 'thanq', label: 'ThanQ Points', href: '/points/thanq-points' },
      { id: 'purchase', label: 'Purchase Points', href: '/points/purchase-points' },
      { id: 'motivation', label: 'Self Motivation', href: '/points/self-motivation' },
      { id: 'soft', label: 'Soft Rewards', href: '/points/soft-rewards' },
    ];

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >
          <Gift className="h-5 w-5" />
          <span className="ml-3">Points</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 w-full py-1 mt-1 bg-white rounded-md shadow-lg z-10">
            {menuItems.map((item) => (
              <Link 
                key={item.id}
                to={item.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };
  const LogsDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const logMenuItems = [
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

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >
          <Gift className="h-5 w-5" />
          <span className="ml-3">Logs</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 w-full py-1 mt-1 bg-white rounded-md shadow-lg z-10">
            {logMenuItems.map((item) => (
              <Link 
                key={item.id}
                to={item.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };


  const CouponsDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const couponMenuItems = [
      { id: 'unused-coupons', label: 'Unused SmartCookie Coupons', href: '/coupons/unused' },
      { id: 'partial-used', label: 'Partial Used Coupons', href: '/coupons/partial-used' },
      { id: 'redeemed', label: 'Redeemed Coupons', href: '/coupons/redeemed' }
    ];

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >
          <Ticket className="h-5 w-5" />
          <span className="ml-3">SmartCookie Coupons</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 w-full py-1 mt-1 bg-white rounded-md shadow-lg z-10">
            <div className="py-0">
              {couponMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.href)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };


  const RequestsDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const requestMenuItems = [
      { 
        id: 'student-requests', 
        label: 'Points Requests from Students', 
        href: '/requests/student-requests' 
      },
      { 
        id: 'teacher-requests', 
        label: 'Points Request to Teacher', 
        href: '/requests/teacher-requests' 
      },
      { 
        id: 'student-to-student', 
        label: 'Points Request To Other Student', 
        href: '/requests/student-to-student' 
      },
      { 
        id: 'join-request', 
        label: 'Request To Join SmartCookie', 
        href: '/requests/join' 
      },
      { 
        id: 'coordinator-request', 
        label: 'Coordinator Request To Teacher', 
        href: '/requests/coordinator' 
      }
    ];

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >
          <Users className="h-5 w-5" />
          <span className="ml-3">Requests</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
            <div className="py-1">
              {requestMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.href)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const SponsorCouponsDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    
    console.log('SponsorCouponsDropdown rendering');  // Add this line
  
    const sponsorCouponItems = [
      { 
        id: 'select-coupon', 
        label: 'Select Coupon', 
        href: '/sponsor/select-coupon' 
      },
      { 
        id: 'cart', 
        label: 'Cart', 
        href: '/sponsor/cart' 
      },
      { 
        id: 'my-coupons', 
        label: 'My Coupons', 
        href: '/sponsor/my-coupons' 
      },
      { 
        id: 'used-coupons', 
        label: 'Used Coupons', 
        href: '/sponsor/used-coupons' 
      }
    ];

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >
          <Monitor className="h-5 w-5" />
          <span className="ml-3">Sponsor Coupons</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
            <div className="py-1">
              {sponsorCouponItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.href)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const ClubDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const clubMenuItems = [
      { id: 'my-club', label: 'My Club', href: '/club/my-club' },
      { id: 'join-club', label: 'Join A Club', href: '/club/join' },
      { id: 'add-club', label: 'Add Club', href: '/club/add' },
      { id: 'add-event', label: 'Add Event', href: '/club/add-event' },
      { id: 'event', label: 'Event', href: '/club/event' }
    ];

    const handleMenuClick = (href: string) => {
      navigate(href);
      setIsOpen(false);
    };

    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
        >

        <FolderPlus className="h-5 w-5" />
          <span className="ml-3">Club</span>
          <svg
            className={`ml-auto h-5 w-5 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 w-full py-1 mt-1 bg-white rounded-md shadow-lg z-10">
            {clubMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.href)}
                className="w-full flex items-center px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-primary-600 transition-colors duration-150"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const getSidebarItems = () => {
    const commonItems = [
      { icon: <BarChart2 className="h-5 w-5" />, label: 'Overview', id: 'overview' },
      { icon: <Bell className="h-5 w-5" />, label: 'Notifications', id: 'notifications', badge: 3 },
      { icon: <Settings className="h-5 w-5" />, label: 'Settings', id: 'settings' }
    ];

    const roleSpecificItems = {
      sponsor: [
        { 
          id: 'sponsor-coupons-dropdown',
          component: <SponsorCouponsDropdown />,
          isDropdown: true 
        },
        { icon: <School className="h-5 w-5" />, label: 'Sponsored Schools', id: 'schools' },
        { icon: <Gift className="h-5 w-5" />, label: 'Rewards Program', id: 'rewards' },
        { icon: <BarChart2 className="h-5 w-5" />, label: 'Impact Report', id: 'impact' },
       ],
      student: [
        { icon: <Award className="h-5 w-5" />, label: 'My Rewards', id: 'rewards' },
        { 
        id: 'points-dropdown',
        component: <PointsDropdown />,
        isDropdown: true 
        },
        { icon: <Gift className="h-5 w-5" />, label: 'Redeem Points', id: 'redeem' },
        { icon: <Star className="h-5 w-5" />, label: 'Achievements', id: 'achievements' },
        { icon: <FileText className="h-5 w-5" />, label: 'AICTE Feedback', id: 'aicte-feedback' },
        { 
        id: 'logs-dropdown',
        component: <LogsDropdown />,
        isDropdown: true 
        },
        { 
        id: 'coupons-dropdown',
        component: <CouponsDropdown />,
        isDropdown: true 
        },
        { 
        id: 'requests-dropdown',
        component: <RequestsDropdown />,
        isDropdown: true 
        },
        { icon: <BookOpen className="h-5 w-5" />, label: 'My Subjects', id: 'subjects' },
        { icon: <PlusSquare className="h-5 w-5" />, label: 'Add Subject', id: 'add-subject' },
        { icon: <Map className="h-5 w-5" />, label: 'Sponsor Map', id: 'sponsor-map' },
        { icon: <Gift className="h-5 w-5" />, label: 'Sponsor Coupons', id: 'sponsor-coupons' },
        { icon: <UserPlus className="h-5 w-5" />, label: 'Suggest Sponsor', id: 'suggest-sponsor' },
        { icon: <Users className="h-5 w-5" />, label: 'My Parent', id: 'my-parent' },
        // { icon: <Users className="h-5 w-5" />, label: 'Club', id: 'club' },
        { 
        id: 'club-dropdown',
        component: <ClubDropdown />,
        isDropdown: true 
        },
        { icon: <MessageSquare className="h-5 w-5" />, label: 'Blog', id: 'blog' },
        { icon: <Video className="h-5 w-5" />, label: 'College Video Upload', id: 'college-video' },
        { 
          id: 'sponsor-coupons-dropdown',
          component: <SponsorCouponsDropdown />,
          isDropdown: true 
        },
        { icon: <School className="h-5 w-5" />, label: 'Sponsored Schools', id: 'schools' },
        { icon: <Gift className="h-5 w-5" />, label: 'Rewards Program', id: 'rewards' },
        { icon: <BarChart2 className="h-5 w-5" />, label: 'Impact Report', id: 'impact' },
       
      ],
      teacher: [
        { icon: <Users className="h-5 w-5" />, label: 'My Students', id: 'students' },
        { icon: <Book className="h-5 w-5" />, label: 'Assignments', id: 'assignments' },
        { icon: <Award className="h-5 w-5" />, label: 'Award Points', id: 'award' }
      ],
    };

    // Debug the current userType
    console.log('Current userType:', userType);

    // Ensure proper type checking and fallback
    const currentRoleItems = roleSpecificItems[userType as keyof typeof roleSpecificItems] || [];
    
    return [...currentRoleItems, ...commonItems];
  };

  useEffect(() => {
    // Update active tab based on current route
    if (location.pathname === '/aicte-feedback') {
      setActiveTab('aicte-feedback');
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="hidden md:flex md:flex-col md:w-66 bg-white shadow-md">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                {userEmail.substring(0, 2).toUpperCase()}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{userEmail}</p>
                <p className="text-xs text-gray-500">{userType.charAt(0).toUpperCase() + userType.slice(1)}</p>
              </div>
            </div>
          </div>
          
          <nav className="flex-1 p-4 space-y-1">
            {getSidebarItems().map((item) => (
              <div key={item.id}>
                {item.isDropdown ? (
                  <div className={`w-full rounded-md ${
                    activeTab === item.id 
                      ? 'bg-primary-50' 
                      : 'hover:bg-gray-50'
                  }`}>
                     {item.component}
                  </div>
                ) : (
                  <button 
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      activeTab === item.id 
                        ? 'bg-primary-50 text-primary-600' 
                        : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                    }`}
                    onClick={() => handleTabClick(item.id)}
                  >
                    {item.icon}
                    <span className="ml-3">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )}
              </div>
            ))}
          </nav>
          
          <div className="p-4 border-t border-gray-200">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Sign Out
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Top Navigation */}
          <div className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
              
              <div className="flex items-center space-x-4">
                <button className="p-1 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                  <Bell className="h-6 w-6" />
                </button>
                <button className="p-1 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                  <Mail className="h-6 w-6" />
                </button>
                <button className="md:hidden p-1 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                  <User className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Dashboard Content - Modified to show either children or dashboard content */}
          <div className="container mx-auto px-4 py-8">
            {children || getDashboardContent()}
          </div>
        </div>
      </div>
    </div>
  );
};