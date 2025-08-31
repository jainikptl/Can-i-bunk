import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportModal = ({ isOpen, onClose, currentDate }) => {
  const [exportType, setExportType] = useState('pdf');
  const [dateRange, setDateRange] = useState('current-month');
  const [includeOptions, setIncludeOptions] = useState({
    attendance: true,
    notes: true,
    statistics: true,
    riskAlerts: true
  });
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const exportOptions = [
    {
      id: 'pdf',
      label: 'PDF Schedule',
      icon: 'FileText',
      description: 'Printable calendar with attendance data'
    },
    {
      id: 'ical',
      label: 'iCal File',
      icon: 'Calendar',
      description: 'Import into calendar apps'
    },
    {
      id: 'csv',
      label: 'CSV Data',
      icon: 'Database',
      description: 'Spreadsheet-compatible format'
    },
    {
      id: 'json',
      label: 'JSON Export',
      icon: 'Code',
      description: 'Raw data for developers'
    }
  ];

  const dateRangeOptions = [
    { id: 'current-month', label: 'Current Month' },
    { id: 'current-semester', label: 'Current Semester' },
    { id: 'last-30-days', label: 'Last 30 Days' },
    { id: 'custom', label: 'Custom Range' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock download logic
    const fileName = `attendance-${exportType}-${Date.now()}`;
    console.log(`Exporting ${exportType} file: ${fileName}`);
    
    setIsExporting(false);
    onClose();
    
    // Show success notification
    // This would typically be handled by a notification system
    alert(`${exportType?.toUpperCase()} export completed successfully!`);
  };

  const handleIncludeOptionToggle = (option) => {
    setIncludeOptions(prev => ({
      ...prev,
      [option]: !prev?.[option]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-2xl shadow-elevation-3 w-full max-w-md animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Export Calendar</h3>
            <p className="text-sm text-muted-foreground">
              Export your attendance data and schedule
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            disabled={isExporting}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Export Type Selection */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Export Format</h4>
            <div className="grid grid-cols-2 gap-2">
              {exportOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => setExportType(option?.id)}
                  disabled={isExporting}
                  className={`p-3 rounded-lg border-2 text-left transition-all hover:scale-105 ${
                    exportType === option?.id
                      ? 'border-primary bg-primary/10' :'border-border hover:border-muted'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon 
                      name={option?.icon} 
                      size={16} 
                      className={exportType === option?.id ? 'text-primary' : 'text-muted-foreground'} 
                    />
                    <span className={`text-sm font-medium ${
                      exportType === option?.id ? 'text-primary' : 'text-foreground'
                    }`}>
                      {option?.label}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{option?.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Date Range Selection */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Date Range</h4>
            <div className="space-y-2">
              {dateRangeOptions?.map((option) => (
                <label
                  key={option?.id}
                  className="flex items-center space-x-3 cursor-pointer hover:bg-muted/50 rounded-lg p-2 transition-colors"
                >
                  <input
                    type="radio"
                    name="dateRange"
                    value={option?.id}
                    checked={dateRange === option?.id}
                    onChange={(e) => setDateRange(e?.target?.value)}
                    disabled={isExporting}
                    className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Include Options */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Include in Export</h4>
            <div className="space-y-2">
              {Object.entries(includeOptions)?.map(([key, value]) => (
                <label
                  key={key}
                  className="flex items-center space-x-3 cursor-pointer hover:bg-muted/50 rounded-lg p-2 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => handleIncludeOptionToggle(key)}
                    disabled={isExporting}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-foreground capitalize">
                    {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Export Preview */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Export Preview</span>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Format: {exportOptions?.find(o => o?.id === exportType)?.label}</p>
              <p>Range: {dateRangeOptions?.find(o => o?.id === dateRange)?.label}</p>
              <p>
                Includes: {Object.entries(includeOptions)?.filter(([_, value]) => value)?.map(([key]) => key)?.join(', ')}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isExporting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            loading={isExporting}
            iconName="Download"
            iconPosition="left"
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;