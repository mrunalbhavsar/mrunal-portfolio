import { memo, useEffect, useState } from 'react';
import ParticleRays from './ParticleRays';
import './ParticleRaysBackground.css';

function supportsWebGL2() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

function ParticleRaysBackground() {
  const [canRender, setCanRender] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setCanRender(supportsWebGL2());
    const mq = window.matchMedia('(max-width: 760px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!canRender) {
    return <div className="rays-bg rays-bg--fallback" aria-hidden="true" />;
  }

  return (
    <div className="rays-bg" aria-hidden="true">
      <ParticleRays
        lightMode
        color="#5f46e0"
        particleColor="#436ab8"
        intensity={isMobile ? 0.96 : 1.18}
        spread={isMobile ? 1.3 : 1.52}
        length={1.32}
        originX={0.5}
        angle={0}
        rayCount={isMobile ? 8 : 15}
        particleCount={isMobile ? 2400 : 12500}
        particleSize={isMobile ? 1.1 : 1.1}
        speed={0.85}
        sparkle={1.15}
        hoverRadius={0.2}
        rippleStrength={1.0}
        rippleSpeed={1.0}
        intro
        introDuration={1.2}
      />
    </div>
  );
}

export default memo(ParticleRaysBackground);
