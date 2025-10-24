import React from 'react';

const ExportModal = ({ messages, currentChatTitle, onClose }) => {
  const exportAsText = () => {
    const text = messages.map(msg => {
      const role = msg.role === 'user' ? 'You' : 'OriGlena';
      return role + ': ' + msg.content;
    }).join('');
    
    downloadFile(text, (currentChatTitle || 'chat') + '.txt', 'text/plain');
  };

  const exportAsJSON = () => {
    const data = {
      title: currentChatTitle || 'Untitled Chat',
      exportDate: new Date().toISOString(),
      messages: messages
    };
    
    downloadFile(JSON.stringify(data, null, 2), (currentChatTitle || 'chat') + '.json', 'application/json');
  };

  const exportAsMarkdown = () => {
    const markdown = '# ' + (currentChatTitle || 'Chat Export') + '' +
      messages.map(msg => {
        const role = msg.role === 'user' ? '**You**' : '**OriGlena**';
        return role + ':' + msg.content + '---';
      }).join('');
    
    downloadFile(markdown, (currentChatTitle || 'chat') + '.md', 'text/markdown');
  };

  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(onClose, 500);
  };

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', zIndex: 1000 }} />
      
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: '#0f172a', borderRadius: '16px', padding: '24px', width: '90%', maxWidth: '400px', zIndex: 1001, border: '1px solid rgba(59, 130, 246, 0.2)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>Export Chat</h2>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>Choose a format to export your conversation</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          <button onClick={exportAsText} style={{ padding: '14px 20px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '10px', color: 'white', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontWeight: '500' }}>
            <div>
              <div style={{ fontSize: '0.95rem', marginBottom: '4px', fontWeight: '600' }}>Plain Text</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Export as .txt file</div>
            </div>
          </button>

          <button onClick={exportAsJSON} style={{ padding: '14px 20px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '10px', color: 'white', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontWeight: '500' }}>
            <div>
              <div style={{ fontSize: '0.95rem', marginBottom: '4px', fontWeight: '600' }}>JSON Data</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Export as .json file</div>
            </div>
          </button>

          <button onClick={exportAsMarkdown} style={{ padding: '14px 20px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '10px', color: 'white', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontWeight: '500' }}>
            <div>
              <div style={{ fontSize: '0.95rem', marginBottom: '4px', fontWeight: '600' }}>Markdown</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Export as .md file</div>
            </div>
          </button>
        </div>

        <button onClick={onClose} style={{ width: '100%', padding: '12px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '10px', color: '#3b82f6', cursor: 'pointer', fontWeight: '600' }}>Cancel</button>
      </div>
    </>
  );
};

export default ExportModal;
