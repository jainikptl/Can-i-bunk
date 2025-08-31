import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import { useNotifications } from '../../components/ui/NotificationManager';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import AttendanceChart from './components/AttendanceChart';
import MetricsCard from './components/MetricsCard';
import FilterPanel from './components/FilterPanel';
import HeatmapChart from './components/HeatmapChart';
import AIInsights from './components/AIInsights';
import ComparisonChart from './components/ComparisonChart';

const AttendanceAnalytics = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addNotification, unreadCount } = useNotifications();
  const [filters, setFilters] = useState({
    dateRange: '30days',
    course: 'all',
    status: 'all'
  });
  const [isExporting, setIsExporting] = useState(false);

  // Mock data for charts
  const attendanceOverTime = [
    { name: 'Week 1', value: 95 },
    { name: 'Week 2', value: 90 },
    { name: 'Week 3', value: 85 },
    { name: 'Week 4', value: 80 },
    { name: 'Week 5', value: 75 },
    { name: 'Week 6', value: 78 },
    { name: 'Week 7', value: 82 },
    { name: 'Week 8', value: 85 },
    { name: 'Week 9', value: 88 },
    { name: 'Week 10', value: 90 }
  ];

  const courseWiseData = [
    { name: 'Data Structures', value: 73 },
    { name: 'Algorithms', value: 89 },
    { name: 'Database Systems', value: 92 },
    { name: 'Machine Learning', value: 85 },
    { name: 'Web Development', value: 96 }
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    // Simulate data refresh
    addNotification({
      type: 'info',
      title: 'Filters Applied',
      message: 'Analytics updated with new filter criteria',
      duration: 3000
    });
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    addNotification({
      type: 'success',
      title: 'Export Complete',
      message: 'Attendance report has been downloaded successfully',
      duration: 4000
    });
    
    setIsExporting(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login-register');
  };

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation
        isAuthenticated={true}
        user={user}
        notificationCount={unreadCount}
        onLogout={handleLogout}
      />

      <div className="main-content">
        {/* Filter Panel */}
        <FilterPanel 
          onFilterChange={handleFilterChange}
          isSticky={true}
        />

        <div className="px-4 py-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Attendance Analytics</h1>
              <p className="text-muted-foreground mt-1">
                Comprehensive insights into your attendance patterns and trends
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleExport}
                loading={isExporting}
                iconName="Download"
                iconPosition="left"
              >
                Export Report
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/ai-chat-companion')}
                iconName="MessageCircle"
                iconPosition="left"
              >
                Ask AI
              </Button>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricsCard
              title="Overall Attendance"
              value="85%"
              subtitle="This semester"
              icon="TrendingUp"
              trend={5}
              color="primary"
            />
            <MetricsCard
              title="Days Missed"
              value="12"
              subtitle="Out of 80 days"
              icon="Calendar"
              trend={-2}
              color="warning"
            />
            <MetricsCard
              title="Safe Zone Status"
              value="Safe"
              subtitle="Above 75% minimum"
              icon="Shield"
              trend={0}
              color="success"
            />
            <MetricsCard
              title="Projected Outcome"
              value="87%"
              subtitle="End of semester"
              icon="Target"
              trend={3}
              color="secondary"
            />
          </div>

          {/* Main Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Attendance Over Time */}
            <AttendanceChart
              data={attendanceOverTime}
              type="line"
              title="Attendance Percentage Over Time"
              height={350}
            />

            {/* Course-wise Breakdown */}
            <AttendanceChart
              data={courseWiseData}
              type="bar"
              title="Course-wise Attendance Breakdown"
              height={350}
            />
          </div>

          {/* Weekly Pattern Heatmap */}
          <HeatmapChart data={attendanceOverTime} />

          {/* Performance Comparison */}
          <ComparisonChart />

          {/* AI Insights Panel */}
          <AIInsights />

          {/* Additional Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk Assessment */}
            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-warning to-error rounded-lg flex items-center justify-center">
                  <Icon name="AlertTriangle" size={20} color="white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Risk Assessment</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Data Structures</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-error rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-error">High</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Algorithms</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-warning rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-warning">Low</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Database Systems</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-1/4 h-full bg-success rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-success">Safe</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Goals */}
            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Icon name="Target" size={20} color="white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Attendance Goals</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Semester Goal</span>
                    <span className="text-sm font-medium text-foreground">85% / 90%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="w-5/6 h-full bg-primary rounded-full transition-all duration-500" />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Monthly Goal</span>
                    <span className="text-sm font-medium text-foreground">92% / 88%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="w-full h-full bg-success rounded-full transition-all duration-500" />
                  </div>
                </div>
                
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="Settings" size={16} className="mr-2" />
                  Adjust Goals
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={20} color="white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
              </div>
              
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  fullWidth
                  onClick={() => navigate('/timetable-management')}
                >
                  <Icon name="Calendar" size={16} className="mr-2" />
                  View Timetable
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  fullWidth
                  onClick={() => navigate('/ai-chat-companion')}
                >
                  <Icon name="MessageCircle" size={16} className="mr-2" />
                  Chat with AI
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  fullWidth
                  onClick={() => navigate('/dashboard')}
                >
                  <Icon name="Home" size={16} className="mr-2" />
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomTabNavigation />
    </div>
  );
};

export default AttendanceAnalytics;