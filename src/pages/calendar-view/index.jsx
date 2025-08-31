import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import CalendarHeader from './components/CalendarHeader';
import MonthView from './components/MonthView';
import WeekView from './components/WeekView';
import DayDetailPanel from './components/DayDetailPanel';
import FilterControls from './components/FilterControls';
import ExportModal from './components/ExportModal';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import { useNotifications } from '../../components/ui/NotificationManager';

const CalendarView = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addNotification, unreadCount } = useNotifications();
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState('month');
  const [showExportModal, setShowExportModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    status: ['all'],
    courses: ['all-courses']
  });

  // Mock attendance data
  const [attendanceData, setAttendanceData] = useState({
    "2025-01-15": {
      classes: [
        {
          id: 1,
          subject: "Data Structures",
          time: "9:00 AM",
          room: "Room 101",
          professor: "Dr. Smith",
          status: "attended",
          attendancePercentage: 85
        },
        {
          id: 2,
          subject: "Machine Learning",
          time: "2:00 PM",
          room: "Lab 204",
          professor: "Prof. Johnson",
          status: "missed",
          attendancePercentage: 72
        }
      ],
      notes: "Had to leave early for medical appointment"
    },
    "2025-01-16": {
      classes: [
        {
          id: 3,
          subject: "Web Development",
          time: "10:00 AM",
          room: "Room 205",
          professor: "Ms. Davis",
          status: "risky",
          attendancePercentage: 68
        },
        {
          id: 4,
          subject: "Database Systems",
          time: "3:00 PM",
          room: "Lab 301",
          professor: "Dr. Wilson",
          status: "attended",
          attendancePercentage: 90
        }
      ]
    },
    "2025-01-17": {
      classes: [
        {
          id: 5,
          subject: "Algorithms",
          time: "11:00 AM",
          room: "Room 102",
          professor: "Prof. Brown",
          status: "upcoming",
          attendancePercentage: 78
        }
      ]
    },
    "2025-01-20": {
      classes: [
        {
          id: 6,
          subject: "Data Structures",
          time: "9:00 AM",
          room: "Room 101",
          professor: "Dr. Smith",
          status: "upcoming",
          attendancePercentage: 85
        },
        {
          id: 7,
          subject: "Machine Learning",
          time: "2:00 PM",
          room: "Lab 204",
          professor: "Prof. Johnson",
          status: "risky",
          attendancePercentage: 70
        }
      ]
    },
    "2025-01-21": {
      classes: [
        {
          id: 8,
          subject: "Web Development",
          time: "10:00 AM",
          room: "Room 205",
          professor: "Ms. Davis",
          status: "upcoming",
          attendancePercentage: 68
        }
      ]
    }
  });

  // Handle navigation
  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login-register');
  };

  // Calendar functions
  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handleTodayClick = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  const handleExportClick = () => {
    setShowExportModal(true);
  };

  const handleAttendanceUpdate = (dateKey, classId, newStatus) => {
    setAttendanceData(prev => ({
      ...prev,
      [dateKey]: {
        ...prev?.[dateKey],
        classes: prev?.[dateKey]?.classes?.map(classItem =>
          classItem?.id === classId
            ? { ...classItem, status: newStatus }
            : classItem
        )
      }
    }));

    // Add notification for attendance update
    addNotification({
      type: newStatus === 'attended' ? 'success' : 'info',
      title: 'Attendance Updated',
      message: `Marked as ${newStatus} for ${attendanceData?.[dateKey]?.classes?.find(c => c?.id === classId)?.subject}`,
      duration: 3000
    });
  };

  const handleFilterChange = (filterId, filterType = 'status') => {
    if (filterId === 'clear') {
      setActiveFilters({
        status: ['all'],
        courses: ['all-courses']
      });
      return;
    }

    setActiveFilters(prev => {
      const currentFilters = prev?.[filterType];
      
      if (filterId === 'all' || filterId === 'all-courses') {
        return {
          ...prev,
          [filterType]: [filterId]
        };
      }

      let newFilters;
      if (currentFilters?.includes(filterId)) {
        newFilters = currentFilters?.filter(f => f !== filterId);
        if (newFilters?.length === 0) {
          newFilters = filterType === 'status' ? ['all'] : ['all-courses'];
        }
      } else {
        newFilters = currentFilters?.filter(f => f !== 'all' && f !== 'all-courses');
        newFilters?.push(filterId);
      }

      return {
        ...prev,
        [filterType]: newFilters
      };
    });
  };

  // Filter attendance data based on active filters
  const getFilteredAttendanceData = () => {
    if (activeFilters?.status?.includes('all') && activeFilters?.courses?.includes('all-courses')) {
      return attendanceData;
    }

    const filtered = {};
    Object.entries(attendanceData)?.forEach(([date, dayData]) => {
      const filteredClasses = dayData?.classes?.filter(classItem => {
        const statusMatch = activeFilters?.status?.includes('all') || 
                           activeFilters?.status?.includes(classItem?.status);
        
        const courseMatch = activeFilters?.courses?.includes('all-courses') ||
                           activeFilters?.courses?.some(courseId => 
                             classItem?.subject?.toLowerCase()?.includes(courseId?.replace('-', ' '))
                           );

        return statusMatch && courseMatch;
      });

      if (filteredClasses?.length > 0) {
        filtered[date] = {
          ...dayData,
          classes: filteredClasses
        };
      }
    });

    return filtered;
  };

  const filteredAttendanceData = getFilteredAttendanceData();

  // Add risk notifications for upcoming risky classes
  useEffect(() => {
    const checkRiskyClasses = () => {
      const today = new Date()?.toISOString()?.split('T')?.[0];
      const todayData = attendanceData?.[today];
      
      if (todayData) {
        const riskyClasses = todayData?.classes?.filter(c => c?.status === 'risky');
        riskyClasses?.forEach(classItem => {
          addNotification({
            type: 'warning',
            title: 'Attendance Risk Alert',
            message: `${classItem?.subject} today - Current attendance: ${classItem?.attendancePercentage}%`,
            category: 'attendance',
            priority: 'high',
            showToast: true
          });
        });
      }
    };

    // Check for risky classes on component mount
    const timer = setTimeout(checkRiskyClasses, 2000);
    return () => clearTimeout(timer);
  }, [addNotification, attendanceData]);

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation
        isAuthenticated={true}
        user={user}
        notificationCount={unreadCount}
        onProfileClick={handleProfileClick}
        onNotificationClick={handleNotificationClick}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Calendar View</h1>
              <p className="text-muted-foreground">
                Track your attendance and manage your schedule
              </p>
            </div>
            <FilterControls
              onFilterChange={handleFilterChange}
              activeFilters={activeFilters}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar Section */}
            <div className={`${selectedDate ? 'lg:col-span-2' : 'lg:col-span-3'} space-y-4`}>
              <div className="glass-card">
                <CalendarHeader
                  currentDate={currentDate}
                  onDateChange={setCurrentDate}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  onTodayClick={handleTodayClick}
                  onExportClick={handleExportClick}
                />

                {viewMode === 'month' ? (
                  <MonthView
                    currentDate={currentDate}
                    attendanceData={filteredAttendanceData}
                    onDateClick={handleDateClick}
                    selectedDate={selectedDate}
                  />
                ) : (
                  <WeekView
                    currentDate={currentDate}
                    attendanceData={filteredAttendanceData}
                    onDateClick={handleDateClick}
                    selectedDate={selectedDate}
                  />
                )}
              </div>
            </div>

            {/* Day Detail Panel - Desktop */}
            {selectedDate && (
              <div className="hidden lg:block">
                <div className="glass-card h-fit">
                  <DayDetailPanel
                    selectedDate={selectedDate}
                    attendanceData={attendanceData}
                    onClose={() => setSelectedDate(null)}
                    onAttendanceUpdate={handleAttendanceUpdate}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card text-center">
              <div className="text-2xl font-bold text-success">85%</div>
              <div className="text-sm text-muted-foreground">Overall Attendance</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-sm text-muted-foreground">Classes This Month</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-2xl font-bold text-warning">3</div>
              <div className="text-sm text-muted-foreground">At Risk Subjects</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-2xl font-bold text-accent">7</div>
              <div className="text-sm text-muted-foreground">Perfect Days</div>
            </div>
          </div>
        </div>
      </main>

      {/* Day Detail Panel - Mobile */}
      <DayDetailPanel
        selectedDate={selectedDate}
        attendanceData={attendanceData}
        onClose={() => setSelectedDate(null)}
        onAttendanceUpdate={handleAttendanceUpdate}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        currentDate={currentDate}
      />

      <BottomTabNavigation />
    </div>
  );
};

export default CalendarView;