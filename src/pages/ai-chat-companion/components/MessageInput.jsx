import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const MessageInput = ({ onSendMessage, disabled = false, placeholder = "Type your message..." }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e) => {
    setMessage(e?.target?.value);
    
    // Auto-resize textarea
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef?.current?.scrollHeight, 120) + 'px';
    }
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
  };

  const handleAttachment = () => {
    // File attachment logic would go here
    console.log('Attachment clicked');
  };

  return (
    <div className="border-t border-border bg-surface/95 backdrop-blur-md p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-2">
        {/* Attachment Button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleAttachment}
          disabled={disabled}
          className="flex-shrink-0 mb-1"
        >
          <Icon name="Paperclip" size={20} />
        </Button>

        {/* Message Input */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="w-full resize-none rounded-2xl border border-border bg-muted px-4 py-3 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 max-h-[120px]"
            style={{ minHeight: '44px' }}
          />
          
          {/* Voice Recording Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleVoiceToggle}
            disabled={disabled}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 ${
              isRecording ? 'text-error animate-pulse' : 'text-muted-foreground'
            }`}
          >
            <Icon name={isRecording ? "MicOff" : "Mic"} size={16} />
          </Button>
        </div>

        {/* Send Button */}
        <Button
          type="submit"
          variant={message?.trim() ? "default" : "ghost"}
          size="icon"
          disabled={!message?.trim() || disabled}
          className={`flex-shrink-0 mb-1 transition-all duration-200 ${
            message?.trim() ? 'glow-primary' : ''
          }`}
        >
          <Icon name="Send" size={20} />
        </Button>
      </form>
      {/* Voice Recording Indicator */}
      {isRecording && (
        <div className="flex items-center justify-center mt-2 animate-fade-in">
          <div className="flex items-center space-x-2 px-3 py-1 bg-error/10 border border-error/20 rounded-full">
            <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
            <span className="text-xs text-error font-medium">Recording...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageInput;