import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ onFilterChange, isSticky = false }) => {
  const [filters, setFilters] = useState({
    dateRange: '30days',
    course: 'all',
    status: 'all'
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: '7days', label: 'Last 7 days' },
    { value: '30days', label: 'Last 30 days' },
    { value: 'semester', label: 'Current Semester' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const courseOptions = [
    { value: 'all', label: 'All Courses' },
    { value: 'cs101', label: 'Data Structures' },
    { value: 'cs102', label: 'Algorithms' },
    { value: 'cs103', label: 'Database Systems' },
    { value: 'cs104', label: 'Machine Learning' },
    { value: 'cs105', label: 'Web Development' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'present', label: 'Present Only' },
    { value: 'absent', label: 'Absent Only' },
    { value: 'late', label: 'Late Only' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: '30days',
      course: 'all',
      status: 'all'
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters = filters?.course !== 'all' || filters?.status !== 'all' || filters?.dateRange !== '30days';

  return (
    <div className={`bg-surface/90 backdrop-blur-md border-b border-border transition-all duration-300 ${
      isSticky ? 'sticky top-16 z-30' : ''
    }`}>
      <div className="px-4 py-3">
        {/* Mobile Toggle */}
        <div className="flex items-center justify-between lg:hidden mb-3">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} className="text-muted-foreground" />
            <span className="font-medium text-foreground">Filters</span>
            {hasActiveFilters && (
              <div className="w-2 h-2 bg-accent rounded-full" />
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>

        {/* Filter Controls */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
          isExpanded || window.innerWidth >= 1024 ? 'opacity-100 max-h-none' : 'lg:opacity-100 lg:max-h-none opacity-0 max-h-0 overflow-hidden'
        }`}>
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            className="w-full"
          />

          <Select
            label="Course"
            options={courseOptions}
            value={filters?.course}
            onChange={(value) => handleFilterChange('course', value)}
            className="w-full"
          />

          <Select
            label="Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => handleFilterChange('status', value)}
            className="w-full"
          />

          <div className="flex items-end space-x-2">
            <Button
              variant="outline"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className="flex-1"
            >
              <Icon name="RotateCcw" size={16} className="mr-2" />
              Reset
            </Button>
            <Button
              variant="default"
              onClick={() => onFilterChange(filters)}
              className="flex-1"
            >
              <Icon name="Search" size={16} className="mr-2" />
              Apply
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-border">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {filters?.course !== 'all' && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
                <span>{courseOptions?.find(opt => opt?.value === filters?.course)?.label}</span>
                <button onClick={() => handleFilterChange('course', 'all')}>
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.status !== 'all' && (
              <div className="flex items-center space-x-1 bg-secondary/10 text-secondary px-2 py-1 rounded-md text-sm">
                <span>{statusOptions?.find(opt => opt?.value === filters?.status)?.label}</span>
                <button onClick={() => handleFilterChange('status', 'all')}>
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.dateRange !== '30days' && (
              <div className="flex items-center space-x-1 bg-accent/10 text-accent-foreground px-2 py-1 rounded-md text-sm">
                <span>{dateRangeOptions?.find(opt => opt?.value === filters?.dateRange)?.label}</span>
                <button onClick={() => handleFilterChange('dateRange', '30days')}>
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;