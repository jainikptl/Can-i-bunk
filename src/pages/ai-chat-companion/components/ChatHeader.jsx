import React from 'react';
import Icon from '../../../components/AppIcon';


const ChatHeader = ({ companion, isOnline = true, onBackClick }) => {
  return (
    <div className="bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center space-x-3">
      {/* Back Button - Mobile */}
      <button
        onClick={onBackClick}
        className="lg:hidden p-2 hover:bg-muted rounded-full transition-colors"
      >
        <Icon name="ArrowLeft" size={20} />
      </button>
      {/* Companion Avatar */}
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center shadow-elevation-2">
          <Icon name="Bot" size={20} color="var(--color-accent-foreground)" strokeWidth={2.5} />
        </div>
        {/* Online Status */}
        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface ${
          isOnline ? 'bg-success' : 'bg-muted-foreground'
        }`} />
      </div>
      {/* Companion Info */}
      <div className="flex-1 min-w-0">
        <h2 className="font-semibold text-foreground text-lg">{companion?.name}</h2>
        <p className="text-sm text-muted-foreground truncate">
          {isOnline ? companion?.status : 'Offline'}
        </p>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center space-x-1">
        <button className="p-2 hover:bg-muted rounded-full transition-colors">
          <Icon name="Phone" size={18} />
        </button>
        <button className="p-2 hover:bg-muted rounded-full transition-colors">
          <Icon name="Video" size={18} />
        </button>
        <button className="p-2 hover:bg-muted rounded-full transition-colors">
          <Icon name="MoreVertical" size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;