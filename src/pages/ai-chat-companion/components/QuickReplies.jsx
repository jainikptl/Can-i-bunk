import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickReplies = ({ onQuickReply, disabled = false }) => {
  const quickReplies = [
    {
      id: 'should-attend',
      text: 'Should I attend today?',
      icon: 'Calendar',
      color: 'primary'
    },
    {
      id: 'risk-level',
      text: 'Show my risk level',
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      id: 'motivate',
      text: 'Motivate me',
      icon: 'Zap',
      color: 'success'
    },
    {
      id: 'attendance-stats',
      text: 'My attendance stats',
      icon: 'BarChart3',
      color: 'secondary'
    }
  ];

  return (
    <div className="px-4 py-3 border-t border-border bg-surface/50">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="Sparkles" size={16} className="text-accent" />
        <span className="text-sm font-medium text-foreground">Quick Actions</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {quickReplies?.map((reply) => (
          <Button
            key={reply?.id}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onQuickReply(reply)}
            className="justify-start text-left h-auto py-3 px-3 hover-lift"
            iconName={reply?.icon}
            iconPosition="left"
            iconSize={16}
          >
            <span className="text-xs leading-tight">{reply?.text}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickReplies;