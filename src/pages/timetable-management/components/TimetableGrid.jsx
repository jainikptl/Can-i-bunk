import React, { useState, useRef, useCallback } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimetableGrid = ({ 
  classes = [], 
  onClassMove, 
  onClassEdit, 
  onClassDelete,
  selectedClasses = [],
  onClassSelect,
  bulkEditMode = false,
  viewMode = 'week'
}) => {
  const [draggedClass, setDraggedClass] = useState(null);

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const weekDays = [
    { short: 'Mon', full: 'Monday' },
    { short: 'Tue', full: 'Tuesday' },
    { short: 'Wed', full: 'Wednesday' },
    { short: 'Thu', full: 'Thursday' },
    { short: 'Fri', full: 'Friday' },
    { short: 'Sat', full: 'Saturday' }
  ];

  const getClassesForSlot = (day, time) => {
    return classes?.filter(cls => cls?.day === day && cls?.startTime === time);
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'bg-success/20 border-success/40 text-success';
    if (percentage >= 75) return 'bg-warning/20 border-warning/40 text-warning';
    return 'bg-error/20 border-error/40 text-error';
  };

  if (viewMode === 'list') {
    return <TimetableList classes={classes} onClassEdit={onClassEdit} onClassDelete={onClassDelete} />;
  }

  return (
    <div className="bg-surface rounded-xl border border-border overflow-hidden">
      {/* Desktop View */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-7 border-b border-border">
          <div className="p-4 bg-muted/30 border-r border-border">
            <span className="text-sm font-medium text-muted-foreground">Time</span>
          </div>
          {weekDays?.map((day) => (
            <div key={day?.short} className="p-4 bg-muted/30 border-r border-border last:border-r-0">
              <div className="text-center">
                <div className="text-sm font-semibold text-foreground">{day?.short}</div>
                <div className="text-xs text-muted-foreground mt-1">{day?.full}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-h-[600px] overflow-y-auto">
          {timeSlots?.map((time, timeIndex) => (
            <div key={time} className="grid grid-cols-7 border-b border-border last:border-b-0">
              <div className="p-4 bg-muted/10 border-r border-border flex items-center">
                <span className="text-sm font-medium text-foreground">{time}</span>
              </div>
              {weekDays?.map((day) => (
                <TimeSlotCell
                  key={`${day?.short}-${time}`}
                  day={day?.short}
                  time={time}
                  classes={getClassesForSlot(day?.short, time)}
                  onClassMove={onClassMove}
                  onClassEdit={onClassEdit}
                  onClassDelete={onClassDelete}
                  onClassSelect={onClassSelect}
                  selectedClasses={selectedClasses}
                  bulkEditMode={bulkEditMode}
                  draggedClass={draggedClass}
                  setDraggedClass={setDraggedClass}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* Mobile View */}
      <div className="lg:hidden">
        <div className="flex overflow-x-auto scrollbar-hide">
          <div className="flex-shrink-0 w-16 bg-muted/30 border-r border-border">
            <div className="h-12 flex items-center justify-center border-b border-border">
              <span className="text-xs font-medium text-muted-foreground">Time</span>
            </div>
            {timeSlots?.map((time) => (
              <div key={time} className="h-20 flex items-center justify-center border-b border-border">
                <span className="text-xs font-medium text-foreground transform -rotate-90 whitespace-nowrap">
                  {time}
                </span>
              </div>
            ))}
          </div>
          
          {weekDays?.map((day) => (
            <div key={day?.short} className="flex-shrink-0 w-32 border-r border-border last:border-r-0">
              <div className="h-12 flex items-center justify-center bg-muted/30 border-b border-border">
                <div className="text-center">
                  <div className="text-xs font-semibold text-foreground">{day?.short}</div>
                </div>
              </div>
              {timeSlots?.map((time) => (
                <TimeSlotCell
                  key={`${day?.short}-${time}`}
                  day={day?.short}
                  time={time}
                  classes={getClassesForSlot(day?.short, time)}
                  onClassMove={onClassMove}
                  onClassEdit={onClassEdit}
                  onClassDelete={onClassDelete}
                  onClassSelect={onClassSelect}
                  selectedClasses={selectedClasses}
                  bulkEditMode={bulkEditMode}
                  draggedClass={draggedClass}
                  setDraggedClass={setDraggedClass}
                  isMobile={true}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TimeSlotCell = ({ 
  day, 
  time, 
  classes, 
  onClassMove, 
  onClassEdit, 
  onClassDelete,
  onClassSelect,
  selectedClasses,
  bulkEditMode,
  draggedClass,
  setDraggedClass,
  isMobile = false
}) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'class',
    drop: (item) => {
      if (item?.day !== day || item?.startTime !== time) {
        onClassMove(item?.id, day, time);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  });

  return (
    <div
      ref={drop}
      className={`
        ${isMobile ? 'h-20' : 'h-24'} p-2 border-r border-border last:border-r-0 relative
        ${isOver ? 'bg-primary/10 border-primary/30' : 'hover:bg-muted/20'}
        transition-colors duration-200
      `}
    >
      {classes?.map((classItem) => (
        <ClassBlock
          key={classItem?.id}
          classItem={classItem}
          onEdit={onClassEdit}
          onDelete={onClassDelete}
          onSelect={onClassSelect}
          isSelected={selectedClasses?.includes(classItem?.id)}
          bulkEditMode={bulkEditMode}
          setDraggedClass={setDraggedClass}
          isMobile={isMobile}
        />
      ))}
      {classes?.length === 0 && isOver && (
        <div className="absolute inset-2 border-2 border-dashed border-primary/50 rounded-lg flex items-center justify-center">
          <Icon name="Plus" size={16} className="text-primary/50" />
        </div>
      )}
    </div>
  );
};

const ClassBlock = ({ 
  classItem, 
  onEdit, 
  onDelete, 
  onSelect,
  isSelected,
  bulkEditMode,
  setDraggedClass,
  isMobile
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'class',
    item: { 
      id: classItem?.id, 
      day: classItem?.day, 
      startTime: classItem?.startTime 
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    }),
    begin: () => setDraggedClass(classItem),
    end: () => setDraggedClass(null)
  });

  const attendanceColor = classItem?.attendancePercentage >= 85 ? 'bg-success/20 border-success/40' :
                         classItem?.attendancePercentage >= 75 ? 'bg-warning/20 border-warning/40': 'bg-error/20 border-error/40';

  return (
    <div
      ref={drag}
      className={`
        w-full h-full rounded-lg border-2 p-2 cursor-move
        ${attendanceColor}
        ${isDragging ? 'opacity-50 scale-95' : 'opacity-100'}
        ${isSelected ? 'ring-2 ring-primary ring-offset-1' : ''}
        transition-all duration-200 hover:shadow-elevation-2
        ${isMobile ? 'min-h-[60px]' : 'min-h-[80px]'}
      `}
      onClick={(e) => {
        e?.stopPropagation();
        if (bulkEditMode) {
          onSelect(classItem?.id);
        }
      }}
    >
      <div className="flex items-start justify-between h-full">
        <div className="flex-1 min-w-0">
          <h4 className={`font-semibold text-foreground ${isMobile ? 'text-xs' : 'text-sm'} truncate`}>
            {classItem?.courseName}
          </h4>
          <p className={`text-muted-foreground ${isMobile ? 'text-xs' : 'text-xs'} truncate mt-1`}>
            {classItem?.location}
          </p>
          {!isMobile && (
            <p className="text-xs text-muted-foreground truncate">
              {classItem?.professor}
            </p>
          )}
          <div className="flex items-center mt-1">
            <div className={`w-2 h-2 rounded-full mr-1 ${
              classItem?.attendancePercentage >= 85 ? 'bg-success' :
              classItem?.attendancePercentage >= 75 ? 'bg-warning' : 'bg-error'
            }`} />
            <span className={`${isMobile ? 'text-xs' : 'text-xs'} font-medium`}>
              {classItem?.attendancePercentage}%
            </span>
          </div>
        </div>
        
        {!bulkEditMode && !isMobile && (
          <div className="flex flex-col space-y-1 ml-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                onEdit(classItem);
              }}
              className="h-6 w-6 hover:bg-surface/80"
            >
              <Icon name="Edit2" size={12} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                onDelete(classItem?.id);
              }}
              className="h-6 w-6 hover:bg-destructive/20 text-destructive"
            >
              <Icon name="Trash2" size={12} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

const TimetableList = ({ classes, onClassEdit, onClassDelete }) => {
  const groupedClasses = classes?.reduce((acc, classItem) => {
    if (!acc?.[classItem?.day]) acc[classItem.day] = [];
    acc?.[classItem?.day]?.push(classItem);
    return acc;
  }, {});

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="space-y-6">
      {weekDays?.map((day) => {
        const dayClasses = groupedClasses?.[day?.substring(0, 3)] || [];
        if (dayClasses?.length === 0) return null;

        return (
          <div key={day} className="bg-surface rounded-xl border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">{day}</h3>
            <div className="space-y-3">
              {dayClasses?.sort((a, b) => a?.startTime?.localeCompare(b?.startTime))?.map((classItem) => (
                  <div
                    key={classItem?.id}
                    className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-sm font-medium text-foreground min-w-[60px]">
                        {classItem?.startTime}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{classItem?.courseName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {classItem?.location} • {classItem?.professor}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          classItem?.attendancePercentage >= 85 ? 'bg-success' :
                          classItem?.attendancePercentage >= 75 ? 'bg-warning' : 'bg-error'
                        }`} />
                        <span className="text-sm font-medium">{classItem?.attendancePercentage}%</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onClassEdit(classItem)}
                      >
                        <Icon name="Edit2" size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onClassDelete(classItem?.id)}
                        className="text-destructive hover:bg-destructive/20"
                      >
                        <Icon name="Trash2" size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TimetableGrid;