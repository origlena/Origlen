import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '../supabaseClient';
import Sidebar from './Sidebar';
import MessageRenderer from './MessageRenderer';
import MessageActions from './MessageActions';
import ExportModal from './ExportModal';
import SettingsModal from './SettingsModal';

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const ChatPage = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('conversations');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentChatId, setCurrentChatId] = useState(() => {
    return localStorage.getItem('currentChatId') || null;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    if (currentChatId) {
      localStorage.setItem('currentChatId', currentChatId);
      const chat = conversations.find(c => c.id === currentChatId);
      if (chat) {
        setMessages(chat.messages);
      }
    }
  }, [currentChatId, conversations]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleNewChat = () => {
    const newChatId = Date.now().toString();
    setConversations(prev => [{ id: newChatId, title: 'New Conversation', messages: [] }, ...prev]);
    setCurrentChatId(newChatId);
    setMessages([]);
    setIsMobileMenuOpen(false);
  };

  const handleSelectChat = (chatId) => {
    const chat = conversations.find(c => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages);
    }
  };

  const handleRenameChat = (chatId, newTitle) => {
    setConversations(prev => prev.map(c => 
      c.id === chatId ? { ...c, title: newTitle } : c
    ));
  };

  const handleDeleteChat = (chatId) => {
    setConversations(prev => prev.filter(c => c.id !== chatId));
    if (currentChatId === chatId) {
      setCurrentChatId(null);
      setMessages([]);
      localStorage.removeItem('currentChatId');
    }
  };

  const generateResponse = async (userInput) => {
    setIsLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      const systemPrompt = "You are OriGlena, an AI assistant developed by JARJISH ALAM. When asked who you are, introduce yourself as OriGlena created by JARJISH ALAM.";
      const result = await model.generateContent(systemPrompt + userInput);
      const response = await result.response;
      const text = response.text();
      setIsLoading(false);
      return text;
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
      return 'Sorry, an error occurred.';
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    let chatId = currentChatId;
    if (!chatId) {
      chatId = Date.now().toString();
      setCurrentChatId(chatId);
      setConversations(prev => [{ id: chatId, title: input.slice(0, 40), messages: [] }, ...prev]);
    }
    
    const userMessage = { role: 'user', content: input, id: Date.now() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    const userInput = input;
    setInput('');
    
    const text = await generateResponse(userInput);
    
    const aiMessage = { role: 'assistant', content: text, id: Date.now() + 1 };
    const updatedMessages = [...newMessages, aiMessage];
    setMessages(updatedMessages);
    
    setConversations(prev => prev.map(c => 
      c.id === chatId 
        ? { ...c, messages: updatedMessages, title: c.title === 'New Conversation' ? userInput.slice(0, 40) : c.title } 
        : c
    ));
  };

  const handleCopyMessage = (content) => {
    navigator.clipboard.writeText(content);
  };

  const handleRegenerateResponse = async (messageIndex) => {
    if (messageIndex <= 0) return;
    
    const userMessage = messages[messageIndex - 1];
    if (!userMessage || userMessage.role !== 'user') return;
    
    const messagesBeforeAI = messages.slice(0, messageIndex);
    setMessages(messagesBeforeAI);
    
    const text = await generateResponse(userMessage.content);
    
    const aiMessage = { role: 'assistant', content: text, id: Date.now() };
    const updatedMessages = [...messagesBeforeAI, aiMessage];
    setMessages(updatedMessages);
    
    if (currentChatId) {
      setConversations(prev => prev.map(c => 
        c.id === currentChatId ? { ...c, messages: updatedMessages } : c
      ));
    }
  };

  const handleDeleteMessage = (messageIndex) => {
    const updatedMessages = messages.filter((_, index) => index !== messageIndex);
    setMessages(updatedMessages);
    
    if (currentChatId) {
      setConversations(prev => prev.map(c => 
        c.id === currentChatId ? { ...c, messages: updatedMessages } : c
      ));
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0e1a' }}>
      <Sidebar 
        conversations={conversations} 
        onNewChat={handleNewChat} 
        onSelectChat={handleSelectChat} 
        currentChatId={currentChatId} 
        onLogout={handleLogout} 
        userEmail={user?.email} 
        isMobileMenuOpen={isMobileMenuOpen} 
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        onRenameChat={handleRenameChat}
        onDeleteChat={handleDeleteChat}
      />
      
      <div className="main-content-responsive" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '260px' }}>
        <div className="mobile-header" style={{ display: 'none', padding: '16px 20px', background: '#0f172a', borderBottom: '1px solid rgba(59, 130, 246, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button onClick={() => setIsMobileMenuOpen(true)} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '1.5rem', cursor: 'pointer', padding: '4px', fontWeight: '700' }}>☰</button>
            <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#3b82f6', fontWeight: '700' }}>OriGlena</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setShowExportModal(true)} style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '6px 12px', borderRadius: '8px', color: '#3b82f6', fontSize: '0.8rem', cursor: 'pointer', fontWeight: '600' }}>Export</button>
              <button onClick={() => setShowSettingsModal(true)} style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '6px 12px', borderRadius: '8px', color: '#3b82f6', fontSize: '0.8rem', cursor: 'pointer', fontWeight: '600' }}>Settings</button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'clamp(20px, 5vw, 40px) clamp(16px, 3vw, 32px)', maxWidth: '900px', width: '100%', margin: '0 auto' }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', marginTop: 'clamp(60px, 15vh, 120px)' }}>
              <h1 style={{ fontSize: 'clamp(1.75rem, 6vw, 3rem)', fontWeight: '900', color: '#3b82f6', marginBottom: '16px', lineHeight: '1.2' }}>How can I help you today?</h1>
              <p style={{ color: '#64748b', fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)' }}>Ask me anything...</p>
              <p style={{ color: '#475569', fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', marginTop: '12px' }}>Developed by JARJISH ALAM</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={msg.id || index} style={{ marginBottom: '24px', display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', animation: 'fadeIn 0.3s ease', position: 'relative' }}>
              <div style={{ maxWidth: '85%', position: 'relative' }}>
                <MessageActions 
                  message={msg}
                  isUser={msg.role === 'user'}
                  onCopy={handleCopyMessage}
                  onRegenerate={msg.role === 'assistant' ? () => handleRegenerateResponse(index) : null}
                  onDelete={() => handleDeleteMessage(index)}
                />
                <div style={{ 
                  padding: msg.role === 'user' ? 'clamp(12px, 2vw, 16px) clamp(16px, 3vw, 24px)' : '0',
                  borderRadius: '16px', 
                  background: msg.role === 'user' ? 'rgba(59, 130, 246, 0.15)' : 'transparent', 
                  border: msg.role === 'user' ? '1px solid rgba(59, 130, 246, 0.3)' : 'none', 
                  color: '#e2e8f0', 
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)', 
                  lineHeight: '1.6' 
                }}>
                  {msg.role === 'user' ? (
                    <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                  ) : (
                    <MessageRenderer content={msg.content} />
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', color: '#64748b', fontSize: '14px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#64748b', animation: 'pulse 1.5s ease-in-out infinite' }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#64748b', animation: 'pulse 1.5s ease-in-out 0.2s infinite' }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#64748b', animation: 'pulse 1.5s ease-in-out 0.4s infinite' }}></div>
              <span style={{ marginLeft: '8px' }}>Thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div style={{ padding: 'clamp(16px, 3vw, 24px)', borderTop: '1px solid rgba(59, 130, 246, 0.1)', background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(20px)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
            <div style={{ display: 'flex', gap: 'clamp(8px, 2vw, 12px)', alignItems: 'center' }}>
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()} placeholder="Message OriGlena..." disabled={isLoading} style={{ flex: 1, padding: 'clamp(12px, 2vw, 16px) clamp(16px, 3vw, 24px)', borderRadius: '12px', background: 'rgba(30, 41, 59, 0.6)', border: '1px solid rgba(59, 130, 246, 0.2)', color: 'white', fontSize: 'clamp(0.9rem, 2vw, 1rem)', outline: 'none' }} />
              <button onClick={handleSend} disabled={isLoading || !input.trim()} style={{ padding: 'clamp(12px, 2vw, 16px) clamp(20px, 3vw, 24px)', borderRadius: '12px', border: 'none', background: isLoading || !input.trim() ? 'rgba(59, 130, 246, 0.3)' : '#3b82f6', color: 'white', fontWeight: '700', cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer', fontSize: 'clamp(0.9rem, 2vw, 1rem)', transition: 'all 0.3s' }}>Send</button>
            </div>
          </div>
        </div>
      </div>

      {showExportModal && (
        <ExportModal 
          messages={messages}
          currentChatTitle={conversations.find(c => c.id === currentChatId)?.title || 'Chat'}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal onClose={() => setShowSettingsModal(false)} />
      )}

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.8); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 767px) { .main-content-responsive { margin-left: 0 !important; } .mobile-header { display: flex !important; } }
      `}</style>
    </div>
  );
};

export default ChatPage;
