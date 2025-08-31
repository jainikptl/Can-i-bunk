import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeatmapChart = ({ data, title = "Weekly Attendance Pattern" }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCell, setSelectedCell] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  // Mock heatmap data
  const heatmapData = days?.map(day => 
    timeSlots?.map(time => ({
      day,
      time,
      value: Math.floor(Math.random() * 100),
      classes: Math.floor(Math.random() * 3) + 1,
      course: ['Data Structures', 'Algorithms', 'Database Systems']?.[Math.floor(Math.random() * 3)]
    }))
  );

  const getIntensityColor = (value) => {
    if (value >= 90) return 'bg-success text-white';
    if (value >= 75) return 'bg-success/70 text-white';
    if (value >= 60) return 'bg-warning text-white';
    if (value >= 40) return 'bg-warning/70 text-white';
    if (value >= 20) return 'bg-error/70 text-white';
    return 'bg-error text-white';
  };

  const handleCellClick = (dayIndex, timeIndex) => {
    const cellData = heatmapData?.[dayIndex]?.[timeIndex];
    setSelectedCell({ ...cellData, dayIndex, timeIndex });
  };

  if (isLoading) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 63 })?.map((_, index) => (
            <div key={index} className="h-8 bg-muted rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <Button variant="ghost" size="icon">
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Header with days */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            <div className="h-8" /> {/* Empty cell for time column */}
            {days?.map(day => (
              <div key={day} className="h-8 flex items-center justify-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          {timeSlots?.map((time, timeIndex) => (
            <div key={time} className="grid grid-cols-7 gap-1 mb-1">
              <div className="h-8 flex items-center text-xs text-muted-foreground pr-2">
                {time}
              </div>
              {days?.map((day, dayIndex) => {
                const cellData = heatmapData?.[dayIndex]?.[timeIndex];
                return (
                  <button
                    key={`${day}-${time}`}
                    onClick={() => handleCellClick(dayIndex, timeIndex)}
                    className={`h-8 rounded transition-all duration-200 hover:scale-105 hover:shadow-md ${getIntensityColor(cellData?.value)} ${
                      selectedCell?.dayIndex === dayIndex && selectedCell?.timeIndex === timeIndex
                        ? 'ring-2 ring-primary ring-offset-2' :''
                    }`}
                    title={`${day} ${time}: ${cellData?.value}% attendance`}
                  >
                    <span className="text-xs font-medium">
                      {cellData?.value}%
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">Attendance Rate:</span>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-error rounded" />
            <span className="text-xs text-muted-foreground">Low</span>
            <div className="w-4 h-4 bg-warning rounded" />
            <span className="text-xs text-muted-foreground">Medium</span>
            <div className="w-4 h-4 bg-success rounded" />
            <span className="text-xs text-muted-foreground">High</span>
          </div>
        </div>
        
        {selectedCell && (
          <div className="glass bg-primary/10 px-3 py-2 rounded-lg">
            <p className="text-sm font-medium text-foreground">
              {selectedCell?.day} {selectedCell?.time}
            </p>
            <p className="text-xs text-muted-foreground">
              {selectedCell?.value}% • {selectedCell?.course}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeatmapChart;