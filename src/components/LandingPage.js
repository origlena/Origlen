import React from 'react';

const LandingPage = ({ navigateToChat }) => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #001a33 0%, #003366 50%, #001a33 100%)', display: 'flex', flexDirection: 'column', color: 'white' }} role="main">
      <header style={{ padding: 'clamp(16px, 3vw, 24px) clamp(20px, 5vw, 80px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(59, 130, 246, 0.1)' }} role="banner">
        <h1 style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', fontWeight: '700', color: '#3b82f6' }}>OriGlena</h1>
        <button 
          onClick={navigateToChat} 
          aria-label="Get started with OriGlena"
          style={{ padding: 'clamp(8px, 1.5vw, 10px) clamp(16px, 3vw, 20px)', background: 'transparent', border: '1px solid rgba(59, 130, 246, 0.5)', borderRadius: '8px', color: '#3b82f6', fontWeight: '600', cursor: 'pointer', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', transition: 'all 0.3s' }}
        >
          Sign In
        </button>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'clamp(40px, 8vw, 80px) clamp(20px, 5vw, 40px)', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', padding: '8px 20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '20px', marginBottom: 'clamp(20px, 4vw, 32px)' }}>
          <span style={{ color: '#60a5fa', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', fontWeight: '600' }}>Introducing OriGlena</span>
        </div>

        <h2 style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', fontWeight: '900', marginBottom: 'clamp(16px, 3vw, 24px)', lineHeight: '1.1', color: '#3b82f6' }}>
          Your Personal<br />AI Assistant
        </h2>

        <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: '#94a3b8', maxWidth: '600px', marginBottom: 'clamp(32px, 6vw, 48px)', lineHeight: '1.6' }}>
          Experience the power of intelligent conversation. OriGlena is designed to understand, assist, and inspire you with lightning-fast responses and accurate answers, available 24/7.
        </p>

        <div style={{ display: 'flex', gap: 'clamp(12px, 3vw, 16px)', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button 
            onClick={navigateToChat} 
            aria-label="Get started with OriGlena"
            style={{ padding: 'clamp(14px, 2.5vw, 16px) clamp(28px, 5vw, 36px)', background: '#3b82f6', border: 'none', borderRadius: '12px', color: 'white', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }}
          >
            Get Started
            <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>→</span>
          </button>
          
          <button 
            aria-label="Learn more about OriGlena"
            style={{ padding: 'clamp(14px, 2.5vw, 16px) clamp(28px, 5vw, 36px)', background: 'transparent', border: '1px solid rgba(59, 130, 246, 0.5)', borderRadius: '12px', color: '#3b82f6', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s' }}
          >
            Learn More
          </button>
        </div>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'clamp(24px, 5vw, 48px)', maxWidth: '800px', marginTop: 'clamp(60px, 10vw, 100px)', width: '100%' }} aria-label="Key features">
          <article style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '12px', color: '#3b82f6' }} aria-hidden="true">24/7</div>
            <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: '600', marginBottom: '4px' }}>Always Available</div>
            <div style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', color: '#64748b' }}>Get help anytime</div>
          </article>

          <article style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '12px', color: '#3b82f6' }} aria-hidden="true">⚡</div>
            <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: '600', marginBottom: '4px' }}>Lightning Fast</div>
            <div style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', color: '#64748b' }}>Instant responses</div>
          </article>

          <article style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '12px', color: '#3b82f6' }} aria-hidden="true">100%</div>
            <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: '600', marginBottom: '4px' }}>Accurate</div>
            <div style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', color: '#64748b' }}>Reliable answers</div>
          </article>
        </section>
      </main>

      <footer style={{ padding: 'clamp(20px, 4vw, 32px)', textAlign: 'center', borderTop: '1px solid rgba(59, 130, 246, 0.1)' }} role="contentinfo">
        <p style={{ color: '#64748b', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>
          Built by <span style={{ color: '#3b82f6', fontWeight: '600' }}>JARJISH ALAM</span> | OriGlena 2025
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
