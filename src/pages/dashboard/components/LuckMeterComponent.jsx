import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LuckMeterComponent = () => {
  const [luckScore, setLuckScore] = useState(73);
  const [particles, setParticles] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const generateParticles = () => {
    const newParticles = [];
    for (let i = 0; i < 8; i++) {
      newParticles?.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 2
      });
    }
    setParticles(newParticles);
  };

  useEffect(() => {
    generateParticles();
    const interval = setInterval(() => {
      const newScore = Math.floor(Math.random() * 40) + 60; // 60-100 range
      setLuckScore(newScore);
      setIsAnimating(true);
      generateParticles();
      setTimeout(() => setIsAnimating(false), 1000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getLuckLevel = (score) => {
    if (score >= 90) return { level: 'Legendary', color: 'text-purple-500', bg: 'bg-purple-500/10' };
    if (score >= 80) return { level: 'High', color: 'text-success', bg: 'bg-success/10' };
    if (score >= 70) return { level: 'Good', color: 'text-primary', bg: 'bg-primary/10' };
    if (score >= 60) return { level: 'Fair', color: 'text-warning', bg: 'bg-warning/10' };
    return { level: 'Low', color: 'text-error', bg: 'bg-error/10' };
  };

  const luckLevel = getLuckLevel(luckScore);
  const rotation = (luckScore / 100) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="glass-card hover-lift relative overflow-hidden">
      {/* Animated particles */}
      {particles?.map((particle) => (
        <div
          key={particle?.id}
          className="absolute w-1 h-1 bg-accent rounded-full opacity-60 animate-ping"
          style={{
            left: `${particle?.x}%`,
            top: `${particle?.y}%`,
            animationDelay: `${particle?.delay}s`,
            animationDuration: `${particle?.duration}s`
          }}
        />
      ))}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Luck Meter</h3>
        <div className={`px-3 py-1 rounded-full ${luckLevel?.bg}`}>
          <span className={`text-sm font-medium ${luckLevel?.color}`}>
            {luckLevel?.level}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-32 h-16">
          {/* Gauge background */}
          <svg className="w-32 h-16" viewBox="0 0 128 64">
            <path
              d="M 16 48 A 32 32 0 0 1 112 48"
              stroke="var(--color-muted)"
              strokeWidth="8"
              fill="none"
              className="opacity-20"
            />
            <path
              d="M 16 48 A 32 32 0 0 1 112 48"
              stroke={luckScore >= 90 ? '#8B5CF6' : luckScore >= 80 ? 'var(--color-success)' : 
                     luckScore >= 70 ? 'var(--color-primary)' : luckScore >= 60 ? 'var(--color-warning)' : 'var(--color-error)'}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="100.53"
              strokeDashoffset={100.53 - (luckScore / 100) * 100.53}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          {/* Needle */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 origin-bottom">
            <div
              className={`w-0.5 h-8 bg-foreground transition-transform duration-1000 ease-out ${
                isAnimating ? 'animate-pulse' : ''
              }`}
              style={{ transform: `rotate(${rotation}deg)` }}
            />
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-foreground rounded-full" />
          </div>
        </div>
      </div>
      <div className="text-center mb-4">
        <div className={`text-3xl font-bold ${luckLevel?.color} ${isAnimating ? 'animate-pulse' : ''}`}>
          {luckScore}%
        </div>
        <p className="text-sm text-muted-foreground">Today's Luck Score</p>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Bunk Success Rate</span>
          <span className="font-medium text-foreground">{Math.floor(luckScore * 0.8)}%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Random Event Chance</span>
          <span className="font-medium text-foreground">{Math.floor((100 - luckScore) * 0.3)}%</span>
        </div>
      </div>
      {luckScore >= 90 && (
        <div className="mt-3 p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Star" size={16} className="text-purple-500" />
            <span className="text-xs text-purple-500 font-medium">
              Legendary luck! Perfect day to take risks!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LuckMeterComponent;