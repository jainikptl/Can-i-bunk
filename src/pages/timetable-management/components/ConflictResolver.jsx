import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConflictResolver = ({ 
  conflicts = [], 
  onResolveConflict, 
  onClose,
  isOpen 
}) => {
  const [selectedResolutions, setSelectedResolutions] = useState({});

  const handleResolutionSelect = (conflictId, resolution) => {
    setSelectedResolutions(prev => ({
      ...prev,
      [conflictId]: resolution
    }));
  };

  const handleResolveAll = () => {
    Object.entries(selectedResolutions)?.forEach(([conflictId, resolution]) => {
      const conflict = conflicts?.find(c => c?.id === conflictId);
      if (conflict) {
        onResolveConflict(conflict, resolution);
      }
    });
    onClose();
  };

  const getConflictIcon = (type) => {
    switch (type) {
      case 'time_overlap': return 'Clock';
      case 'location_conflict': return 'MapPin';
      case 'professor_conflict': return 'User';
      default: return 'AlertTriangle';
    }
  };

  const getConflictColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  if (!isOpen || conflicts?.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl border border-border shadow-elevation-3 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
              <Icon name="AlertTriangle" size={20} className="text-warning" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Scheduling Conflicts Detected
              </h2>
              <p className="text-sm text-muted-foreground">
                {conflicts?.length} conflict{conflicts?.length > 1 ? 's' : ''} need{conflicts?.length === 1 ? 's' : ''} resolution
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-muted"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Conflicts List */}
        <div className="p-6 space-y-6">
          {conflicts?.map((conflict) => (
            <ConflictCard
              key={conflict?.id}
              conflict={conflict}
              selectedResolution={selectedResolutions?.[conflict?.id]}
              onResolutionSelect={(resolution) => handleResolutionSelect(conflict?.id, resolution)}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Select resolutions for all conflicts to proceed
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel Import
            </Button>
            <Button
              onClick={handleResolveAll}
              disabled={Object.keys(selectedResolutions)?.length !== conflicts?.length}
              iconName="CheckCircle"
              iconPosition="left"
            >
              Resolve All Conflicts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConflictCard = ({ conflict, selectedResolution, onResolutionSelect }) => {
  const getConflictDescription = () => {
    switch (conflict?.type) {
      case 'time_overlap':
        return `Time slot ${conflict?.timeSlot} on ${conflict?.day} is already occupied by "${conflict?.existingClass?.courseName}"`;
      case 'location_conflict':
        return `Location "${conflict?.location}" is already booked at ${conflict?.timeSlot} on ${conflict?.day}`;
      case 'professor_conflict':
        return `Professor "${conflict?.professor}" has another class at ${conflict?.timeSlot} on ${conflict?.day}`;
      default:
        return conflict?.description;
    }
  };

  const getResolutionOptions = () => {
    const baseOptions = [
      {
        id: 'skip',
        label: 'Skip this class',
        description: 'Do not import this class',
        icon: 'X'
      },
      {
        id: 'replace',
        label: 'Replace existing',
        description: 'Replace the existing class with this one',
        icon: 'RefreshCw'
      }
    ];

    if (conflict?.type === 'time_overlap') {
      baseOptions?.push({
        id: 'reschedule',
        label: 'Suggest new time',
        description: 'Find an alternative time slot',
        icon: 'Clock'
      });
    }

    return baseOptions;
  };

  return (
    <div className="bg-muted/30 rounded-lg border border-border p-6">
      {/* Conflict Header */}
      <div className="flex items-start space-x-4 mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          conflict?.severity === 'high' ? 'bg-error/20' :
          conflict?.severity === 'medium' ? 'bg-warning/20' : 'bg-primary/20'
        }`}>
          <Icon 
            name={conflict?.type === 'time_overlap' ? 'Clock' : 
                  conflict?.type === 'location_conflict' ? 'MapPin' : 'User'} 
            size={20} 
            className={
              conflict?.severity === 'high' ? 'text-error' :
              conflict?.severity === 'medium' ? 'text-warning' : 'text-primary'
            }
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">
            {conflict?.newClass?.courseName} ({conflict?.newClass?.courseCode})
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {getConflictDescription()}
          </p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>Day: {conflict?.day}</span>
            <span>Time: {conflict?.timeSlot}</span>
            <span>Location: {conflict?.location}</span>
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${
          conflict?.severity === 'high' ? 'bg-error/20 text-error' :
          conflict?.severity === 'medium' ? 'bg-warning/20 text-warning' : 'bg-primary/20 text-primary'
        }`}>
          {conflict?.severity} priority
        </div>
      </div>
      {/* Resolution Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Choose resolution:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {getResolutionOptions()?.map((option) => (
            <button
              key={option?.id}
              onClick={() => onResolutionSelect(option)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedResolution?.id === option?.id
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <Icon 
                  name={option?.icon} 
                  size={16} 
                  className={selectedResolution?.id === option?.id ? 'text-primary' : 'text-muted-foreground'}
                />
                <span className="font-medium text-sm text-foreground">
                  {option?.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {option?.description}
              </p>
            </button>
          ))}
        </div>
      </div>
      {/* Additional Info for Reschedule Option */}
      {selectedResolution?.id === 'reschedule' && (
        <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Info" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Suggested Alternative Times</span>
          </div>
          <div className="space-y-1 text-sm text-muted-foreground">
            <div>• {conflict?.day} at 14:00 - 15:00 (Available)</div>
            <div>• {conflict?.day} at 16:00 - 17:00 (Available)</div>
            <div>• Next available: Tuesday at {conflict?.timeSlot}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConflictResolver;