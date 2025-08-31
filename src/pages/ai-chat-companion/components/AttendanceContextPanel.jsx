import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceContextPanel = ({ attendanceData, upcomingClasses }) => {
  const getRiskColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getRiskBgColor = (percentage) => {
    if (percentage >= 80) return 'bg-success/10 border-success/20';
    if (percentage >= 70) return 'bg-warning/10 border-warning/20';
    return 'bg-error/10 border-error/20';
  };

  return (
    <div className="w-80 bg-surface border-l border-border p-6 space-y-6 overflow-y-auto">
      {/* Current Status */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Activity" size={18} />
          <span>Current Status</span>
        </h3>
        
        <div className={`p-4 rounded-xl border-2 ${getRiskBgColor(attendanceData?.overall)}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Overall Attendance</span>
            <Icon name="TrendingUp" size={16} className={getRiskColor(attendanceData?.overall)} />
          </div>
          <div className={`text-2xl font-bold ${getRiskColor(attendanceData?.overall)}`}>
            {attendanceData?.overall}%
          </div>
          <div className="text-xs opacity-70 mt-1">
            {attendanceData?.overall >= 80 ? 'Safe Zone' : 
             attendanceData?.overall >= 70 ? 'Caution Zone' : 'Danger Zone'}
          </div>
        </div>
      </div>
      {/* Subject Breakdown */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground flex items-center space-x-2">
          <Icon name="BookOpen" size={18} />
          <span>Subject Breakdown</span>
        </h3>
        
        <div className="space-y-3">
          {attendanceData?.subjects?.map((subject, index) => (
            <div key={index} className="p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{subject?.name}</span>
                <span className={`text-sm font-bold ${getRiskColor(subject?.percentage)}`}>
                  {subject?.percentage}%
                </span>
              </div>
              <div className="w-full bg-border rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    subject?.percentage >= 80 ? 'bg-success' :
                    subject?.percentage >= 70 ? 'bg-warning' : 'bg-error'
                  }`}
                  style={{ width: `${subject?.percentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{subject?.attended}/{subject?.total} classes</span>
                <span>{subject?.canMiss} can miss</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Upcoming Classes */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Clock" size={18} />
          <span>Today's Schedule</span>
        </h3>
        
        <div className="space-y-2">
          {upcomingClasses?.map((classItem, index) => (
            <div key={index} className={`p-3 rounded-lg border-2 ${
              classItem?.isNext ? 'bg-primary/10 border-primary/20' : 'bg-surface border-border'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm text-foreground">{classItem?.subject}</p>
                  <p className="text-xs text-muted-foreground">{classItem?.time} • {classItem?.room}</p>
                </div>
                {classItem?.isNext && (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span className="text-xs text-primary font-medium">Next</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Stats */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Target" size={18} />
          <span>Quick Stats</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted rounded-lg text-center">
            <div className="text-lg font-bold text-success">{attendanceData?.streak}</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="p-3 bg-muted rounded-lg text-center">
            <div className="text-lg font-bold text-warning">{attendanceData?.bunksThisWeek}</div>
            <div className="text-xs text-muted-foreground">Bunks This Week</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceContextPanel;