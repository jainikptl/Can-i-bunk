import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsSection = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'mark-attendance',
      title: 'Mark Attendance',
      description: 'Quick check-in for today',
      icon: 'CheckCircle',
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
      action: () => {
        // Mock attendance marking
        console.log('Marking attendance...');
      }
    },
    {
      id: 'todays-schedule',
      title: "Today\'s Schedule",
      description: 'View upcoming classes',
      icon: 'Calendar',
      color: 'text-primary',
      bg: 'bg-primary/10',
      border: 'border-primary/20',
      action: () => navigate('/calendar-view')
    },
    {
      id: 'community-stats',
      title: 'Community Stats',
      description: 'See what others are doing',
      icon: 'Users',
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      border: 'border-secondary/20',
      action: () => navigate('/attendance-analytics')
    },
    {
      id: 'ai-companion',
      title: 'Ask AI Companion',
      description: 'Get personalized advice',
      icon: 'MessageSquare',
      color: 'text-accent',
      bg: 'bg-accent/10',
      border: 'border-accent/20',
      action: () => navigate('/ai-chat-companion')
    }
  ];

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-accent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className={`p-4 rounded-xl border ${action?.bg} ${action?.border} hover:scale-105 transition-all duration-200 text-left group`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${action?.bg} group-hover:scale-110 transition-transform duration-200`}>
                <Icon name={action?.icon} size={20} className={action?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium ${action?.color} group-hover:${action?.color} transition-colors`}>
                  {action?.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {action?.description}
                </p>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>
        ))}
      </div>
      {/* Emergency Actions */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="AlertTriangle"
            iconPosition="left"
            className="flex-1 text-warning border-warning/20 hover:bg-warning/10"
          >
            SOS Mode
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="RotateCcw"
            iconPosition="left"
            className="flex-1"
          >
            Reset Day
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsSection;