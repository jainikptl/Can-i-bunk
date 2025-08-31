import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ThemeToggle = () => {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [isAnimating, setIsAnimating] = useState(false);

  const themes = [
    { id: 'default', name: 'Default', colors: ['#6366F1', '#8B5CF6'] },
    { id: 'ocean', name: 'Ocean', colors: ['#0EA5E9', '#06B6D4'] },
    { id: 'sunset', name: 'Sunset', colors: ['#F59E0B', '#EF4444'] },
    { id: 'forest', name: 'Forest', colors: ['#10B981', '#059669'] },
    { id: 'purple', name: 'Purple', colors: ['#8B5CF6', '#A855F7'] }
  ];

  useEffect(() => {
    // Get saved theme or set random daily theme
    const savedTheme = localStorage.getItem('dailyTheme');
    const today = new Date()?.toDateString();
    const lastThemeDate = localStorage.getItem('lastThemeDate');

    if (savedTheme && lastThemeDate === today) {
      setCurrentTheme(savedTheme);
    } else {
      // Set random theme for the day
      const randomTheme = themes?.[Math.floor(Math.random() * themes?.length)];
      setCurrentTheme(randomTheme?.id);
      localStorage.setItem('dailyTheme', randomTheme?.id);
      localStorage.setItem('lastThemeDate', today);
    }
  }, []);

  const handleThemeChange = () => {
    setIsAnimating(true);
    
    setTimeout(() => {
      const currentIndex = themes?.findIndex(theme => theme?.id === currentTheme);
      const nextIndex = (currentIndex + 1) % themes?.length;
      const nextTheme = themes?.[nextIndex];
      
      setCurrentTheme(nextTheme?.id);
      localStorage.setItem('dailyTheme', nextTheme?.id);
      localStorage.setItem('lastThemeDate', new Date()?.toDateString());
      
      setIsAnimating(false);
    }, 150);
  };

  const getCurrentTheme = () => {
    return themes?.find(theme => theme?.id === currentTheme) || themes?.[0];
  };

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleThemeChange}
        className={`transition-all duration-300 hover:bg-muted ${
          isAnimating ? 'scale-95' : 'hover:scale-105'
        }`}
        aria-label="Change theme"
      >
        <Icon 
          name="Palette" 
          size={20} 
          className={`transition-transform duration-300 ${
            isAnimating ? 'rotate-180' : ''
          }`}
        />
      </Button>
      <div className="hidden sm:flex items-center space-x-2">
        <div 
          className="w-4 h-4 rounded-full shadow-sm transition-all duration-300"
          style={{ 
            background: `linear-gradient(135deg, ${getCurrentTheme()?.colors?.[0]}, ${getCurrentTheme()?.colors?.[1]})` 
          }}
        />
        <span className="text-sm font-medium text-muted-foreground">
          {getCurrentTheme()?.name}
        </span>
      </div>
    </div>
  );
};

export default ThemeToggle;