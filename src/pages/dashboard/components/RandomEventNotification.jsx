import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RandomEventNotification = () => {
  const [currentEvent, setCurrentEvent] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const randomEvents = [
    {
      id: 1,
      type: 'quiz',
      title: 'Surprise Quiz Alert!',
      message: 'Professor Johnson just announced a pop quiz in Data Structures. Your luck meter says 73% - risky but doable!',
      icon: 'AlertTriangle',
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      action: 'Check Schedule',
      urgency: 'high'
    },
    {
      id: 2,
      type: 'cancellation',
      title: 'Class Cancelled!',
      message: 'Linear Algebra has been cancelled due to faculty meeting. Perfect timing for your bunk strategy!',
      icon: 'CheckCircle',
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
      action: 'Update Schedule',
      urgency: 'low'
    },
    {
      id: 3,
      type: 'achievement',
      title: 'Achievement Unlocked!',
      message: 'Stealth Mode Master - You successfully predicted 5 class cancellations this month!',
      icon: 'Award',
      color: 'text-accent',
      bg: 'bg-accent/10',
      border: 'border-accent/20',
      action: 'View Badge',
      urgency: 'medium'
    },
    {
      id: 4,
      type: 'warning',
      title: 'Attendance Warning!',
      message: 'You\'re approaching the danger zone in Computer Networks (74%). Time to strategize!',
      icon: 'AlertCircle',
      color: 'text-error',
      bg: 'bg-error/10',
      border: 'border-error/20',
      action: 'View Analytics',
      urgency: 'high'
    },
    {
      id: 5,
      type: 'social',
      title: 'Community Update',
      message: '67% of students are bunking today. Join the trend or stand out? Your choice!',
      icon: 'Users',
      color: 'text-primary',
      bg: 'bg-primary/10',
      border: 'border-primary/20',
      action: 'View Stats',
      urgency: 'low'
    }
  ];

  useEffect(() => {
    const showRandomEvent = () => {
      const randomIndex = Math.floor(Math.random() * randomEvents?.length);
      const event = randomEvents?.[randomIndex];
      setCurrentEvent(event);
      setIsVisible(true);
    };

    // Show first event after 5 seconds
    const initialTimer = setTimeout(showRandomEvent, 5000);

    // Then show random events every 30-60 seconds
    const interval = setInterval(() => {
      if (!isVisible) {
        showRandomEvent();
      }
    }, Math.random() * 30000 + 30000); // 30-60 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => setCurrentEvent(null), 300);
  };

  const handleAction = () => {
    console.log(`Action clicked: ${currentEvent?.action}`);
    handleDismiss();
  };

  if (!currentEvent || !isVisible) {
    return null;
  }

  return (
    <div className={`glass-card border-2 ${currentEvent?.border} ${currentEvent?.bg} animate-slide-up mb-4 relative overflow-hidden`}>
      {/* Animated background effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse"></div>
      </div>
      <div className="relative">
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-lg ${currentEvent?.bg} animate-pulse`}>
            <Icon name={currentEvent?.icon} size={20} className={currentEvent?.color} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className={`font-semibold ${currentEvent?.color} mb-1`}>
                  {currentEvent?.title}
                </h4>
                <p className="text-sm text-foreground">
                  {currentEvent?.message}
                </p>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDismiss}
                className="flex-shrink-0 h-6 w-6 hover:bg-muted/50"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>

            {/* Urgency indicator */}
            {currentEvent?.urgency === 'high' && (
              <div className="flex items-center space-x-1 mt-2">
                <div className="w-2 h-2 bg-error rounded-full animate-ping"></div>
                <span className="text-xs text-error font-medium">Urgent</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center space-x-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleAction}
                className={`${currentEvent?.border} ${currentEvent?.color} hover:${currentEvent?.bg}`}
              >
                {currentEvent?.action}
              </Button>
              
              {currentEvent?.type === 'quiz' && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MessageSquare"
                  iconPosition="left"
                  onClick={() => console.log('Ask AI for advice')}
                >
                  Ask AI
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar for timed events */}
        {currentEvent?.urgency === 'high' && (
          <div className="mt-3">
            <div className="w-full bg-muted/20 rounded-full h-1">
              <div 
                className={`h-1 rounded-full ${
                  currentEvent?.type === 'quiz' ? 'bg-warning' : 'bg-error'
                } animate-pulse`}
                style={{ width: '60%' }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Event starts in 30 minutes
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RandomEventNotification;