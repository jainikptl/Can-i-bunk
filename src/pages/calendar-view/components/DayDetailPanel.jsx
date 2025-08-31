import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DayDetailPanel = ({ selectedDate, attendanceData, onClose, onAttendanceUpdate }) => {
  const [notes, setNotes] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);

  if (!selectedDate) return null;

  const dateKey = selectedDate?.toISOString()?.split('T')?.[0];
  const dayData = attendanceData?.[dateKey] || { classes: [], notes: '' };
  const today = new Date();
  const isToday = selectedDate?.toDateString() === today?.toDateString();
  const isPast = selectedDate < today && !isToday;
  const isFuture = selectedDate > today;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'attended': return 'CheckCircle';
      case 'missed': return 'XCircle';
      case 'risky': return 'AlertTriangle';
      case 'upcoming': return 'Clock';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'attended': return 'text-success';
      case 'missed': return 'text-error';
      case 'risky': return 'text-warning';
      case 'upcoming': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const handleAttendanceToggle = (classId, newStatus) => {
    onAttendanceUpdate(dateKey, classId, newStatus);
  };

  const handleNoteSave = () => {
    // Save note logic here
    setShowNoteInput(false);
  };

  const getAttendanceStats = () => {
    const total = dayData?.classes?.length;
    const attended = dayData?.classes?.filter(c => c?.status === 'attended')?.length;
    const missed = dayData?.classes?.filter(c => c?.status === 'missed')?.length;
    const risky = dayData?.classes?.filter(c => c?.status === 'risky')?.length;
    
    return { total, attended, missed, risky };
  };

  const stats = getAttendanceStats();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:relative lg:bg-transparent lg:backdrop-blur-none">
      <div className="absolute bottom-0 left-0 right-0 bg-surface rounded-t-2xl max-h-[80vh] overflow-hidden lg:relative lg:rounded-xl lg:max-h-none lg:h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {selectedDate?.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <p className="text-sm text-muted-foreground">
              {stats?.total} classes • {stats?.attended} attended • {stats?.missed} missed
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Day Status Summary */}
        {stats?.total > 0 && (
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">Day Summary</span>
              {isToday && (
                <div className="flex items-center space-x-1 text-accent">
                  <Icon name="Zap" size={14} />
                  <span className="text-xs font-medium">Today</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center p-2 rounded-lg bg-muted/50">
                <div className="text-lg font-bold text-foreground">{stats?.total}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-success/10">
                <div className="text-lg font-bold text-success">{stats?.attended}</div>
                <div className="text-xs text-muted-foreground">Attended</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-error/10">
                <div className="text-lg font-bold text-error">{stats?.missed}</div>
                <div className="text-xs text-muted-foreground">Missed</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-warning/10">
                <div className="text-lg font-bold text-warning">{stats?.risky}</div>
                <div className="text-xs text-muted-foreground">Risky</div>
              </div>
            </div>
          </div>
        )}

        {/* Classes List */}
        <div className="flex-1 overflow-y-auto p-4">
          {dayData?.classes?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No classes scheduled for this day</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dayData?.classes?.map((classItem, index) => (
                <div
                  key={index}
                  className="glass-card border-2 border-border hover:border-primary/30 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{classItem?.subject}</h4>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={14} />
                          <span>{classItem?.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MapPin" size={14} />
                          <span>{classItem?.room}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="User" size={14} />
                          <span>{classItem?.professor}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center space-x-1 ${getStatusColor(classItem?.status)}`}>
                      <Icon name={getStatusIcon(classItem?.status)} size={16} />
                      <span className="text-sm font-medium capitalize">{classItem?.status}</span>
                    </div>
                  </div>

                  {/* Attendance Percentage */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Attendance</span>
                      <span className={`font-medium ${
                        classItem?.attendancePercentage >= 75 ? 'text-success' :
                        classItem?.attendancePercentage >= 65 ? 'text-warning' : 'text-error'
                      }`}>
                        {classItem?.attendancePercentage}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          classItem?.attendancePercentage >= 75 ? 'bg-success' :
                          classItem?.attendancePercentage >= 65 ? 'bg-warning' : 'bg-error'
                        }`}
                        style={{ width: `${classItem?.attendancePercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* AI Risk Warning */}
                  {classItem?.status === 'risky' && (
                    <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mb-3">
                      <div className="flex items-start space-x-2">
                        <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-warning">Risk Alert</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Missing this class may affect your attendance percentage. Current: {classItem?.attendancePercentage}%
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {!isFuture && (
                    <div className="flex items-center space-x-2">
                      <Button
                        variant={classItem?.status === 'attended' ? 'success' : 'outline'}
                        size="sm"
                        onClick={() => handleAttendanceToggle(classItem?.id, 'attended')}
                        iconName="CheckCircle"
                        iconPosition="left"
                        className="flex-1"
                      >
                        Attended
                      </Button>
                      <Button
                        variant={classItem?.status === 'missed' ? 'destructive' : 'outline'}
                        size="sm"
                        onClick={() => handleAttendanceToggle(classItem?.id, 'missed')}
                        iconName="XCircle"
                        iconPosition="left"
                        className="flex-1"
                      >
                        Missed
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Notes Section */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground">Notes</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowNoteInput(!showNoteInput)}
                iconName="Plus"
                iconPosition="left"
              >
                Add Note
              </Button>
            </div>

            {showNoteInput && (
              <div className="mb-3">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e?.target?.value)}
                  placeholder="Add a note for this day..."
                  className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={3}
                />
                <div className="flex items-center space-x-2 mt-2">
                  <Button size="sm" onClick={handleNoteSave}>
                    Save Note
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowNoteInput(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {dayData?.notes && (
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-sm text-foreground">{dayData?.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayDetailPanel;