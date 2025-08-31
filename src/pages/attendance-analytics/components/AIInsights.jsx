import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIInsights = ({ className = '' }) => {
  const [insights, setInsights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedInsight, setExpandedInsight] = useState(null);

  useEffect(() => {
    // Simulate AI insights loading
    const timer = setTimeout(() => {
      setInsights([
        {
          id: 1,
          type: 'warning',
          title: 'Attendance Risk Alert',
          summary: 'Your Data Structures attendance is approaching the minimum threshold.',
          details: `Based on your current attendance pattern of 73%, you need to attend at least 8 out of the next 10 classes to maintain the 75% minimum requirement.\n\nMissing more than 2 classes could put you at risk of academic penalties.`,
          confidence: 92,
          action: 'Attend next 3 classes',
          priority: 'high'
        },
        {
          id: 2,
          type: 'success',
          title: 'Perfect Week Streak',
          summary: 'You maintained 100% attendance this week across all subjects.',
          details: `Congratulations! This is your 3rd consecutive week with perfect attendance.\n\nThis consistency puts you in the top 15% of students in your batch and significantly improves your semester performance outlook.`,
          confidence: 100,
          action: 'Keep it up!',
          priority: 'medium'
        },
        {
          id: 3,
          type: 'info',
          title: 'Pattern Analysis',
          summary: 'You tend to miss more classes on Fridays (40% absence rate).',
          details: `Analysis of your 8-week attendance shows Friday classes have the highest absence rate.\n\nConsider scheduling important activities on other days or setting Friday reminders to improve overall attendance.`,
          confidence: 87,
          action: 'Set Friday reminders',
          priority: 'low'
        },
        {
          id: 4,
          type: 'prediction',
          title: 'Semester Projection',
          summary: 'At current rate, you will finish with 78% overall attendance.',
          details: `Based on your attendance trends and remaining classes, you are projected to achieve 78% attendance by semester end.\n\nThis is above the minimum requirement and puts you in a safe zone for academic standing.`,
          confidence: 85,
          action: 'Maintain current pace',
          priority: 'medium'
        }
      ]);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const getInsightIcon = (type) => {
    switch (type) {
      case 'warning':
        return 'AlertTriangle';
      case 'success':
        return 'CheckCircle';
      case 'prediction':
        return 'TrendingUp';
      default:
        return 'Info';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'success':
        return 'text-success bg-success/10 border-success/20';
      case 'prediction':
        return 'text-secondary bg-secondary/10 border-secondary/20';
      default:
        return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-error text-error-foreground',
      medium: 'bg-warning text-warning-foreground',
      low: 'bg-muted text-muted-foreground'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors?.[priority]}`}>
        {priority?.toUpperCase()}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className={`glass-card p-6 ${className}`}>
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
            <p className="text-sm text-muted-foreground">Analyzing your attendance patterns...</p>
          </div>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 })?.map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-6 h-6 bg-muted rounded" />
                <div className="h-4 bg-muted rounded w-1/3" />
              </div>
              <div className="h-3 bg-muted rounded w-full mb-2" />
              <div className="h-3 bg-muted rounded w-2/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`glass-card p-6 ${className}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center glow-primary">
          <Icon name="Brain" size={20} color="white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
          <p className="text-sm text-muted-foreground">Personalized recommendations based on your patterns</p>
        </div>
      </div>
      <div className="space-y-4">
        {insights?.map((insight) => (
          <div
            key={insight?.id}
            className={`border rounded-xl p-4 transition-all duration-300 hover:shadow-elevation-2 ${getInsightColor(insight?.type)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Icon name={getInsightIcon(insight?.type)} size={20} />
                <div>
                  <h4 className="font-semibold text-foreground">{insight?.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    {getPriorityBadge(insight?.priority)}
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Icon name="Zap" size={12} />
                      <span>{insight?.confidence}% confidence</span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setExpandedInsight(
                  expandedInsight === insight?.id ? null : insight?.id
                )}
              >
                <Icon 
                  name={expandedInsight === insight?.id ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                />
              </Button>
            </div>

            <p className="text-sm text-foreground mb-3">{insight?.summary}</p>

            {expandedInsight === insight?.id && (
              <div className="animate-fade-in space-y-3 pt-3 border-t border-border/50">
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {insight?.details}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Target" size={16} className="text-accent" />
                    <span className="text-sm font-medium text-accent-foreground">
                      Recommended Action: {insight?.action}
                    </span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Icon name="ExternalLink" size={14} className="mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
          </div>
          <Button variant="ghost" size="sm">
            <Icon name="RefreshCw" size={16} className="mr-2" />
            Refresh Insights
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;