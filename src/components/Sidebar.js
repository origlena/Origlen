import React, { useState, useMemo } from 'react';

const Sidebar = React.memo(({ conversations, onNewChat, onSelectChat, currentChatId, onLogout, userEmail, isMobileMenuOpen, onCloseMobileMenu, onRenameChat, onDeleteChat }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    
    const query = searchQuery.toLowerCase();
    return conversations.filter(conv => 
      conv.title.toLowerCase().includes(query) ||
      conv.messages.some(msg => msg.content.toLowerCase().includes(query))
    );
  }, [conversations, searchQuery]);

  const handleRename = (chatId, currentTitle) => {
    setEditingChatId(chatId);
    setEditTitle(currentTitle);
  };

  const saveRename = (chatId) => {
    if (editTitle.trim() && onRenameChat) {
      onRenameChat(chatId, editTitle.trim());
    }
    setEditingChatId(null);
    setEditTitle('');
  };

  const handleDelete = (chatId) => {
    if (window.confirm('Delete this conversation?')) {
      if (onDeleteChat) {
        onDeleteChat(chatId);
      }
    }
  };

  return (
    <>
      {isMobileMenuOpen && (
        <div onClick={onCloseMobileMenu} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.7)', zIndex: 998 }} />
      )}

      <div style={{ width: '260px', height: '100vh', position: 'fixed', left: isMobileMenuOpen ? 0 : '-260px', top: 0, background: '#0f172a', borderRight: '1px solid rgba(59, 130, 246, 0.1)', display: 'flex', flexDirection: 'column', padding: '20px 16px', zIndex: 999, transition: 'left 0.3s ease' }} className="sidebar-responsive">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '20px', color: '#3b82f6' }}>OriGlena</h2>
        
        <button onClick={onNewChat} style={{ padding: '12px', background: '#3b82f6', border: 'none', borderRadius: '10px', color: 'white', fontWeight: '600', cursor: 'pointer', marginBottom: '16px', fontSize: '0.9rem' }}>+ New Chat</button>

        <div style={{ marginBottom: '16px' }}>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'rgba(30, 41, 59, 0.6)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '8px',
              color: 'white',
              fontSize: '0.85rem',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '20px' }}>
          <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {searchQuery ? `Found ${filteredConversations.length}` : 'Recent'}
          </p>
          {filteredConversations.length === 0 ? (
            <p style={{ fontSize: '13px', color: '#64748b', textAlign: 'center', marginTop: '20px' }}>
              {searchQuery ? 'No results found' : 'No conversations'}
            </p>
          ) : (
            filteredConversations.map((conv) => (
              <div 
                key={conv.id}
                style={{ 
                  padding: '10px 14px', 
                  marginBottom: '6px', 
                  borderRadius: '8px', 
                  background: currentChatId === conv.id ? 'rgba(59, 130, 246, 0.15)' : 'transparent', 
                  border: currentChatId === conv.id ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent', 
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
              >
                {editingChatId === conv.id ? (
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && saveRename(conv.id)}
                      autoFocus
                      style={{
                        flex: 1,
                        padding: '4px 8px',
                        background: 'rgba(30, 41, 59, 0.8)',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        borderRadius: '4px',
                        color: 'white',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    />
                    <button onClick={() => saveRename(conv.id)} style={{ padding: '4px 8px', background: '#3b82f6', border: 'none', borderRadius: '4px', color: 'white', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>Save</button>
                  </div>
                ) : (
                  <>
                    <div onClick={() => { onSelectChat(conv.id); onCloseMobileMenu(); }} style={{ cursor: 'pointer' }}>
                      <p style={{ fontSize: '14px', color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>
                        {conv.title}
                      </p>
                      {conv.messages.length > 0 && (
                        <p style={{ fontSize: '12px', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: '4px 0 0 0' }}>
                          {conv.messages[conv.messages.length - 1].content.slice(0, 30)}...
                        </p>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                      <button onClick={() => handleRename(conv.id, conv.title)} style={{ flex: 1, padding: '4px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '4px', color: '#3b82f6', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>Rename</button>
                      <button onClick={() => handleDelete(conv.id)} style={{ flex: 1, padding: '4px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '4px', color: '#ef4444', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        <div style={{ padding: '14px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '10px', border: '1px solid rgba(59, 130, 246, 0.1)', marginBottom: '12px' }}>
          <p style={{ fontSize: '13px', color: '#e2e8f0', marginBottom: '0', fontWeight: '500' }}>{userEmail}</p>
        </div>
        <button onClick={onLogout} style={{ padding: '10px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#ef4444', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}>Logout</button>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .sidebar-responsive { left: 0 !important; }
        }
      `}</style>
    </>
  );
});

export default Sidebar;
