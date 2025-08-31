import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationManager');
  }
  return context;
};

const NotificationManager = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Dismiss toast - moved before showToast to avoid circular dependency
  const dismissToast = useCallback((toastId) => {
    setToasts(prev => prev?.filter(toast => toast?.id !== toastId));
  }, []);

  // Show toast notification
  const showToast = useCallback((notification) => {
    const toast = {
      id: notification?.id || Date.now() + Math.random(),
      ...notification,
      timestamp: new Date()
    };

    setToasts(prev => [...prev, toast]);

    // Auto-dismiss toast after duration
    const duration = notification?.duration || 5000;
    setTimeout(() => {
      dismissToast(toast?.id);
    }, duration);
  }, [dismissToast]);

  // Add notification to the system
  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      read: false,
      ...notification
    };

    setNotifications(prev => [newNotification, ...prev]);
    
    // Also show as toast if specified
    if (notification?.showToast !== false) {
      showToast(newNotification);
    }

    return newNotification?.id;
  }, [showToast]);

  // Mark notification as read
  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  }, []);

  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, read: true }))
    );
  }, []);

  // Remove notification
  const removeNotification = useCallback((notificationId) => {
    setNotifications(prev =>
      prev?.filter(notification => notification?.id !== notificationId)
    );
  }, []);

  // Clear all notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Get unread count
  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  // Simulate receiving notifications (for demo purposes)
  useEffect(() => {
    const mockNotifications = [
      {
        type: 'warning',
        title: 'Attendance Alert',
        message: "You're at 73% attendance for Data Structures. Consider attending the next class.",
        category: 'attendance',
        priority: 'high'
      },
      {
        type: 'success',
        title: 'Achievement Unlocked',
        message: 'Perfect Week Streak - 7 days of perfect attendance!',
        category: 'achievement',
        priority: 'medium'
      },
      {
        type: 'info',
        title: 'Class Reminder',
        message: 'Machine Learning lecture starts in 30 minutes in Room 204.',
        category: 'reminder',
        priority: 'medium'
      }
    ];

    // Add initial notifications after a delay
    const timer = setTimeout(() => {
      mockNotifications?.forEach((notification, index) => {
        setTimeout(() => {
          addNotification(notification);
        }, index * 2000);
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [addNotification]);

  const contextValue = {
    notifications,
    toasts,
    unreadCount,
    addNotification,
    showToast,
    dismissToast,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </NotificationContext.Provider>
  );
};

// Toast Container Component
const ToastContainer = ({ toasts, onDismiss }) => {
  if (toasts?.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[400] space-y-2 max-w-sm">
      {toasts?.map((toast) => (
        <Toast key={toast?.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

// Individual Toast Component
const Toast = ({ toast, onDismiss }) => {
  const getToastStyles = (type) => {
    switch (type) {
      case 'success':
        return 'border-success/20 bg-success/10 text-success-foreground';
      case 'warning':
        return 'border-warning/20 bg-warning/10 text-warning-foreground';
      case 'error':
        return 'border-error/20 bg-error/10 text-error-foreground';
      case 'info':
      default:
        return 'border-primary/20 bg-primary/10 text-primary-foreground';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      case 'info':
      default:
        return 'Info';
    }
  };

  return (
    <div className={`
      glass-card border-2 ${getToastStyles(toast?.type)}
      animate-slide-up shadow-elevation-3 max-w-sm
    `}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          <Icon 
            name={getIcon(toast?.type)} 
            size={20} 
            className={toast?.type === 'success' ? 'text-success' : 
                      toast?.type === 'warning' ? 'text-warning' :
                      toast?.type === 'error' ? 'text-error' : 'text-primary'}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground">
            {toast?.title}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {toast?.message}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDismiss(toast?.id)}
          className="flex-shrink-0 h-6 w-6 hover:bg-muted/50"
        >
          <Icon name="X" size={14} />
        </Button>
      </div>
    </div>
  );
};

export default NotificationManager;