import React, { useState, useEffect, ReactNode, MouseEventHandler } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  User,
  Sparkles,
  Home,
  Users as UsersIcon,
  Package,
  ChevronDown,
  Heart,
  Mail,
  UserPlus,
  Shield,
  Crown,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { Logo } from './Logo';

// Type and interface definitions
type VariantType = "default" | "primary" | "danger";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  gradient?: string;
  blur?: string;
}

interface GlassButtonProps {
  children: ReactNode;
  variant?: VariantType;
  className?: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  active?: boolean;
  [x: string]: any;
}

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleLoginDropdown = () => setLoginDropdownOpen(!loginDropdownOpen);

  // Glass Card Component (same as DashboardPage)
  const GlassCard = ({ children, className = "", gradient = "bg-white/20", blur = "backdrop-blur-lg" }: GlassCardProps) => (
    <div className={`${gradient} ${blur} border border-white/20 rounded-2xl shadow-xl ${className}`}>
      {children}
    </div>
  );

  // Glass Button Component (same as DashboardPage)
  const GlassButton = ({ children, variant = "default", className = "", onClick, active = false, ...props }: GlassButtonProps) => {
    const [isPressed, setIsPressed] = useState(false);
    const baseClasses = "transition-all duration-300 font-medium rounded-xl border border-white/20";
    const variantClasses: Record<VariantType, string> = {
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

  const userRoles = [
    { name: 'Student', icon: User, gradient: 'from-blue-400 to-blue-600' },
    { name: 'Teacher', icon: UserCheck, gradient: 'from-green-400 to-emerald-600' },
    { name: 'Admin', icon: Shield, gradient: 'from-purple-400 to-purple-600' },
    { name: 'Sponsor', icon: Crown, gradient: 'from-yellow-400 to-amber-600' },
    { name: 'Parent', icon: Heart, gradient: 'from-pink-400 to-rose-600' },
    { name: 'Manager', icon: Briefcase, gradient: 'from-indigo-400 to-indigo-600' },
     { name: 'School', icon: Home, gradient: 'from-cyan-400 to-cyan-600' }
  ];

  const navigationItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/team', label: 'Team', icon: UsersIcon },
    { to: '/products', label: 'Products', icon: Package },
    { to: '/sponsors', label: 'Our Sponsors', icon: Heart },
    { to: '/contact', label: 'Contact', icon: Mail }
  ];

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-slate-100/95 via-blue-50/95 to-indigo-100/95 backdrop-blur-xl shadow-2xl border-b border-white/30' 
          : 'bg-gradient-to-r from-slate-100/90 via-blue-50/90 to-indigo-100/90 backdrop-blur-lg shadow-lg border-b border-white/20'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Enhanced Logo Section with Glass Effect */}
          <NavLink to="/" className="flex items-center space-x-3 group">
            <GlassCard className="p-2 bg-white/30 backdrop-blur-xl hover:bg-white/40 transition-all duration-300">
              <div className="relative">
                <Logo />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                  <Sparkles className="h-2.5 w-2.5 text-white" />
                </div>
              </div>
            </GlassCard>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SMART COOKIE
              </span>
              <span className="text-xs text-gray-600 font-medium">Student/Teacher Rewards Program</span>
            </div>
          </NavLink>

          {/* Desktop Navigation with Glass Buttons */}
          <nav className="hidden md:flex items-center space-x-2">
            {navigationItems.map((item) => (
              <NavLink 
                key={item.to}
                to={item.to} 
                className={({ isActive }) => 
                  isActive ? 'glass-nav-active' : 'glass-nav-default'
                }
              >
                {({ isActive }) => (
                   <GlassButton 
                     active={isActive}
                     className="flex items-center space-x-2 px-4 py-2 text-sm font-medium"
                     onClick={() => {}}
                   >
                     <item.icon className="h-4 w-4" />
                     <span>{item.label}</span>
                   </GlassButton>
                )}
              </NavLink>
            ))}
            
            {/* Enhanced Login Dropdown with Glass Effect */}
            <div className="relative">
              <GlassButton 
                onClick={toggleLoginDropdown}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium"
                active={loginDropdownOpen}
              >
                <User className="h-4 w-4" />
                <span>Login As</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${loginDropdownOpen ? 'rotate-180' : ''}`} />
              </GlassButton>
              
              {loginDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 z-50">
                  <GlassCard className="p-3 bg-white/95 backdrop-blur-xl shadow-2xl">
                    <div className="grid grid-cols-2 gap-2">
                      {userRoles.map((role) => (
                        <NavLink
                          key={role.name}
                          to="/login"
                          className="group"
                          onClick={() => setLoginDropdownOpen(false)}
                        >
                          <GlassButton className="w-full flex items-center space-x-3 px-3 py-3 text-sm font-medium hover:scale-105 transition-transform duration-200" onClick={() => {}}>
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${role.gradient} flex items-center justify-center`}>
                              <role.icon className="h-4 w-4 text-white" />
                            </div>
                            <span>{role.name}</span>
                          </GlassButton>
                        </NavLink>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              )}
            </div>
            
            {/* Enhanced Register Button */}
            <NavLink to="/register">
               <GlassButton 
                 variant="primary"
                 className="flex items-center space-x-2 px-6 py-3 text-sm font-bold transform hover:scale-105"
                 onClick={() => {}}
               >
                 <UserPlus className="h-4 w-4" />
                 <span>Register</span>
               </GlassButton>
            </NavLink>
          </nav>

          {/* Mobile menu button with Glass Effect */}
          <GlassButton 
            className="md:hidden p-3"
            onClick={toggleMenu}
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </GlassButton>
        </div>
      </div>

      {/* Enhanced Mobile Navigation with Glass Effect */}
      {isOpen && (
        <div className="md:hidden">
          <GlassCard className="mx-4 mb-4 p-4 bg-white/95 backdrop-blur-xl shadow-2xl">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <NavLink 
                  key={item.to}
                  to={item.to}
                  className="block"
                  onClick={toggleMenu}
                >
                  {({ isActive }) => (
                     <GlassButton 
                       active={isActive}
                       className="w-full flex items-center space-x-3 px-4 py-3 text-base font-medium"
                       onClick={() => {}}
                     >
                       <item.icon className="h-5 w-5" />
                       <span>{item.label}</span>
                     </GlassButton>
                  )}
                </NavLink>
              ))}
              
              {/* Mobile Login Dropdown */}
              <div className="pt-2">
                <GlassButton
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium"
                  onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                  active={loginDropdownOpen}
                >
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5" />
                    <span>Login As</span>
                  </div>
                  <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${loginDropdownOpen ? 'rotate-180' : ''}`} />
                </GlassButton>
                
                {loginDropdownOpen && (
                  <div className="mt-2 space-y-1">
                    {userRoles.map((role) => (
                      <NavLink
                        key={role.name}
                        to="/login"
                        className="block"
                        onClick={() => {
                          toggleMenu();
                          setLoginDropdownOpen(false);
                        }}
                      >
                         <GlassButton className="w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium" onClick={() => {}}>
                          <div className={`w-6 h-6 rounded-lg bg-gradient-to-r ${role.gradient} flex items-center justify-center`}>
                            <role.icon className="h-3 w-3 text-white" />
                          </div>
                          <span>{role.name}</span>
                        </GlassButton>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Mobile Register Button */}
              <div className="pt-2">
                <NavLink to="/register" className="block" onClick={toggleMenu}>
                   <GlassButton 
                     variant="primary"
                     className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-base font-bold transform hover:scale-105"
                     onClick={() => {}}
                   >
                     <UserPlus className="h-5 w-5" />
                     <span>Register Now</span>
                   </GlassButton>
                </NavLink>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Custom Styles */}
  <style>{`
        .glass-nav-active {
          // Active state handled by GlassButton component
        }
        .glass-nav-default {
          // Default state handled by GlassButton component
        }
      `}</style>
    </header>
  );
};