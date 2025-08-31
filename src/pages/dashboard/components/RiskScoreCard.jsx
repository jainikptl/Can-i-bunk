import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RiskScoreCard = () => {
  const [riskScore, setRiskScore] = useState(42);
  const [trend, setTrend] = useState('stable');

  useEffect(() => {
    const interval = setInterval(() => {
      const newScore = Math.floor(Math.random() * 100);
      const oldScore = riskScore;
      setRiskScore(newScore);
      
      if (newScore > oldScore + 5) setTrend('increasing');
      else if (newScore < oldScore - 5) setTrend('decreasing');
      else setTrend('stable');
    }, 12000);

    return () => clearInterval(interval);
  }, [riskScore]);

  const getRiskLevel = (score) => {
    if (score >= 80) return { 
      level: 'Critical', 
      color: 'text-red-600', 
      bg: 'bg-red-600/10', 
      border: 'border-red-600/20',
      icon: 'AlertTriangle'
    };
    if (score >= 60) return { 
      level: 'High', 
      color: 'text-error', 
      bg: 'bg-error/10', 
      border: 'border-error/20',
      icon: 'AlertCircle'
    };
    if (score >= 40) return { 
      level: 'Medium', 
      color: 'text-warning', 
      bg: 'bg-warning/10', 
      border: 'border-warning/20',
      icon: 'AlertTriangle'
    };
    if (score >= 20) return { 
      level: 'Low', 
      color: 'text-primary', 
      bg: 'bg-primary/10', 
      border: 'border-primary/20',
      icon: 'Info'
    };
    return { 
      level: 'Minimal', 
      color: 'text-success', 
      bg: 'bg-success/10', 
      border: 'border-success/20',
      icon: 'CheckCircle'
    };
  };

  const getTrendIcon = (trendType) => {
    switch (trendType) {
      case 'increasing': return { icon: 'TrendingUp', color: 'text-error' };
      case 'decreasing': return { icon: 'TrendingDown', color: 'text-success' };
      default: return { icon: 'Minus', color: 'text-muted-foreground' };
    }
  };

  const riskLevel = getRiskLevel(riskScore);
  const trendInfo = getTrendIcon(trend);

  const riskFactors = [
    { 
      factor: 'Attendance Percentage', 
      impact: riskScore > 60 ? 'High' : riskScore > 30 ? 'Medium' : 'Low',
      value: '78%'
    },
    { 
      factor: 'Recent Bunks', 
      impact: riskScore > 50 ? 'High' : 'Low',
      value: '2 this week'
    },
    { 
      factor: 'Upcoming Tests', 
      impact: 'Medium',
      value: '1 next week'
    },
    { 
      factor: 'Professor Strictness', 
      impact: riskScore > 70 ? 'High' : 'Medium',
      value: 'Moderate'
    }
  ];

  return (
    <div className="glass-card hover-lift">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Risk Assessment</h3>
        <div className="flex items-center space-x-2">
          <Icon name={trendInfo?.icon} size={16} className={trendInfo?.color} />
          <span className={`text-xs ${trendInfo?.color}`}>
            {trend === 'stable' ? 'Stable' : trend === 'increasing' ? 'Rising' : 'Falling'}
          </span>
        </div>
      </div>
      {/* Risk Score Display */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${riskLevel?.bg} ${riskLevel?.border} border-2 mb-2`}>
          <div className="text-center">
            <div className={`text-2xl font-bold ${riskLevel?.color}`}>
              {riskScore}
            </div>
            <div className="text-xs text-muted-foreground">
              Risk
            </div>
          </div>
        </div>
        <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full ${riskLevel?.bg} ${riskLevel?.border} border`}>
          <Icon name={riskLevel?.icon} size={14} className={riskLevel?.color} />
          <span className={`text-sm font-medium ${riskLevel?.color}`}>
            {riskLevel?.level} Risk
          </span>
        </div>
      </div>
      {/* Risk Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Safe</span>
          <span>Critical</span>
        </div>
        <div className="w-full bg-muted/20 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ${
              riskScore >= 80 ? 'bg-red-600' :
              riskScore >= 60 ? 'bg-error' :
              riskScore >= 40 ? 'bg-warning' :
              riskScore >= 20 ? 'bg-primary' : 'bg-success'
            }`}
            style={{ width: `${riskScore}%` }}
          ></div>
        </div>
      </div>
      {/* Risk Factors */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-foreground mb-2">Risk Factors</h4>
        {riskFactors?.map((factor, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex-1">
              <span className="text-muted-foreground">{factor?.factor}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-foreground font-medium">{factor?.value}</span>
              <span className={`px-2 py-0.5 rounded text-xs ${
                factor?.impact === 'High' ? 'bg-error/10 text-error' :
                factor?.impact === 'Medium'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
              }`}>
                {factor?.impact}
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* Risk Advice */}
      {riskScore >= 70 && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-error mt-0.5" />
            <div>
              <p className="text-sm font-medium text-error">High Risk Alert!</p>
              <p className="text-xs text-error/80 mt-1">
                Consider attending the next few classes to improve your standing.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskScoreCard;