import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import ChatPage from './components/ChatPage';
import './index.css';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('landing');

  useEffect(() => {
    let timeout;
    
    const checkAuth = async () => {
      try {
        // Timeout after 2 seconds - NO MORE INFINITE WAIT
        timeout = setTimeout(() => {
          console.log('Supabase timeout - loading anyway');
          setLoading(false);
        }, 2000);

        const { data: { session }, error } = await supabase.auth.getSession();
        
        clearTimeout(timeout);
        
        if (!error && session) {
          setSession(session);
          setCurrentPage('chat');
        }
        setLoading(false);
      } catch (err) {
        clearTimeout(timeout);
        console.error('Auth error:', err);
        setLoading(false);
      }
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) setCurrentPage('chat');
      else setCurrentPage('landing');
    });

    return () => {
      clearTimeout(timeout);
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0e1a' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '50px', height: '50px', border: '3px solid rgba(59, 130, 246, 0.3)', borderTop: '3px solid #3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
          <p style={{ color: '#94a3b8', marginTop: '16px', fontSize: '14px' }}>Loading OriGlena...</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <>
      {!session ? (
        currentPage === 'landing' ? (
          <LandingPage navigateToChat={() => setCurrentPage('login')} />
        ) : (
          <Login onLogin={(user) => setSession({ user })} />
        )
      ) : (
        <ChatPage user={session.user} />
      )}
    </>
  );
}

export default App;
