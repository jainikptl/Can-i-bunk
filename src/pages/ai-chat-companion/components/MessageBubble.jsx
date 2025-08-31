import React from 'react';
import Icon from '../../../components/AppIcon';

const MessageBubble = ({ message, isUser, timestamp, isTyping = false }) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (isTyping) {
    return (
      <div className="flex items-end space-x-2 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <Icon name="Bot" size={16} color="var(--color-accent-foreground)" />
        </div>
        <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3 max-w-xs">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-end space-x-2 mb-4 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar - Only for AI messages */}
      {!isUser && (
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <Icon name="Bot" size={16} color="var(--color-accent-foreground)" />
        </div>
      )}
      {/* Message Content */}
      <div className={`max-w-xs lg:max-w-md ${isUser ? 'ml-auto' : ''}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-primary text-primary-foreground rounded-br-md' 
            : 'bg-muted text-foreground rounded-bl-md'
        }`}>
          {/* Message Text */}
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message?.content}
          </p>

          {/* Attachment/Special Content */}
          {message?.type === 'attendance-card' && (
            <div className="mt-3 p-3 bg-surface/10 rounded-lg border border-border/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium opacity-80">Current Status</span>
                <Icon name="TrendingUp" size={14} className="opacity-60" />
              </div>
              <div className="text-lg font-bold">{message?.attendanceData?.percentage}%</div>
              <div className="text-xs opacity-70">{message?.attendanceData?.status}</div>
            </div>
          )}

          {/* Quick Actions */}
          {message?.quickActions && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message?.quickActions?.map((action, index) => (
                <button
                  key={index}
                  className="px-3 py-1 bg-surface/20 hover:bg-surface/30 rounded-full text-xs transition-colors"
                  onClick={action?.onClick}
                >
                  {action?.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Timestamp */}
        <p className={`text-xs text-muted-foreground mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {formatTime(timestamp)}
          {isUser && message?.read && (
            <Icon name="CheckCheck" size={12} className="inline ml-1 text-primary" />
          )}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;