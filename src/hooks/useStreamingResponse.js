import { useState } from 'react';

export const useStreamingResponse = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');

  const streamResponse = async (fullText, onComplete) => {
    setIsStreaming(true);
    setStreamingText('');
    
    const words = fullText.split(' ');
    let currentText = '';
    
    for (let i = 0; i < words.length; i++) {
      currentText += (i === 0 ? '' : ' ') + words[i];
      setStreamingText(currentText);
      
      // Random delay between 30-80ms for natural typing
      await new Promise(resolve => setTimeout(resolve, Math.random() * 50 + 30));
    }
    
    setIsStreaming(false);
    setStreamingText('');
    
    if (onComplete) {
      onComplete(fullText);
    }
  };

  const stopStreaming = () => {
    setIsStreaming(false);
    setStreamingText('');
  };

  return {
    isStreaming,
    streamingText,
    streamResponse,
    stopStreaming
  };
};

export default useStreamingResponse;
