import React, { useState } from 'react';

const MessageActions = React.memo(({ message, onCopy, onRegenerate, onDelete, isUser }) => {
  const [showActions, setShowActions] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {showActions && (
        <div style={{
          position: 'absolute',
          top: '-35px',
          right: isUser ? '0' : 'auto',
          left: isUser ? 'auto' : '0',
          display: 'flex',
          gap: '4px',
          background: 'rgba(15, 23, 42, 0.95)',
          padding: '4px',
          borderRadius: '8px',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          zIndex: 10,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
        }}>
          <button
            onClick={handleCopy}
            title="Copy message"
            style={{
              background: copied ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
              border: 'none',
              color: copied ? '#10b981' : '#94a3b8',
              cursor: 'pointer',
              padding: '6px 10px',
              borderRadius: '6px',
              fontSize: '0.75rem',
              transition: 'all 0.2s',
              fontWeight: '600'
            }}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
          
          {!isUser && onRegenerate && (
            <button
              onClick={onRegenerate}
              title="Regenerate response"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                transition: 'all 0.2s',
                fontWeight: '600'
              }}
            >
              Retry
            </button>
          )}
          
          {onDelete && (
            <button
              onClick={onDelete}
              title="Delete message"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                transition: 'all 0.2s',
                fontWeight: '600'
              }}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
});

export default MessageActions;
