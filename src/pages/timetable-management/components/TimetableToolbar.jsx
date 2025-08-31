import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimetableToolbar = ({
  viewMode,
  onViewModeChange,
  onAddClass,
  onImportTimetable,
  onExportTimetable,
  bulkEditMode,
  onToggleBulkEdit,
  selectedClasses,
  onBulkDelete,
  onBulkEdit,
  syncStatus = 'disconnected',
  onSync,
  lastSyncTime
}) => {
  const [showImportOptions, setShowImportOptions] = useState(false);

  const getSyncStatusColor = () => {
    switch (syncStatus) {
      case 'connected': return 'text-success';
      case 'syncing': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getSyncIcon = () => {
    switch (syncStatus) {
      case 'connected': return 'CheckCircle';
      case 'syncing': return 'RefreshCw';
      case 'error': return 'AlertCircle';
      default: return 'WifiOff';
    }
  };

  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'Never synced';
    const now = new Date();
    const sync = new Date(timestamp);
    const diffMinutes = Math.floor((now - sync) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return sync?.toLocaleDateString();
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-4 mb-6">
      {/* Top Row - Main Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 mb-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            onClick={onAddClass}
            iconName="Plus"
            iconPosition="left"
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
          >
            Add Class
          </Button>
          
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowImportOptions(!showImportOptions)}
              iconName="Upload"
              iconPosition="left"
            >
              Import
            </Button>
            
            {showImportOptions && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-elevation-3 z-50 animate-fade-in">
                <div className="p-2">
                  <button
                    onClick={() => {
                      onImportTimetable('csv');
                      setShowImportOptions(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-left hover:bg-muted rounded-md transition-colors"
                  >
                    <Icon name="FileText" size={16} />
                    <span className="text-sm">Import CSV</span>
                  </button>
                  <button
                    onClick={() => {
                      onImportTimetable('excel');
                      setShowImportOptions(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-left hover:bg-muted rounded-md transition-colors"
                  >
                    <Icon name="FileSpreadsheet" size={16} />
                    <span className="text-sm">Import Excel</span>
                  </button>
                  <button
                    onClick={() => {
                      onImportTimetable('university');
                      setShowImportOptions(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-left hover:bg-muted rounded-md transition-colors"
                  >
                    <Icon name="School" size={16} />
                    <span className="text-sm">University System</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <Button
            variant="outline"
            onClick={onExportTimetable}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-muted/30 rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('week')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'week' ?'bg-surface text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => onViewModeChange('day')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'day' ?'bg-surface text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Day
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'list' ?'bg-surface text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            List
          </button>
        </div>
      </div>
      {/* Bottom Row - Bulk Actions & Sync Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
        {/* Bulk Edit Controls */}
        <div className="flex items-center space-x-3">
          <Button
            variant={bulkEditMode ? "default" : "outline"}
            onClick={onToggleBulkEdit}
            iconName={bulkEditMode ? "X" : "CheckSquare"}
            iconPosition="left"
            size="sm"
          >
            {bulkEditMode ? 'Cancel' : 'Bulk Edit'}
          </Button>

          {bulkEditMode && selectedClasses?.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {selectedClasses?.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={onBulkEdit}
                iconName="Edit2"
                iconPosition="left"
              >
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={onBulkDelete}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Sync Status */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getSyncIcon()} 
              size={16} 
              className={`${getSyncStatusColor()} ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
            />
            <div className="text-sm">
              <span className={`font-medium ${getSyncStatusColor()}`}>
                {syncStatus === 'connected' ? 'Connected' :
                 syncStatus === 'syncing' ? 'Syncing...' :
                 syncStatus === 'error' ? 'Sync Error' : 'Offline'}
              </span>
              <span className="text-muted-foreground ml-2">
                {formatLastSync(lastSyncTime)}
              </span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onSync}
            disabled={syncStatus === 'syncing'}
            className="hover:bg-muted"
          >
            <Icon 
              name="RefreshCw" 
              size={16} 
              className={syncStatus === 'syncing' ? 'animate-spin' : ''}
            />
          </Button>
        </div>
      </div>
      {/* Bulk Edit Info Banner */}
      {bulkEditMode && (
        <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Info" size={16} className="text-primary" />
            <p className="text-sm text-primary">
              Bulk edit mode is active. Click on classes to select them, then use the bulk actions above.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimetableToolbar;