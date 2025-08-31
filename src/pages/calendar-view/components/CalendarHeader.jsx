import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarHeader = ({ 
  currentDate, 
  onDateChange, 
  viewMode, 
  onViewModeChange,
  onTodayClick,
  onExportClick 
}) => {
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentYear = new Date()?.getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(newDate?.getMonth() - 1);
    onDateChange(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(newDate?.getMonth() + 1);
    onDateChange(newDate);
  };

  const handleMonthSelect = (monthIndex) => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(monthIndex);
    onDateChange(newDate);
    setShowMonthPicker(false);
  };

  const handleYearSelect = (year) => {
    const newDate = new Date(currentDate);
    newDate?.setFullYear(year);
    onDateChange(newDate);
    setShowYearPicker(false);
  };

  return (
    <div className="bg-surface border-b border-border p-4">
      <div className="flex items-center justify-between mb-4">
        {/* Navigation Controls */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevMonth}
            className="hover:bg-muted"
          >
            <Icon name="ChevronLeft" size={20} />
          </Button>
          
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowMonthPicker(!showMonthPicker)}
              className="px-3 py-1 text-lg font-semibold text-foreground hover:bg-muted rounded-lg transition-colors relative"
            >
              {months?.[currentDate?.getMonth()]}
              {showMonthPicker && (
                <div className="absolute top-full left-0 mt-1 bg-surface border border-border rounded-lg shadow-elevation-3 z-50 grid grid-cols-3 gap-1 p-2 min-w-[200px]">
                  {months?.map((month, index) => (
                    <button
                      key={month}
                      onClick={() => handleMonthSelect(index)}
                      className={`px-2 py-1 text-sm rounded hover:bg-muted transition-colors ${
                        index === currentDate?.getMonth() ? 'bg-primary text-primary-foreground' : ''
                      }`}
                    >
                      {month?.slice(0, 3)}
                    </button>
                  ))}
                </div>
              )}
            </button>
            
            <button
              onClick={() => setShowYearPicker(!showYearPicker)}
              className="px-3 py-1 text-lg font-semibold text-foreground hover:bg-muted rounded-lg transition-colors relative"
            >
              {currentDate?.getFullYear()}
              {showYearPicker && (
                <div className="absolute top-full left-0 mt-1 bg-surface border border-border rounded-lg shadow-elevation-3 z-50 grid grid-cols-2 gap-1 p-2 min-w-[120px]">
                  {years?.map((year) => (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`px-2 py-1 text-sm rounded hover:bg-muted transition-colors ${
                        year === currentDate?.getFullYear() ? 'bg-primary text-primary-foreground' : ''
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}
            </button>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNextMonth}
            className="hover:bg-muted"
          >
            <Icon name="ChevronRight" size={20} />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onTodayClick}
            className="hidden sm:flex"
          >
            Today
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onExportClick}
            className="hover:bg-muted"
          >
            <Icon name="Download" size={18} />
          </Button>
        </div>
      </div>
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('month')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              viewMode === 'month' ?'bg-surface text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => onViewModeChange('week')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              viewMode === 'week' ?'bg-surface text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Week
          </button>
        </div>

        {/* Legend */}
        <div className="hidden sm:flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Attended</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-muted-foreground">Missed</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Risky</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
            <span className="text-muted-foreground">Upcoming</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;