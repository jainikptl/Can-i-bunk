import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import { useNotifications } from '../../components/ui/NotificationManager';
import TimetableGrid from './components/TimetableGrid';
import TimetableToolbar from './components/TimetableToolbar';
import AddClassModal from './components/AddClassModal';
import ConflictResolver from './components/ConflictResolver';

const TimetableManagement = () => {
  const { user, logout } = useAuth();
  const { addNotification } = useNotifications();
  
  const [classes, setClasses] = useState([]);
  const [viewMode, setViewMode] = useState('week');
  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [showConflictResolver, setShowConflictResolver] = useState(false);
  const [conflicts, setConflicts] = useState([]);
  const [syncStatus, setSyncStatus] = useState('disconnected');
  const [lastSyncTime, setLastSyncTime] = useState(null);

  // Mock timetable data
  useEffect(() => {
    const mockClasses = [
      {
        id: '1',
        courseName: 'Data Structures',
        courseCode: 'CS201',
        professor: 'Dr. Sarah Johnson',
        location: 'Room 204, CS Building',
        day: 'Mon',
        startTime: '09:00',
        endTime: '10:00',
        duration: 60,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 15,
        color: '#6366F1',
        credits: 4,
        attendanceRequired: 75,
        attendancePercentage: 82,
        totalClasses: 28,
        attendedClasses: 23
      },
      {
        id: '2',
        courseName: 'Machine Learning',
        courseCode: 'CS301',
        professor: 'Dr. Michael Chen',
        location: 'Lab 101, AI Center',
        day: 'Mon',
        startTime: '11:00',
        endTime: '12:30',
        duration: 90,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 10,
        color: '#8B5CF6',
        credits: 3,
        attendanceRequired: 80,
        attendancePercentage: 91,
        totalClasses: 24,
        attendedClasses: 22
      },
      {
        id: '3',
        courseName: 'Database Systems',
        courseCode: 'CS202',
        professor: 'Prof. Emily Davis',
        location: 'Room 301, Main Building',
        day: 'Tue',
        startTime: '10:00',
        endTime: '11:30',
        duration: 90,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 15,
        color: '#10B981',
        credits: 4,
        attendanceRequired: 75,
        attendancePercentage: 68,
        totalClasses: 26,
        attendedClasses: 18
      },
      {
        id: '4',
        courseName: 'Software Engineering',
        courseCode: 'CS303',
        professor: 'Dr. Robert Wilson',
        location: 'Room 205, CS Building',
        day: 'Wed',
        startTime: '14:00',
        endTime: '15:30',
        duration: 90,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 20,
        color: '#F59E0B',
        credits: 3,
        attendanceRequired: 75,
        attendancePercentage: 95,
        totalClasses: 22,
        attendedClasses: 21
      },
      {
        id: '5',
        courseName: 'Computer Networks',
        courseCode: 'CS304',
        professor: 'Dr. Lisa Anderson',
        location: 'Lab 203, Network Lab',
        day: 'Thu',
        startTime: '09:00',
        endTime: '10:30',
        duration: 90,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 15,
        color: '#EF4444',
        credits: 3,
        attendanceRequired: 80,
        attendancePercentage: 77,
        totalClasses: 25,
        attendedClasses: 19
      },
      {
        id: '6',
        courseName: 'Web Development',
        courseCode: 'CS205',
        professor: 'Mr. James Taylor',
        location: 'Lab 102, CS Building',
        day: 'Fri',
        startTime: '15:00',
        endTime: '17:00',
        duration: 120,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 10,
        color: '#3B82F6',
        credits: 2,
        attendanceRequired: 70,
        attendancePercentage: 88,
        totalClasses: 20,
        attendedClasses: 18
      }
    ];

    setClasses(mockClasses);
    setLastSyncTime(new Date(Date.now() - 2 * 60 * 60 * 1000)); // 2 hours ago
  }, []);

  // Detect touch device for drag and drop backend
  const isTouchDevice = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  };

  const handleClassMove = async (classId, newDay, newTime) => {
    try {
      const classToMove = classes?.find(c => c?.id === classId);
      if (!classToMove) return;

      // Check for conflicts
      const hasConflict = classes?.some(c => 
        c?.id !== classId && c?.day === newDay && c?.startTime === newTime
      );

      if (hasConflict) {
        addNotification({
          type: 'error',
          title: 'Scheduling Conflict',
          message: `Cannot move ${classToMove?.courseName} to ${newDay} at ${newTime}. Time slot is already occupied.`,
          duration: 4000
        });
        return;
      }

      // Update class position
      setClasses(prev => prev?.map(c => 
        c?.id === classId 
          ? { ...c, day: newDay, startTime: newTime }
          : c
      ));

      addNotification({
        type: 'success',
        title: 'Class Moved',
        message: `${classToMove?.courseName} moved to ${newDay} at ${newTime}`,
        duration: 3000
      });
    } catch (error) {
      console.error('Error moving class:', error);
      addNotification({
        type: 'error',
        title: 'Move Failed',
        message: 'Failed to move class. Please try again.',
        duration: 4000
      });
    }
  };

  const handleAddClass = () => {
    setEditingClass(null);
    setShowAddModal(true);
  };

  const handleEditClass = (classItem) => {
    setEditingClass(classItem);
    setShowAddModal(true);
  };

  const handleSaveClass = async (classData) => {
    try {
      if (editingClass) {
        // Update existing class
        setClasses(prev => prev?.map(c => 
          c?.id === editingClass?.id ? { ...c, ...classData } : c
        ));
        addNotification({
          type: 'success',
          title: 'Class Updated',
          message: `${classData?.courseName} has been updated successfully.`,
          duration: 3000
        });
      } else {
        // Add new class
        setClasses(prev => [...prev, classData]);
        addNotification({
          type: 'success',
          title: 'Class Added',
          message: `${classData?.courseName} has been added to your timetable.`,
          duration: 3000
        });
      }
    } catch (error) {
      console.error('Error saving class:', error);
      throw error;
    }
  };

  const handleDeleteClass = async (classId) => {
    try {
      const classToDelete = classes?.find(c => c?.id === classId);
      setClasses(prev => prev?.filter(c => c?.id !== classId));
      
      addNotification({
        type: 'success',
        title: 'Class Deleted',
        message: `${classToDelete?.courseName || 'Class'} has been removed from your timetable.`,
        duration: 3000
      });
    } catch (error) {
      console.error('Error deleting class:', error);
      addNotification({
        type: 'error',
        title: 'Delete Failed',
        message: 'Failed to delete class. Please try again.',
        duration: 4000
      });
    }
  };

  const handleClassSelect = (classId) => {
    setSelectedClasses(prev => 
      prev?.includes(classId)
        ? prev?.filter(id => id !== classId)
        : [...prev, classId]
    );
  };

  const handleToggleBulkEdit = () => {
    setBulkEditMode(!bulkEditMode);
    setSelectedClasses([]);
  };

  const handleBulkDelete = async () => {
    try {
      const classNames = selectedClasses?.map(id => 
        classes?.find(c => c?.id === id)?.courseName
      )?.filter(Boolean);

      setClasses(prev => prev?.filter(c => !selectedClasses?.includes(c?.id)));
      setSelectedClasses([]);
      setBulkEditMode(false);

      addNotification({
        type: 'success',
        title: 'Classes Deleted',
        message: `${selectedClasses?.length} class${selectedClasses?.length > 1 ? 'es' : ''} deleted successfully.`,
        duration: 3000
      });
    } catch (error) {
      console.error('Error bulk deleting classes:', error);
      addNotification({
        type: 'error',
        title: 'Bulk Delete Failed',
        message: 'Failed to delete selected classes. Please try again.',
        duration: 4000
      });
    }
  };

  const handleBulkEdit = () => {
    // For demo purposes, just show notification
    addNotification({
      type: 'info',
      title: 'Bulk Edit',
      message: `Bulk editing ${selectedClasses?.length} selected classes...`,
      duration: 3000
    });
  };

  const handleImportTimetable = async (type) => {
    try {
      setSyncStatus('syncing');
      
      // Simulate import process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock conflicts for demonstration
      const mockConflicts = [
        {
          id: 'conflict_1',
          type: 'time_overlap',
          severity: 'high',
          day: 'Mon',
          timeSlot: '09:00',
          location: 'Room 204',
          professor: 'Dr. Sarah Johnson',
          newClass: {
            courseName: 'Advanced Algorithms',
            courseCode: 'CS401'
          },
          existingClass: {
            courseName: 'Data Structures',
            courseCode: 'CS201'
          },
          description: 'Time slot conflict detected'
        }
      ];

      if (mockConflicts?.length > 0) {
        setConflicts(mockConflicts);
        setShowConflictResolver(true);
      }

      setSyncStatus('connected');
      setLastSyncTime(new Date());
      
      addNotification({
        type: 'success',
        title: 'Import Successful',
        message: `Timetable imported from ${type?.toUpperCase()} successfully.`,
        duration: 3000
      });
    } catch (error) {
      console.error('Error importing timetable:', error);
      setSyncStatus('error');
      addNotification({
        type: 'error',
        title: 'Import Failed',
        message: `Failed to import from ${type?.toUpperCase()}. Please try again.`,
        duration: 4000
      });
    }
  };

  const handleExportTimetable = async () => {
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addNotification({
        type: 'success',
        title: 'Export Successful',
        message: 'Timetable exported successfully. Check your downloads.',
        duration: 3000
      });
    } catch (error) {
      console.error('Error exporting timetable:', error);
      addNotification({
        type: 'error',
        title: 'Export Failed',
        message: 'Failed to export timetable. Please try again.',
        duration: 4000
      });
    }
  };

  const handleSync = async () => {
    try {
      setSyncStatus('syncing');
      
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSyncStatus('connected');
      setLastSyncTime(new Date());
      
      addNotification({
        type: 'success',
        title: 'Sync Complete',
        message: 'Timetable synchronized with university system.',
        duration: 3000
      });
    } catch (error) {
      console.error('Error syncing:', error);
      setSyncStatus('error');
      addNotification({
        type: 'error',
        title: 'Sync Failed',
        message: 'Failed to sync with university system.',
        duration: 4000
      });
    }
  };

  const handleResolveConflict = (conflict, resolution) => {
    // Handle conflict resolution based on the selected option
    console.log('Resolving conflict:', conflict, 'with resolution:', resolution);
    
    addNotification({
      type: 'success',
      title: 'Conflict Resolved',
      message: `${conflict?.newClass?.courseName} conflict resolved using "${resolution?.label}".`,
      duration: 3000
    });
  };

  return (
    <DndProvider backend={isTouchDevice() ? TouchBackend : HTML5Backend}>
      <div className="min-h-screen bg-background">
        <HeaderNavigation
          user={user}
          onLogout={logout}
          notificationCount={3}
        />

        <main className="main-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                    <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                      <div className="bg-primary rounded-sm"></div>
                      <div className="bg-secondary rounded-sm"></div>
                      <div className="bg-accent rounded-sm"></div>
                      <div className="bg-success rounded-sm"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Timetable Management
                  </h1>
                  <p className="text-muted-foreground">
                    Organize your classes with drag-and-drop functionality
                  </p>
                </div>
              </div>
            </div>

            {/* Toolbar */}
            <TimetableToolbar
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onAddClass={handleAddClass}
              onImportTimetable={handleImportTimetable}
              onExportTimetable={handleExportTimetable}
              bulkEditMode={bulkEditMode}
              onToggleBulkEdit={handleToggleBulkEdit}
              selectedClasses={selectedClasses}
              onBulkDelete={handleBulkDelete}
              onBulkEdit={handleBulkEdit}
              syncStatus={syncStatus}
              onSync={handleSync}
              lastSyncTime={lastSyncTime}
            />

            {/* Timetable Grid */}
            <TimetableGrid
              classes={classes}
              viewMode={viewMode}
              onClassMove={handleClassMove}
              onClassEdit={handleEditClass}
              onClassDelete={handleDeleteClass}
              selectedClasses={selectedClasses}
              onClassSelect={handleClassSelect}
              bulkEditMode={bulkEditMode}
            />

            {/* Quick Stats */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-surface rounded-lg border border-border p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{classes?.length}</div>
                <div className="text-sm text-muted-foreground">Total Classes</div>
              </div>
              <div className="bg-surface rounded-lg border border-border p-4 text-center">
                <div className="text-2xl font-bold text-success">
                  {classes?.filter(c => c?.attendancePercentage >= 85)?.length}
                </div>
                <div className="text-sm text-muted-foreground">Safe Classes</div>
              </div>
              <div className="bg-surface rounded-lg border border-border p-4 text-center">
                <div className="text-2xl font-bold text-warning">
                  {classes?.filter(c => c?.attendancePercentage >= 75 && c?.attendancePercentage < 85)?.length}
                </div>
                <div className="text-sm text-muted-foreground">At Risk</div>
              </div>
              <div className="bg-surface rounded-lg border border-border p-4 text-center">
                <div className="text-2xl font-bold text-error">
                  {classes?.filter(c => c?.attendancePercentage < 75)?.length}
                </div>
                <div className="text-sm text-muted-foreground">Critical</div>
              </div>
            </div>
          </div>
        </main>

        <BottomTabNavigation />

        {/* Modals */}
        <AddClassModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSave={handleSaveClass}
          editingClass={editingClass}
          existingClasses={classes}
        />

        <ConflictResolver
          isOpen={showConflictResolver}
          conflicts={conflicts}
          onResolveConflict={handleResolveConflict}
          onClose={() => setShowConflictResolver(false)}
        />
      </div>
    </DndProvider>
  );
};

export default TimetableManagement;