import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterControls = ({ onFilterChange, activeFilters }) => {
  const [showFilters, setShowFilters] = useState(false);

  const filterOptions = [
    {
      id: 'all',
      label: 'All Classes',
      icon: 'Calendar',
      color: 'text-foreground'
    },
    {
      id: 'attended',
      label: 'Attended',
      icon: 'CheckCircle',
      color: 'text-success'
    },
    {
      id: 'missed',
      label: 'Missed',
      icon: 'XCircle',
      color: 'text-error'
    },
    {
      id: 'risky',
      label: 'At Risk',
      icon: 'AlertTriangle',
      color: 'text-warning'
    },
    {
      id: 'upcoming',
      label: 'Upcoming',
      icon: 'Clock',
      color: 'text-muted-foreground'
    }
  ];

  const courseFilters = [
    { id: 'all-courses', label: 'All Courses' },
    { id: 'data-structures', label: 'Data Structures' },
    { id: 'machine-learning', label: 'Machine Learning' },
    { id: 'web-development', label: 'Web Development' },
    { id: 'database-systems', label: 'Database Systems' },
    { id: 'algorithms', label: 'Algorithms' }
  ];

  const handleFilterToggle = (filterId, filterType = 'status') => {
    onFilterChange(filterId, filterType);
  };

  return (
    <div className="relative">
      {/* Filter Toggle Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowFilters(!showFilters)}
        iconName="Filter"
        iconPosition="left"
        className="relative"
      >
        Filters
        {(activeFilters?.status?.length > 1 || activeFilters?.courses?.length > 1) && (
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></div>
        )}
      </Button>
      {/* Filter Dropdown */}
      {showFilters && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-surface border border-border rounded-xl shadow-elevation-3 z-50 animate-fade-in">
          <div className="p-4">
            {/* Status Filters */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-foreground mb-3">Attendance Status</h4>
              <div className="space-y-2">
                {filterOptions?.map((option) => (
                  <label
                    key={option?.id}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-muted/50 rounded-lg p-2 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={activeFilters?.status?.includes(option?.id)}
                      onChange={() => handleFilterToggle(option?.id, 'status')}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                    />
                    <div className="flex items-center space-x-2">
                      <Icon name={option?.icon} size={16} className={option?.color} />
                      <span className="text-sm text-foreground">{option?.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Course Filters */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-foreground mb-3">Courses</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {courseFilters?.map((course) => (
                  <label
                    key={course?.id}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-muted/50 rounded-lg p-2 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={activeFilters?.courses?.includes(course?.id)}
                      onChange={() => handleFilterToggle(course?.id, 'courses')}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-foreground">{course?.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onFilterChange('clear')}
                className="text-muted-foreground"
              >
                Clear All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Active Filter Tags */}
      {(activeFilters?.status?.length > 1 || activeFilters?.courses?.length > 1) && (
        <div className="flex flex-wrap gap-2 mt-2">
          {activeFilters?.status?.filter(f => f !== 'all')?.map((filter) => {
            const option = filterOptions?.find(o => o?.id === filter);
            return (
              <div
                key={filter}
                className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
              >
                <Icon name={option?.icon} size={12} />
                <span>{option?.label}</span>
                <button
                  onClick={() => handleFilterToggle(filter, 'status')}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={10} />
                </button>
              </div>
            );
          })}
          {activeFilters?.courses?.filter(f => f !== 'all-courses')?.map((filter) => {
            const course = courseFilters?.find(c => c?.id === filter);
            return (
              <div
                key={filter}
                className="flex items-center space-x-1 bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs"
              >
                <Icon name="BookOpen" size={12} />
                <span>{course?.label}</span>
                <button
                  onClick={() => handleFilterToggle(filter, 'courses')}
                  className="hover:bg-secondary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={10} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FilterControls;