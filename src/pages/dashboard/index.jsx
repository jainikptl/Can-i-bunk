import React, { useEffect } from 'react';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import { useNotifications } from '../../components/ui/NotificationManager';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import AttendanceOverviewCard from './components/AttendanceOverviewCard';
import AIPredictionCard from './components/AIPredictionCard';
import LuckMeterComponent from './components/LuckMeterComponent';
import RiskScoreCard from './components/RiskScoreCard';
import QuickActionsSection from './components/QuickActionsSection';
import RecentActivityFeed from './components/RecentActivityFeed';
import WeeklyLeaderboard from './components/WeeklyLeaderboard';
import RandomEventNotification from './components/RandomEventNotification';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { unreadCount, addNotification } = useNotifications();

  useEffect(() => {
    // Add welcome notification for new users
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (!hasSeenWelcome) {
      setTimeout(() => {
        addNotification({
          type: 'success',
          title: 'Welcome to Can I Bunk!',
          message: 'Your smart attendance companion is ready to help you make informed decisions.',
          category: 'welcome',
          priority: 'medium'
        });
        localStorage.setItem('hasSeenWelcome', 'true');
      }, 2000);
    }

    // Simulate real-time attendance updates
    const interval = setInterval(() => {
      const randomEvents = [
        {
          type: 'info',
          title: 'Attendance Updated',
          message: 'Your Data Structures attendance has been automatically updated.',
          category: 'attendance'
        },
        {
          type: 'warning',
          title: 'Risk Alert',
          message: 'Your risk score has increased. Consider attending the next class.',
          category: 'risk'
        }
      ];

      const randomEvent = randomEvents?.[Math.floor(Math.random() * randomEvents?.length)];
      if (Math.random() > 0.7) { // 30% chance every interval
        addNotification(randomEvent);
      }
    }, 45000); // Every 45 seconds

    return () => clearInterval(interval);
  }, [addNotification]);

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <HeaderNavigation
        isAuthenticated={true}
        user={user}
        notificationCount={unreadCount}
        onProfileClick={handleProfileClick}
        onNotificationClick={handleNotificationClick}
        onLogout={handleLogout}
      />
      {/* Main Content */}
      <main className="main-content px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.name?.split(' ')?.[0] || 'Student'}! 👋
          </h1>
          <p className="text-muted-foreground">
            Ready to make some smart attendance decisions today?
          </p>
        </div>

        {/* Random Event Notifications */}
        <RandomEventNotification />

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Primary Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Top Row - Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AttendanceOverviewCard
                attendancePercentage={78}
                totalClasses={45}
                attendedClasses={35}
                requiredPercentage={75}
                daysUntilThreshold={3}
              />
              <AIPredictionCard />
            </div>

            {/* Middle Row - Gamification Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LuckMeterComponent />
              <RiskScoreCard />
            </div>

            {/* Quick Actions */}
            <QuickActionsSection />
          </div>

          {/* Right Column - Activity & Social */}
          <div className="space-y-6">
            <RecentActivityFeed />
            <WeeklyLeaderboard />
          </div>
        </div>

        {/* Mobile-specific bottom spacing */}
        <div className="h-4 lg:hidden"></div>
      </main>
      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default Dashboard;