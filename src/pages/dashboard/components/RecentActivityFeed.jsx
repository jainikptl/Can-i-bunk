import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'attendance',
      action: 'Attended',
      subject: 'Data Structures',
      time: '2 hours ago',
      icon: 'CheckCircle',
      color: 'text-success',
      bg: 'bg-success/10'
    },
    {
      id: 2,
      type: 'bunk',
      action: 'Bunked',
      subject: 'Linear Algebra',
      time: '1 day ago',
      icon: 'XCircle',
      color: 'text-error',
      bg: 'bg-error/10'
    },
    {
      id: 3,
      type: 'achievement',
      action: 'Earned',
      subject: 'Perfect Week Badge',
      time: '2 days ago',
      icon: 'Award',
      color: 'text-accent',
      bg: 'bg-accent/10'
    },
    {
      id: 4,
      type: 'attendance',
      action: 'Attended',
      subject: 'Machine Learning',
      time: '2 days ago',
      icon: 'CheckCircle',
      color: 'text-success',
      bg: 'bg-success/10'
    },
    {
      id: 5,
      type: 'prediction',
      action: 'AI Suggested',
      subject: 'Skip Database Systems',
      time: '3 days ago',
      icon: 'Brain',
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      id: 6,
      type: 'attendance',
      action: 'Attended',
      subject: 'Computer Networks',
      time: '3 days ago',
      icon: 'CheckCircle',
      color: 'text-success',
      bg: 'bg-success/10'
    }
  ];

  const getActivityMessage = (activity) => {
    switch (activity?.type) {
      case 'attendance':
        return `${activity?.action} ${activity?.subject}`;
      case 'bunk':
        return `${activity?.action} ${activity?.subject}`;
      case 'achievement':
        return `${activity?.action} ${activity?.subject}`;
      case 'prediction':
        return `${activity?.action}: ${activity?.subject}`;
      default:
        return `${activity?.action} ${activity?.subject}`;
    }
  };

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {activities?.map((activity, index) => (
          <div key={activity?.id} className="flex items-start space-x-3 group">
            {/* Timeline connector */}
            <div className="relative flex flex-col items-center">
              <div className={`p-1.5 rounded-full ${activity?.bg} border border-border`}>
                <Icon name={activity?.icon} size={14} className={activity?.color} />
              </div>
              {index < activities?.length - 1 && (
                <div className="w-px h-8 bg-border mt-2"></div>
              )}
            </div>

            {/* Activity content */}
            <div className="flex-1 min-w-0 pb-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {getActivityMessage(activity)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity?.time}
                  </p>
                </div>
                
                {activity?.type === 'achievement' && (
                  <div className="flex-shrink-0 ml-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center">
                      <Icon name="Star" size={12} color="white" />
                    </div>
                  </div>
                )}
              </div>

              {/* Additional context for certain activities */}
              {activity?.type === 'bunk' && (
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center space-x-1">
                    <Icon name="TrendingDown" size={10} />
                    <span>Attendance: 78% → 76%</span>
                  </span>
                </div>
              )}

              {activity?.type === 'prediction' && (
                <div className="mt-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center space-x-1">
                    <Icon name="Target" size={10} />
                    <span>Confidence: 85%</span>
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Activity Summary */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-success">12</div>
            <div className="text-xs text-muted-foreground">Classes This Week</div>
          </div>
          <div>
            <div className="text-lg font-bold text-error">3</div>
            <div className="text-xs text-muted-foreground">Bunks This Week</div>
          </div>
          <div>
            <div className="text-lg font-bold text-accent">2</div>
            <div className="text-xs text-muted-foreground">Achievements</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentActivityFeed;