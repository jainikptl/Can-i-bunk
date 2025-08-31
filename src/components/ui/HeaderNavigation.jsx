import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const HeaderNavigation = ({ 
  isAuthenticated = true, 
  user = null, 
  notificationCount = 0,
  onProfileClick = () => {},
  onNotificationClick = () => {},
  onLogout = () => {}
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event?.target?.closest('.dropdown-container')) {
        setShowProfileMenu(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleLogoClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/login-register');
    }
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    setShowProfileMenu(false);
    onNotificationClick();
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
    setShowNotifications(false);
    onProfileClick();
  };

  const mockNotifications = [
    {
      id: 1,
      title: "Attendance Alert",
      message: "You\'re at 73% attendance for Data Structures",
      time: "2 min ago",
      type: "warning"
    },
    {
      id: 2,
      title: "Achievement Unlocked",
      message: "Perfect Week Streak - 7 days!",
      time: "1 hour ago",
      type: "success"
    },
    {
      id: 3,
      title: "Class Reminder",
      message: "Machine Learning starts in 30 minutes",
      time: "2 hours ago",
      type: "info"
    }
  ];

  if (!isAuthenticated && location?.pathname === '/login-register') {
    return null;
  }

  return (
    <header className="nav-header">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-elevation-2">
                <Icon name="GraduationCap" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                <Icon name="Zap" size={10} color="var(--color-accent-foreground)" strokeWidth={3} />
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">Can I Bunk</h1>
              <p className="text-xs text-muted-foreground -mt-1">Smart Attendance</p>
            </div>
          </button>
        </div>

        {/* Right Section - Actions */}
        {isAuthenticated && (
          <div className="flex items-center space-x-2">
            {/* Notifications */}
            <div className="relative dropdown-container">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNotificationClick}
                className="relative hover:bg-muted"
              >
                <Icon name="Bell" size={20} />
                {notificationCount > 0 && (
                  <span className="notification-badge">
                    {notificationCount > 99 ? '99+' : notificationCount}
                  </span>
                )}
              </Button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-surface border border-border rounded-xl shadow-elevation-3 z-100 animate-fade-in">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground">Notifications</h3>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Mark all read
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {mockNotifications?.map((notification) => (
                      <div
                        key={notification?.id}
                        className="p-4 border-b border-border last:border-b-0 hover:bg-muted/50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification?.type === 'warning' ? 'bg-warning' :
                            notification?.type === 'success' ? 'bg-success' : 'bg-primary'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-foreground">
                              {notification?.title}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification?.message}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {notification?.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-border">
                    <Button variant="ghost" size="sm" fullWidth>
                      View all notifications
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative dropdown-container">
              <Button
                variant="ghost"
                onClick={handleProfileClick}
                className="flex items-center space-x-2 hover:bg-muted px-2"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <span className="hidden sm:block text-sm font-medium text-foreground">
                  {user?.name || 'Student'}
                </span>
                <Icon name="ChevronDown" size={16} className="hidden sm:block" />
              </Button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-surface border border-border rounded-xl shadow-elevation-3 z-100 animate-fade-in">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                        <Icon name="User" size={20} color="white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user?.name || 'Student Name'}</p>
                        <p className="text-sm text-muted-foreground">{user?.email || 'student@university.edu'}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-2">
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors">
                      <Icon name="User" size={16} />
                      <span className="text-sm">Profile Settings</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors">
                      <Icon name="Settings" size={16} />
                      <span className="text-sm">Preferences</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors">
                      <Icon name="HelpCircle" size={16} />
                      <span className="text-sm">Help & Support</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-lg transition-colors">
                      <Icon name="Palette" size={16} />
                      <span className="text-sm">Theme Settings</span>
                    </button>
                  </div>
                  
                  <div className="p-2 border-t border-border">
                    <button
                      onClick={onLogout}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                    >
                      <Icon name="LogOut" size={16} />
                      <span className="text-sm">Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderNavigation;