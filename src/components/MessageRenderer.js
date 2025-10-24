import React from 'react';
import ReactMarkdown from 'react-markdown';

const MessageRenderer = ({ content }) => {
  return (
    <div style={{ 
      whiteSpace: 'pre-wrap', 
      lineHeight: '1.7', 
      color: '#e2e8f0',
      wordBreak: 'break-word'
    }}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
};

export default MessageRenderer;
