import React from 'react';


const MonthView = ({ currentDate, attendanceData, onDateClick, selectedDate }) => {
  const today = new Date();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const firstDayOfWeek = firstDayOfMonth?.getDay();
  const daysInMonth = lastDayOfMonth?.getDate();

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDayAttendanceStatus = (date) => {
    const dateKey = date?.toISOString()?.split('T')?.[0];
    const dayData = attendanceData?.[dateKey];
    
    if (!dayData || dayData?.classes?.length === 0) return null;
    
    const attended = dayData?.classes?.filter(c => c?.status === 'attended')?.length;
    const missed = dayData?.classes?.filter(c => c?.status === 'missed')?.length;
    const risky = dayData?.classes?.filter(c => c?.status === 'risky')?.length;
    const total = dayData?.classes?.length;
    
    if (missed > 0) return 'missed';
    if (risky > 0) return 'risky';
    if (attended === total) return 'attended';
    return 'upcoming';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'attended': return 'bg-success';
      case 'missed': return 'bg-error';
      case 'risky': return 'bg-warning';
      case 'upcoming': return 'bg-muted-foreground';
      default: return 'bg-transparent';
    }
  };

  const isToday = (date) => {
    return date?.toDateString() === today?.toDateString();
  };

  const isSelected = (date) => {
    return selectedDate && date?.toDateString() === selectedDate?.toDateString();
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days?.push(
        <div key={`empty-${i}`} className="aspect-square p-1">
          <div className="w-full h-full"></div>
        </div>
      );
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const status = getDayAttendanceStatus(date);
      const dateKey = date?.toISOString()?.split('T')?.[0];
      const dayData = attendanceData?.[dateKey];
      
      days?.push(
        <div key={day} className="aspect-square p-1">
          <button
            onClick={() => onDateClick(date)}
            className={`w-full h-full rounded-lg border-2 transition-all duration-200 hover:scale-105 relative ${
              isSelected(date) 
                ? 'border-primary bg-primary/10 shadow-elevation-2' 
                : isToday(date)
                ? 'border-accent bg-accent/10 shadow-elevation-1'
                : 'border-transparent hover:border-muted hover:bg-muted/50'
            }`}
          >
            <div className="flex flex-col items-center justify-center h-full p-1">
              <span className={`text-sm font-medium ${
                isSelected(date) ? 'text-primary' : isToday(date) ?'text-accent-foreground' :
                date < today && date?.toDateString() !== today?.toDateString() ? 'text-muted-foreground': 'text-foreground'
              }`}>
                {day}
              </span>
              
              {/* Class indicators */}
              {dayData && dayData?.classes?.length > 0 && (
                <div className="flex items-center justify-center mt-1 space-x-1">
                  {dayData?.classes?.slice(0, 3)?.map((classItem, index) => (
                    <div
                      key={index}
                      className={`w-1.5 h-1.5 rounded-full ${getStatusColor(classItem?.status)}`}
                    />
                  ))}
                  {dayData?.classes?.length > 3 && (
                    <span className="text-xs text-muted-foreground">+{dayData?.classes?.length - 3}</span>
                  )}
                </div>
              )}
              
              {/* Today indicator */}
              {isToday(date) && (
                <div className="absolute -top-1 -right-1">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          </button>
        </div>
      );
    }
    
    return days;
  };

  return (
    <div className="bg-surface">
      {/* Week day headers */}
      <div className="grid grid-cols-7 border-b border-border">
        {weekDays?.map((day) => (
          <div key={day} className="p-3 text-center">
            <span className="text-sm font-medium text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0">
        {renderCalendarDays()}
      </div>
    </div>
  );
};

export default MonthView;