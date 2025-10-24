import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0e1a', padding: '20px' }}>
          <div style={{ maxWidth: '500px', width: '100%', background: '#0f172a', padding: '40px', borderRadius: '16px', border: '1px solid rgba(239, 68, 68, 0.3)', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2rem', color: '#ef4444', marginBottom: '16px' }}>Oops! Something went wrong</h1>
            <p style={{ color: '#94a3b8', marginBottom: '24px', fontSize: '1rem' }}>The application encountered an error. Please refresh the page.</p>
            <button onClick={() => window.location.reload()} style={{ padding: '12px 24px', background: '#3b82f6', border: 'none', borderRadius: '10px', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '1rem' }}>
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
