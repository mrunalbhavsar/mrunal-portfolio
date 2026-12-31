import { Component } from 'react';
import ActionButton from './ui/ActionButton';

const containerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 'var(--space-6, 2rem) var(--space-5, 1.5rem)',
  background: 'var(--bg-ivory, #faf8f5)',
  color: 'var(--text-primary, #1e2028)',
};

const cardStyle = {
  width: '100%',
  maxWidth: '460px',
  padding: 'var(--space-6, 2rem)',
  textAlign: 'center',
  background: 'var(--glass-bg, rgba(255, 255, 255, 0.56))',
  border: '1px solid var(--glass-border, rgba(255, 255, 255, 0.88))',
  borderRadius: 'var(--radius-lg, 30px)',
  boxShadow: 'var(--glass-shadow, 0 18px 44px -18px rgba(42, 40, 62, 0.14))',
};

const titleStyle = {
  margin: '0 0 var(--space-3, 0.75rem)',
  fontSize: '1.5rem',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  color: 'var(--text-primary, #1e2028)',
};

const messageStyle = {
  margin: '0 0 var(--space-5, 1.5rem)',
  fontSize: '0.98rem',
  lineHeight: 1.6,
  color: 'var(--text-secondary, #4e5363)',
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      const scope = this.props.label ? ` (${this.props.label})` : '';
      console.error(`[ErrorBoundary${scope}]`, error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div role="alert" aria-live="assertive" style={containerStyle}>
          <div style={cardStyle}>
            <h1 style={titleStyle}>Something went wrong</h1>
            <p style={messageStyle}>
              An unexpected error interrupted this view. Please reload the page to try again.
            </p>
            <ActionButton type="button" variant="primary" className="btn btn-primary" onClick={this.handleReload}>
              Reload Page
            </ActionButton>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
