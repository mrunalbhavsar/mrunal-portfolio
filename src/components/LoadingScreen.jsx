import { useEffect, useState } from 'react';
import { siteMeta } from '../data/portfolioData';
import LiquidGlass from './LiquidGlass';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add('no-scroll');

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      document.body.classList.remove('no-scroll');
    }, 1050);

    const removeTimer = window.setTimeout(() => {
      onComplete?.();
    }, 1550);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.classList.remove('no-scroll');
    };
  }, [onComplete]);

  return (
    <div
      className={`loading-screen${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <LiquidGlass
        variant="blob"
        tone="lavender"
        className="loader-orb loader-orb-1"
        style={{ '--lg-duration': '9s' }}
      />
      <LiquidGlass
        variant="sphere"
        tone="sky"
        className="loader-orb loader-orb-2"
        style={{ '--lg-duration': '8s', '--lg-delay': '-2s' }}
      />
      <LiquidGlass
        variant="bubble"
        tone="pink"
        className="loader-orb loader-orb-3"
        style={{ '--lg-duration': '7s', '--lg-delay': '-1s' }}
      />

      <div className="loading-content">
        <p className="loading-name-wrap">
          <span className="loading-name">{siteMeta.brandName}</span>
        </p>
        <div className="loading-track" aria-hidden="true">
          <span className="loading-track-fill" />
        </div>
      </div>
    </div>
  );
}
