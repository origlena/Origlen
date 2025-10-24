import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Check your email for verification link!');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onLogin(data.user);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #001a33 0%, #003366 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ maxWidth: '420px', width: '100%', padding: 'clamp(30px, 5vw, 50px)', background: 'rgba(30, 41, 59, 0.8)', borderRadius: '20px', border: '1px solid rgba(59, 130, 246, 0.2)' }} role="main" aria-label="Authentication form">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '800', color: '#3b82f6', marginBottom: '10px' }}>OriGlena</h1>
          <p style={{ color: '#94a3b8', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>{isSignUp ? 'Create Your Account' : 'Welcome Back'}</p>
        </div>
        
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="email" style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '6px' }}>Email Address</label>
            <input 
              id="email"
              type="email" 
              placeholder="your@email.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              aria-required="true"
              aria-label="Email address"
              style={{ width: '100%', padding: '14px 18px', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '10px', color: 'white', fontSize: '15px', outline: 'none' }} 
            />
          </div>
          
          <div>
            <label htmlFor="password" style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '6px' }}>Password</label>
            <input 
              id="password"
              type="password" 
              placeholder="Enter your password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              aria-required="true"
              aria-label="Password"
              style={{ width: '100%', padding: '14px 18px', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '10px', color: 'white', fontSize: '15px', outline: 'none' }} 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading} 
            aria-busy={loading}
            aria-label={loading ? 'Processing...' : (isSignUp ? 'Create account' : 'Sign in')}
            style={{ width: '100%', padding: '14px', background: loading ? 'rgba(59, 130, 246, 0.5)' : '#3b82f6', border: 'none', borderRadius: '10px', color: 'white', fontSize: '1rem', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s' }}
          >
            {loading ? 'Loading...' : (isSignUp ? 'Create Account' : 'Sign In')}
          </button>
        </form>

        {message && (
          <div role="alert" aria-live="polite" style={{ marginTop: '16px', padding: '12px', borderRadius: '8px', background: 'rgba(59, 130, 246, 0.15)', border: '1px solid rgba(59, 130, 246, 0.3)', color: '#60a5fa', fontSize: '0.9rem', textAlign: 'center' }}>
            {message}
          </div>
        )}

        <p style={{ marginTop: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button 
            onClick={() => setIsSignUp(!isSignUp)} 
            aria-label={isSignUp ? 'Switch to sign in' : 'Switch to sign up'}
            style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: '700', fontSize: '0.9rem', textDecoration: 'underline' }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
