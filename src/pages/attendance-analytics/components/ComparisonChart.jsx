import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonChart = ({ title = "Performance vs Peers", height = 350 }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showPeers, setShowPeers] = useState(true);
  const [timeframe, setTimeframe] = useState('semester');

  // Mock comparison data
  const comparisonData = [
    { week: 'Week 1', you: 95, peers: 88, class: 85 },
    { week: 'Week 2', you: 90, peers: 87, class: 84 },
    { week: 'Week 3', you: 85, peers: 86, class: 83 },
    { week: 'Week 4', you: 80, peers: 85, class: 82 },
    { week: 'Week 5', you: 75, peers: 84, class: 81 },
    { week: 'Week 6', you: 78, peers: 83, class: 80 },
    { week: 'Week 7', you: 82, peers: 82, class: 79 },
    { week: 'Week 8', you: 85, peers: 81, class: 78 },
    { week: 'Week 9', you: 88, peers: 80, class: 77 },
    { week: 'Week 10', you: 90, peers: 79, class: 76 }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="glass-card p-4 border border-border shadow-elevation-3">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground capitalize">
                  {entry?.dataKey === 'you' ? 'Your Performance' : 
                   entry?.dataKey === 'peers' ? 'Peer Average' : 'Class Average'}
                </span>
              </div>
              <span className="text-sm font-medium" style={{ color: entry?.color }}>
                {entry?.value}%
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="glass-card p-6" style={{ height }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="flex items-center justify-center h-full">
          <div className="animate-pulse space-y-2 w-full">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/2" />
            <div className="h-4 bg-muted rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6" style={{ height }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">Compare your attendance with anonymized peer data</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={showPeers ? "default" : "outline"}
            size="sm"
            onClick={() => setShowPeers(!showPeers)}
          >
            <Icon name="Users" size={16} className="mr-2" />
            Peers
          </Button>
          <Button variant="ghost" size="icon">
            <Icon name="Settings" size={16} />
          </Button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="70%">
        <AreaChart data={comparisonData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorYou" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPeers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorClass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="week" 
            stroke="var(--color-muted-foreground)"
            fontSize={12}
          />
          <YAxis 
            stroke="var(--color-muted-foreground)"
            fontSize={12}
            domain={[70, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          
          <Area
            type="monotone"
            dataKey="you"
            stroke="var(--color-primary)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorYou)"
            name="Your Performance"
          />
          
          {showPeers && (
            <Area
              type="monotone"
              dataKey="peers"
              stroke="var(--color-secondary)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPeers)"
              name="Peer Average"
            />
          )}
          
          <Area
            type="monotone"
            dataKey="class"
            stroke="var(--color-accent)"
            strokeWidth={2}
            strokeDasharray="5 5"
            fillOpacity={1}
            fill="url(#colorClass)"
            name="Class Average"
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Performance Summary */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span className="text-sm font-medium text-foreground">You</span>
          </div>
          <p className="text-lg font-bold text-primary">85%</p>
          <p className="text-xs text-muted-foreground">Current</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-secondary rounded-full" />
            <span className="text-sm font-medium text-foreground">Peers</span>
          </div>
          <p className="text-lg font-bold text-secondary">79%</p>
          <p className="text-xs text-muted-foreground">Average</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Trend</span>
          </div>
          <p className="text-lg font-bold text-success">+6%</p>
          <p className="text-xs text-muted-foreground">Above peers</p>
        </div>
      </div>
    </div>
  );
};

export default ComparisonChart;