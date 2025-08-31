import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const WeeklyLeaderboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('attendance');

  const leaderboardData = {
    attendance: [
      {
        rank: 1,
        name: 'Anonymous Ace',
        score: '98%',
        change: '+2',
        badge: 'crown',
        color: 'text-yellow-500'
      },
      {
        rank: 2,
        name: 'Study Warrior',
        score: '95%',
        change: '+1',
        badge: 'medal',
        color: 'text-gray-400'
      },
      {
        rank: 3,
        name: 'Class Champion',
        score: '92%',
        change: '-1',
        badge: 'award',
        color: 'text-orange-500'
      },
      {
        rank: 4,
        name: 'You',
        score: '78%',
        change: '+3',
        badge: null,
        color: 'text-primary',
        isCurrentUser: true
      },
      {
        rank: 5,
        name: 'Regular Student',
        score: '75%',
        change: '0',
        badge: null,
        color: 'text-muted-foreground'
      }
    ],
    bunks: [
      {
        rank: 1,
        name: 'Bunk Master',
        score: '2 bunks',
        change: '+1',
        badge: 'target',
        color: 'text-purple-500'
      },
      {
        rank: 2,
        name: 'Strategic Skipper',
        score: '3 bunks',
        change: '0',
        badge: 'zap',
        color: 'text-blue-500'
      },
      {
        rank: 3,
        name: 'Smart Bunker',
        score: '4 bunks',
        change: '-2',
        badge: 'brain',
        color: 'text-green-500'
      },
      {
        rank: 4,
        name: 'You',
        score: '5 bunks',
        change: '+1',
        badge: null,
        color: 'text-primary',
        isCurrentUser: true
      },
      {
        rank: 5,
        name: 'Casual Bunker',
        score: '6 bunks',
        change: '+2',
        badge: null,
        color: 'text-muted-foreground'
      }
    ]
  };

  const categories = [
    { id: 'attendance', label: 'Attendance', icon: 'CheckCircle' },
    { id: 'bunks', label: 'Smart Bunks', icon: 'Target' }
  ];

  const currentData = leaderboardData?.[selectedCategory];

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return 'Crown';
      case 2: return 'Medal';
      case 3: return 'Award';
      default: return null;
    }
  };

  const getChangeIcon = (change) => {
    if (change?.startsWith('+')) return { icon: 'TrendingUp', color: 'text-success' };
    if (change?.startsWith('-')) return { icon: 'TrendingDown', color: 'text-error' };
    return { icon: 'Minus', color: 'text-muted-foreground' };
  };

  return (
    <div className="glass-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Weekly Leaderboard</h3>
        <div className="flex items-center space-x-1">
          <Icon name="Trophy" size={16} className="text-accent" />
          <span className="text-xs text-muted-foreground">Resets Monday</span>
        </div>
      </div>
      {/* Category Tabs */}
      <div className="flex space-x-1 mb-4 bg-muted/20 p-1 rounded-lg">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
              selectedCategory === category?.id
                ? 'bg-surface text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={category?.icon} size={14} />
            <span>{category?.label}</span>
          </button>
        ))}
      </div>
      {/* Leaderboard List */}
      <div className="space-y-2">
        {currentData?.map((entry) => (
          <div
            key={entry?.rank}
            className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
              entry?.isCurrentUser
                ? 'bg-primary/10 border border-primary/20 shadow-sm'
                : 'hover:bg-muted/20'
            }`}
          >
            {/* Rank */}
            <div className="flex items-center justify-center w-8 h-8">
              {entry?.rank <= 3 ? (
                <Icon 
                  name={getRankIcon(entry?.rank)} 
                  size={20} 
                  className={entry?.color}
                />
              ) : (
                <span className={`font-bold ${entry?.color}`}>
                  {entry?.rank}
                </span>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <span className={`font-medium ${entry?.isCurrentUser ? 'text-primary' : 'text-foreground'}`}>
                  {entry?.name}
                </span>
                {entry?.badge && (
                  <Icon name={entry?.badge} size={14} className={entry?.color} />
                )}
                {entry?.isCurrentUser && (
                  <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                    You
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm text-muted-foreground">
                  {entry?.score}
                </span>
                {entry?.change !== '0' && (
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={getChangeIcon(entry?.change)?.icon} 
                      size={12} 
                      className={getChangeIcon(entry?.change)?.color}
                    />
                    <span className={`text-xs ${getChangeIcon(entry?.change)?.color}`}>
                      {entry?.change}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Achievement Badge */}
            {entry?.rank === 1 && (
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center">
                <Icon name="Star" size={16} color="white" />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Weekly Stats */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-sm font-medium text-foreground">Your Rank</div>
            <div className="text-lg font-bold text-primary">#4</div>
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Points to #3</div>
            <div className="text-lg font-bold text-accent">14%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyLeaderboard;