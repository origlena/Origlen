import React, { useState, useEffect } from 'react';

const SettingsModal = ({ onClose }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [fontSize, setFontSize] = useState(localStorage.getItem('fontSize') || 'medium');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
    document.documentElement.setAttribute('data-font-size', fontSize);
  }, [fontSize]);

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all conversations? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', zIndex: 1000 }} />
      
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: '#0f172a', borderRadius: '16px', padding: '24px', width: '90%', maxWidth: '450px', zIndex: 1001, border: '1px solid rgba(59, 130, 246, 0.2)', maxHeight: '80vh', overflowY: 'auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>Settings</h2>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>Customize your experience</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '12px' }}>Theme</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setTheme('dark')} style={{ flex: 1, padding: '12px', background: theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.6)', border: theme === 'dark' ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem' }}>Dark</button>
              <button onClick={() => setTheme('light')} style={{ flex: 1, padding: '12px', background: theme === 'light' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.6)', border: theme === 'light' ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem' }}>Light</button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '12px' }}>Font Size</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setFontSize('small')} style={{ flex: 1, padding: '12px', background: fontSize === 'small' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.6)', border: fontSize === 'small' ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '0.8rem' }}>Small</button>
              <button onClick={() => setFontSize('medium')} style={{ flex: 1, padding: '12px', background: fontSize === 'medium' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.6)', border: fontSize === 'medium' ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem' }}>Medium</button>
              <button onClick={() => setFontSize('large')} style={{ flex: 1, padding: '12px', background: fontSize === 'large' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.6)', border: fontSize === 'large' ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: '600', fontSize: '1rem' }}>Large</button>
            </div>
          </div>

          <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(59, 130, 246, 0.1)' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#e2e8f0', marginBottom: '8px' }}>Data Management</label>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '12px' }}>Clear all conversations and settings from this device</p>
            <button onClick={handleClearData} style={{ width: '100%', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#ef4444', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem' }}>Clear All Data</button>
          </div>
        </div>

        <button onClick={onClose} style={{ width: '100%', padding: '12px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '10px', color: '#3b82f6', cursor: 'pointer', fontWeight: '600' }}>Close</button>
      </div>
    </>
  );
};

export default SettingsModal;
