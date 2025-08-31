import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MoodSelector = ({ onMoodSelect, selectedMood, disabled = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const moods = [
    {
      id: 'motivated',
      label: 'Motivated',
      icon: 'Zap',
      color: 'text-success',
      bgColor: 'bg-success/10 border-success/20'
    },
    {
      id: 'tired',
      label: 'Tired',
      icon: 'Coffee',
      color: 'text-warning',
      bgColor: 'bg-warning/10 border-warning/20'
    },
    {
      id: 'sick',
      label: 'Sick',
      icon: 'Thermometer',
      color: 'text-error',
      bgColor: 'bg-error/10 border-error/20'
    },
    {
      id: 'lazy',
      label: 'Lazy',
      icon: 'Bed',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted border-border'
    },
    {
      id: 'stressed',
      label: 'Stressed',
      icon: 'Brain',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10 border-destructive/20'
    },
    {
      id: 'happy',
      label: 'Happy',
      icon: 'Smile',
      color: 'text-primary',
      bgColor: 'bg-primary/10 border-primary/20'
    }
  ];

  const handleMoodSelect = (mood) => {
    onMoodSelect(mood);
    setIsExpanded(false);
  };

  const selectedMoodData = moods?.find(m => m?.id === selectedMood);

  return (
    <div className="px-4 py-3 border-t border-border bg-surface/30">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Heart" size={16} className="text-accent" />
          <span className="text-sm font-medium text-foreground">How are you feeling?</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          disabled={disabled}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          iconSize={14}
        >
          {selectedMoodData ? selectedMoodData?.label : 'Select mood'}
        </Button>
      </div>
      {isExpanded && (
        <div className="grid grid-cols-3 gap-2 animate-fade-in">
          {moods?.map((mood) => (
            <button
              key={mood?.id}
              onClick={() => handleMoodSelect(mood)}
              disabled={disabled}
              className={`
                p-3 rounded-xl border-2 transition-all duration-200 hover-lift
                ${selectedMood === mood?.id ? mood?.bgColor : 'bg-surface border-border hover:bg-muted/50'}
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <div className="flex flex-col items-center space-y-1">
                <Icon 
                  name={mood?.icon} 
                  size={20} 
                  className={selectedMood === mood?.id ? mood?.color : 'text-muted-foreground'} 
                />
                <span className={`text-xs font-medium ${
                  selectedMood === mood?.id ? mood?.color : 'text-muted-foreground'
                }`}>
                  {mood?.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
      {selectedMoodData && !isExpanded && (
        <div className={`flex items-center space-x-2 p-2 rounded-lg ${selectedMoodData?.bgColor} animate-fade-in`}>
          <Icon name={selectedMoodData?.icon} size={16} className={selectedMoodData?.color} />
          <span className={`text-sm ${selectedMoodData?.color}`}>
            Feeling {selectedMoodData?.label?.toLowerCase()} today
          </span>
        </div>
      )}
    </div>
  );
};

export default MoodSelector;