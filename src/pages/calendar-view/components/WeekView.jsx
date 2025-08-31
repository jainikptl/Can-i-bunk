import React from 'react';
import Icon from '../../../components/AppIcon';

const WeekView = ({ currentDate, attendanceData, onDateClick, selectedDate }) => {
  const today = new Date();
  
  // Get the start of the week (Sunday)
  const startOfWeek = new Date(currentDate);
  const dayOfWeek = startOfWeek?.getDay();
  startOfWeek?.setDate(startOfWeek?.getDate() - dayOfWeek);
  
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date?.setDate(startOfWeek?.getDate() + i);
    weekDays?.push(date);
  }
  
  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const getClassesForDateTime = (date, timeSlot) => {
    const dateKey = date?.toISOString()?.split('T')?.[0];
    const dayData = attendanceData?.[dateKey];
    
    if (!dayData) return [];
    
    return dayData?.classes?.filter(classItem => {
      const classTime = new Date(`2000-01-01 ${classItem.time}`);
      const slotTime = new Date(`2000-01-01 ${timeSlot}`);
      const timeDiff = Math.abs(classTime?.getTime() - slotTime?.getTime());
      return timeDiff < 3600000; // Within 1 hour
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'attended': return 'bg-success border-success text-success-foreground';
      case 'missed': return 'bg-error border-error text-error-foreground';
      case 'risky': return 'bg-warning border-warning text-warning-foreground';
      case 'upcoming': return 'bg-muted border-muted-foreground text-foreground';
      default: return 'bg-muted border-border text-muted-foreground';
    }
  };

  const isToday = (date) => {
    return date?.toDateString() === today?.toDateString();
  };

  const isSelected = (date) => {
    return selectedDate && date?.toDateString() === selectedDate?.toDateString();
  };

  return (
    <div className="bg-surface overflow-hidden">
      {/* Week header */}
      <div className="grid grid-cols-8 border-b border-border">
        <div className="p-3 border-r border-border">
          <span className="text-sm font-medium text-muted-foreground">Time</span>
        </div>
        {weekDays?.map((date, index) => (
          <button
            key={index}
            onClick={() => onDateClick(date)}
            className={`p-3 text-center border-r border-border last:border-r-0 transition-colors hover:bg-muted/50 ${
              isSelected(date) ? 'bg-primary/10' : isToday(date) ?'bg-accent/10' : ''
            }`}
          >
            <div className="flex flex-col items-center">
              <span className="text-xs text-muted-foreground">
                {date?.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className={`text-lg font-semibold ${
                isSelected(date) ? 'text-primary' : isToday(date) ?'text-accent-foreground': 'text-foreground'
              }`}>
                {date?.getDate()}
              </span>
              {isToday(date) && (
                <div className="w-2 h-2 bg-accent rounded-full mt-1"></div>
              )}
            </div>
          </button>
        ))}
      </div>
      {/* Time slots and classes */}
      <div className="max-h-96 overflow-y-auto">
        {timeSlots?.map((timeSlot, timeIndex) => (
          <div key={timeIndex} className="grid grid-cols-8 border-b border-border last:border-b-0">
            <div className="p-3 border-r border-border bg-muted/30">
              <span className="text-sm font-medium text-muted-foreground">{timeSlot}</span>
            </div>
            {weekDays?.map((date, dayIndex) => {
              const classes = getClassesForDateTime(date, timeSlot);
              return (
                <div key={dayIndex} className="p-2 border-r border-border last:border-r-0 min-h-[60px]">
                  {classes?.map((classItem, classIndex) => (
                    <div
                      key={classIndex}
                      className={`rounded-lg border-2 p-2 mb-1 last:mb-0 cursor-pointer hover:shadow-elevation-1 transition-all ${getStatusColor(classItem?.status)}`}
                      onClick={() => onDateClick(date)}
                    >
                      <div className="text-xs font-medium truncate">
                        {classItem?.subject}
                      </div>
                      <div className="text-xs opacity-80 truncate">
                        {classItem?.room}
                      </div>
                      {classItem?.status === 'risky' && (
                        <div className="flex items-center mt-1">
                          <Icon name="AlertTriangle" size={10} className="mr-1" />
                          <span className="text-xs">Risk</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekView;