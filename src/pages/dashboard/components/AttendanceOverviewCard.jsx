import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceOverviewCard = ({ 
  attendancePercentage = 78, 
  totalClasses = 45, 
  attendedClasses = 35,
  requiredPercentage = 75,
  daysUntilThreshold = 3
}) => {
  const getStatusColor = (percentage) => {
    if (percentage >= 85) return { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' };
    if (percentage >= 75) return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' };
    return { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20' };
  };

  const getStatusText = (percentage) => {
    if (percentage >= 85) return 'Safe Zone';
    if (percentage >= 75) return 'Caution Zone';
    return 'Danger Zone';
  };

  const statusStyle = getStatusColor(attendancePercentage);
  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (attendancePercentage / 100) * circumference;

  return (
    <div className="glass-card hover-lift">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Attendance Overview</h3>
        <div className={`px-3 py-1 rounded-full ${statusStyle?.bg} ${statusStyle?.border} border`}>
          <span className={`text-sm font-medium ${statusStyle?.color}`}>
            {getStatusText(attendancePercentage)}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Percentage</span>
              <span className={`text-2xl font-bold ${statusStyle?.color}`}>
                {attendancePercentage}%
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Classes Attended</span>
              <span className="text-sm font-medium text-foreground">
                {attendedClasses}/{totalClasses}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Required</span>
              <span className="text-sm font-medium text-foreground">
                {requiredPercentage}%
              </span>
            </div>

            {daysUntilThreshold > 0 && (
              <div className={`flex items-center space-x-2 p-2 rounded-lg ${statusStyle?.bg}`}>
                <Icon name="Clock" size={16} className={statusStyle?.color} />
                <span className={`text-xs font-medium ${statusStyle?.color}`}>
                  {daysUntilThreshold} days until threshold breach
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="relative w-24 h-24 ml-6">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="var(--color-muted)"
              strokeWidth="8"
              fill="none"
              className="opacity-20"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={attendancePercentage >= 85 ? 'var(--color-success)' : 
                     attendancePercentage >= 75 ? 'var(--color-warning)' : 'var(--color-error)'}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-lg font-bold ${statusStyle?.color}`}>
              {attendancePercentage}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceOverviewCard;