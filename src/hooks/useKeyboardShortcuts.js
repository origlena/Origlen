import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyPress = (e) => {
      const key = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;
      
      shortcuts.forEach(shortcut => {
        const ctrlMatch = shortcut.ctrl ? ctrl : !ctrl;
        const shiftMatch = shortcut.shift ? shift : !shift;
        const keyMatch = key === shortcut.key.toLowerCase();
        
        if (ctrlMatch && shiftMatch && keyMatch) {
          e.preventDefault();
          shortcut.action();
        }
      });
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [shortcuts]);
};
