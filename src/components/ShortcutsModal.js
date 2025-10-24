import React from 'react';

const ShortcutsModal = ({ onClose }) => {
  const shortcuts = [
    { keys: 'Ctrl + N', description: 'New chat' },
    { keys: 'Ctrl + K', description: 'Open sidebar' },
    { keys: 'Enter', description: 'Send message' },
    { keys: 'Esc', description: 'Close modals' }
  ];

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', zIndex: 1000 }} />
      
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: '#0f172a', borderRadius: '16px', padding: '24px', width: '90%', maxWidth: '450px', zIndex: 1001, border: '1px solid rgba(59, 130, 246, 0.2)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>Keyboard Shortcuts</h2>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>Boost your productivity with these shortcuts</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {shortcuts.map((shortcut, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(30, 41, 59, 0.6)', borderRadius: '8px' }}>
              <span style={{ color: '#e2e8f0', fontSize: '0.95rem' }}>{shortcut.description}</span>
              <kbd style={{ padding: '4px 12px', background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '6px', color: '#60a5fa', fontSize: '0.85rem', fontWeight: '600', fontFamily: 'monospace' }}>
                {shortcut.keys}
              </kbd>
            </div>
          ))}
        </div>

        <button onClick={onClose} style={{ width: '100%', padding: '12px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '10px', color: '#3b82f6', cursor: 'pointer', fontWeight: '600' }}>
          Close
        </button>
      </div>
    </>
  );
};

export default ShortcutsModal;
