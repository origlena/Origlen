import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div style={{ padding: 'clamp(20px, 5vw, 40px) clamp(16px, 3vw, 32px)', maxWidth: '900px', width: '100%', margin: '0 auto' }}>
      {/* Skeleton for messages */}
      {[1, 2, 3].map((item) => (
        <div key={item} style={{ marginBottom: '24px', display: 'flex', justifyContent: item % 2 === 0 ? 'flex-end' : 'flex-start' }}>
          <div style={{ maxWidth: '85%', width: '70%' }}>
            <div style={{
              height: item === 1 ? '80px' : item === 2 ? '120px' : '60px',
              background: 'linear-gradient(90deg, rgba(30, 41, 59, 0.6) 25%, rgba(59, 130, 246, 0.1) 50%, rgba(30, 41, 59, 0.6) 75%)',
              backgroundSize: '200% 100%',
              animation: 'loading 1.5s ease-in-out infinite',
              borderRadius: '16px'
            }}></div>
          </div>
        </div>
      ))}
      
      <style>{`
        @keyframes loading {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
};

export default LoadingSkeleton;
