import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationTabs = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'Home',
      path: '/dashboard',
      badge: null
    },
    {
      id: 'schedule',
      label: 'Schedule',
      icon: 'Calendar',
      paths: ['/timetable-management', '/calendar-view'],
      defaultPath: '/timetable-management',
      badge: null
    },
    {
      id: 'insights',
      label: 'Insights',
      icon: 'BarChart3',
      paths: ['/attendance-analytics', '/ai-chat-companion'],
      defaultPath: '/attendance-analytics',
      badge: 2
    }
  ];

  const isTabActive = (tab) => {
    if (tab?.path) {
      return location?.pathname === tab?.path;
    }
    if (tab?.paths) {
      return tab?.paths?.includes(location?.pathname);
    }
    return false;
  };

  const handleTabClick = (tab) => {
    const targetPath = tab?.path || tab?.defaultPath;
    navigate(targetPath);
  };

  // Don't show bottom navigation on login/register page
  if (location?.pathname === '/login-register') {
    return null;
  }

  return (
    <nav className={`nav-bottom ${className}`}>
      <div className="flex items-center justify-around h-full px-4">
        {navigationTabs?.map((tab) => {
          const isActive = isTabActive(tab);
          
          return (
            <button
              key={tab?.id}
              onClick={() => handleTabClick(tab)}
              className={`nav-tab relative min-w-0 flex-1 ${isActive ? 'active' : ''}`}
              aria-label={tab?.label}
            >
              <div className="relative">
                <Icon 
                  name={tab?.icon} 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={`transition-all duration-200 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                />
                {tab?.badge && tab?.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full min-w-[16px] h-4 flex items-center justify-center font-medium">
                    {tab?.badge > 99 ? '99+' : tab?.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs font-medium mt-1 transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {tab?.label}
              </span>
              {/* Active indicator */}
              {isActive && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabNavigation;