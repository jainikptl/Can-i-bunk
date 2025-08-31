import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIPredictionCard = () => {
  const [currentPrediction, setCurrentPrediction] = useState(0);
  const [mood, setMood] = useState('neutral');

  const predictions = [
    {
      id: 1,
      recommendation: "Safe to bunk today! Your attendance is solid.",
      confidence: 92,
      reasoning: "You have 3 buffer classes and no important topics scheduled.",
      mood: "confident",
      icon: "ThumbsUp",
      color: "text-success"
    },
    {
      id: 2,
      recommendation: "Risky move! Consider attending this one.",
      confidence: 67,
      reasoning: "Professor mentioned potential surprise quiz last week.",
      mood: "cautious",
      icon: "AlertTriangle",
      color: "text-warning"
    },
    {
      id: 3,
      recommendation: "Don\'t even think about it!",
      confidence: 95,
      reasoning: "You\'re already at 74% and this is a lab session.",
      mood: "serious",
      icon: "XCircle",
      color: "text-error"
    }
  ];

  const moods = [
    { id: 'tired', label: 'Tired', icon: 'Moon', color: 'text-blue-500' },
    { id: 'sick', label: 'Sick', icon: 'Thermometer', color: 'text-red-500' },
    { id: 'lazy', label: 'Lazy', icon: 'Coffee', color: 'text-orange-500' },
    { id: 'motivated', label: 'Motivated', icon: 'Zap', color: 'text-green-500' },
    { id: 'neutral', label: 'Neutral', icon: 'Meh', color: 'text-gray-500' }
  ];

  const wittyAdvice = [
    "Remember, attendance is like pizza - even when it's bad, it's still better than nothing! 🍕",
    "Your future self is either thanking you or plotting revenge. Choose wisely! 😈",
    "Bunking is an art form, but don't become Picasso overnight! 🎨",
    "The professor might not notice you're gone, but your grades definitely will! 📊",
    "Life's too short to attend every class... but also too short to fail! 🤔"
  ];

  const [currentAdvice, setCurrentAdvice] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdvice(prev => (prev + 1) % wittyAdvice?.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const currentPred = predictions?.[currentPrediction];

  const getMoodBasedSuggestion = (selectedMood) => {
    const suggestions = {
      tired: "Maybe grab a coffee and power through? Your attendance needs you!",
      sick: "Health first! But maybe attend online if possible?",
      lazy: "We\'ve all been there. Sometimes the best motivation is just showing up!",
      motivated: "Perfect! Channel that energy into perfect attendance!",
      neutral: "Let the AI decide for you - that\'s what it\'s here for!"
    };
    return suggestions?.[selectedMood] || suggestions?.neutral;
  };

  return (
    <div className="glass-card hover-lift">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">AI Prediction Engine</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground">Live Analysis</span>
        </div>
      </div>
      {/* Current Prediction */}
      <div className="mb-6">
        <div className="flex items-start space-x-3 mb-3">
          <div className={`p-2 rounded-lg bg-muted/20`}>
            <Icon name={currentPred?.icon} size={20} className={currentPred?.color} />
          </div>
          <div className="flex-1">
            <p className="font-medium text-foreground mb-1">
              {currentPred?.recommendation}
            </p>
            <p className="text-sm text-muted-foreground">
              {currentPred?.reasoning}
            </p>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">Confidence Score</span>
          <span className={`font-bold ${currentPred?.color}`}>
            {currentPred?.confidence}%
          </span>
        </div>
        <div className="w-full bg-muted/20 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ${
              currentPred?.confidence >= 80 ? 'bg-success' :
              currentPred?.confidence >= 60 ? 'bg-warning' : 'bg-error'
            }`}
            style={{ width: `${currentPred?.confidence}%` }}
          ></div>
        </div>
      </div>
      {/* Mood Selection */}
      <div className="mb-4">
        <label className="text-sm font-medium text-foreground mb-2 block">
          How are you feeling today?
        </label>
        <div className="flex flex-wrap gap-2">
          {moods?.map((moodOption) => (
            <button
              key={moodOption?.id}
              onClick={() => setMood(moodOption?.id)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs transition-all ${
                mood === moodOption?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/20 text-muted-foreground hover:bg-muted/40'
              }`}
            >
              <Icon name={moodOption?.icon} size={12} />
              <span>{moodOption?.label}</span>
            </button>
          ))}
        </div>
        {mood !== 'neutral' && (
          <p className="text-xs text-muted-foreground mt-2">
            {getMoodBasedSuggestion(mood)}
          </p>
        )}
      </div>
      {/* Witty Advice */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-4">
        <div className="flex items-start space-x-2">
          <Icon name="MessageCircle" size={16} className="text-accent mt-0.5" />
          <p className="text-sm text-foreground">
            {wittyAdvice?.[currentAdvice]}
          </p>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPrediction((prev) => (prev + 1) % predictions?.length)}
          iconName="RefreshCw"
          iconPosition="left"
          className="flex-1"
        >
          New Prediction
        </Button>
        <Button
          variant="default"
          size="sm"
          iconName="MessageSquare"
          iconPosition="left"
          className="flex-1"
        >
          Ask AI
        </Button>
      </div>
    </div>
  );
};

export default AIPredictionCard;