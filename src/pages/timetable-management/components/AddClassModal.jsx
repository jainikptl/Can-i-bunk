import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AddClassModal = ({ 
  isOpen, 
  onClose, 
  onSave, 
  editingClass = null,
  existingClasses = []
}) => {
  const [formData, setFormData] = useState({
    courseName: '',
    courseCode: '',
    professor: '',
    location: '',
    day: '',
    startTime: '',
    endTime: '',
    duration: 60,
    recurring: true,
    notificationEnabled: true,
    notificationMinutes: 15,
    color: '#6366F1',
    credits: 3,
    attendanceRequired: 75
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editingClass) {
      setFormData({
        ...editingClass,
        notificationMinutes: editingClass?.notificationMinutes || 15,
        color: editingClass?.color || '#6366F1',
        credits: editingClass?.credits || 3,
        attendanceRequired: editingClass?.attendanceRequired || 75
      });
    } else {
      setFormData({
        courseName: '',
        courseCode: '',
        professor: '',
        location: '',
        day: '',
        startTime: '',
        endTime: '',
        duration: 60,
        recurring: true,
        notificationEnabled: true,
        notificationMinutes: 15,
        color: '#6366F1',
        credits: 3,
        attendanceRequired: 75
      });
    }
    setErrors({});
  }, [editingClass, isOpen]);

  const dayOptions = [
    { value: 'Mon', label: 'Monday' },
    { value: 'Tue', label: 'Tuesday' },
    { value: 'Wed', label: 'Wednesday' },
    { value: 'Thu', label: 'Thursday' },
    { value: 'Fri', label: 'Friday' },
    { value: 'Sat', label: 'Saturday' }
  ];

  const timeOptions = [];
  for (let hour = 8; hour <= 18; hour++) {
    const time = `${hour?.toString()?.padStart(2, '0')}:00`;
    timeOptions?.push({ value: time, label: time });
  }

  const notificationOptions = [
    { value: 5, label: '5 minutes before' },
    { value: 10, label: '10 minutes before' },
    { value: 15, label: '15 minutes before' },
    { value: 30, label: '30 minutes before' },
    { value: 60, label: '1 hour before' }
  ];

  const colorOptions = [
    { value: '#6366F1', label: 'Indigo' },
    { value: '#8B5CF6', label: 'Purple' },
    { value: '#06FFA5', label: 'Neon Green' },
    { value: '#10B981', label: 'Emerald' },
    { value: '#F59E0B', label: 'Amber' },
    { value: '#EF4444', label: 'Red' },
    { value: '#3B82F6', label: 'Blue' },
    { value: '#EC4899', label: 'Pink' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.courseName?.trim()) {
      newErrors.courseName = 'Course name is required';
    }

    if (!formData?.courseCode?.trim()) {
      newErrors.courseCode = 'Course code is required';
    }

    if (!formData?.professor?.trim()) {
      newErrors.professor = 'Professor name is required';
    }

    if (!formData?.location?.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData?.day) {
      newErrors.day = 'Day is required';
    }

    if (!formData?.startTime) {
      newErrors.startTime = 'Start time is required';
    }

    if (!formData?.endTime) {
      newErrors.endTime = 'End time is required';
    }

    if (formData?.startTime && formData?.endTime && formData?.startTime >= formData?.endTime) {
      newErrors.endTime = 'End time must be after start time';
    }

    // Check for scheduling conflicts
    const hasConflict = existingClasses?.some(cls => {
      if (editingClass && cls?.id === editingClass?.id) return false;
      return cls?.day === formData?.day && 
             cls?.startTime === formData?.startTime;
    });

    if (hasConflict) {
      newErrors.startTime = 'Time slot conflicts with existing class';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Calculate end time if not provided
      if (!formData?.endTime && formData?.startTime && formData?.duration) {
        const [hours, minutes] = formData?.startTime?.split(':')?.map(Number);
        const endMinutes = minutes + formData?.duration;
        const endHours = hours + Math.floor(endMinutes / 60);
        const finalMinutes = endMinutes % 60;
        formData.endTime = `${endHours?.toString()?.padStart(2, '0')}:${finalMinutes?.toString()?.padStart(2, '0')}`;
      }

      await onSave({
        ...formData,
        id: editingClass?.id || Date.now()?.toString(),
        attendancePercentage: editingClass?.attendancePercentage || 100,
        totalClasses: editingClass?.totalClasses || 0,
        attendedClasses: editingClass?.attendedClasses || 0
      });
      
      onClose();
    } catch (error) {
      console.error('Error saving class:', error);
      setErrors({ submit: 'Failed to save class. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl border border-border shadow-elevation-3 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {editingClass ? 'Edit Class' : 'Add New Class'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-muted"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Course Name"
                type="text"
                placeholder="e.g., Data Structures"
                value={formData?.courseName}
                onChange={(e) => handleInputChange('courseName', e?.target?.value)}
                error={errors?.courseName}
                required
              />
              
              <Input
                label="Course Code"
                type="text"
                placeholder="e.g., CS201"
                value={formData?.courseCode}
                onChange={(e) => handleInputChange('courseCode', e?.target?.value)}
                error={errors?.courseCode}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Professor"
                type="text"
                placeholder="e.g., Dr. Smith"
                value={formData?.professor}
                onChange={(e) => handleInputChange('professor', e?.target?.value)}
                error={errors?.professor}
                required
              />
              
              <Input
                label="Location"
                type="text"
                placeholder="e.g., Room 204, CS Building"
                value={formData?.location}
                onChange={(e) => handleInputChange('location', e?.target?.value)}
                error={errors?.location}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Credits"
                type="number"
                min="1"
                max="6"
                value={formData?.credits}
                onChange={(e) => handleInputChange('credits', parseInt(e?.target?.value))}
              />
              
              <Input
                label="Required Attendance %"
                type="number"
                min="0"
                max="100"
                value={formData?.attendanceRequired}
                onChange={(e) => handleInputChange('attendanceRequired', parseInt(e?.target?.value))}
              />
            </div>
          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Schedule</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="Day"
                options={dayOptions}
                value={formData?.day}
                onChange={(value) => handleInputChange('day', value)}
                error={errors?.day}
                required
              />
              
              <Select
                label="Start Time"
                options={timeOptions}
                value={formData?.startTime}
                onChange={(value) => handleInputChange('startTime', value)}
                error={errors?.startTime}
                required
              />
              
              <Select
                label="End Time"
                options={timeOptions}
                value={formData?.endTime}
                onChange={(value) => handleInputChange('endTime', value)}
                error={errors?.endTime}
                required
              />
            </div>

            <Checkbox
              label="Recurring weekly class"
              description="This class repeats every week"
              checked={formData?.recurring}
              onChange={(e) => handleInputChange('recurring', e?.target?.checked)}
            />
          </div>

          {/* Notifications & Appearance */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Notifications & Appearance</h3>
            
            <Checkbox
              label="Enable notifications"
              description="Get notified before class starts"
              checked={formData?.notificationEnabled}
              onChange={(e) => handleInputChange('notificationEnabled', e?.target?.checked)}
            />

            {formData?.notificationEnabled && (
              <Select
                label="Notification Time"
                options={notificationOptions}
                value={formData?.notificationMinutes}
                onChange={(value) => handleInputChange('notificationMinutes', value)}
              />
            )}

            <Select
              label="Color Theme"
              options={colorOptions}
              value={formData?.color}
              onChange={(value) => handleInputChange('color', value)}
            />
          </div>

          {/* Error Message */}
          {errors?.submit && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
              <p className="text-sm text-error">{errors?.submit}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isLoading}
              iconName="Save"
              iconPosition="left"
            >
              {editingClass ? 'Update Class' : 'Add Class'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddClassModal;