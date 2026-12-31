import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/global.css';
import ErrorBoundary from './components/ErrorBoundary';
import { initWebVitals } from './utils/webVitals';
import App from './App';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}
if (!window.location.hash) {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary label="App">
      <App />
    </ErrorBoundary>
  </StrictMode>
);

const scheduleWebVitals = () => {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => initWebVitals(), { timeout: 2000 });
  } else {
    window.setTimeout(() => initWebVitals(), 0);
  }
};

if (document.readyState === 'complete') {
  scheduleWebVitals();
} else {
  window.addEventListener('load', scheduleWebVitals, { once: true });
}
