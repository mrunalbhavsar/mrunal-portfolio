import { useEffect, useRef } from 'react';
import { heroData } from '../data/portfolioData';
import RotatingText from './RotatingText';
import './Hero.css';

const HERO_SPHERES = [
  { id: 'hs-1', tone: 'lavender', size: 220, x: 42, y: 42, depth: -18, duration: 11, delay: 0 },
  { id: 'hs-2', tone: 'sky', size: 150, x: 70, y: 66, depth: 24, duration: 13, delay: -2 },
  { id: 'hs-3', tone: 'pink', size: 122, x: 22, y: 72, depth: -26, duration: 10, delay: -3.5 },
  { id: 'hs-4', tone: 'mint', size: 78, x: 76, y: 26, depth: 30, duration: 9, delay: -1.5 },
  { id: 'hs-5', tone: 'peach', size: 54, x: 20, y: 28, depth: 22, duration: 8.5, delay: -4 },
];

function MagneticLink({ href, className, children }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = '';
  };

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </a>
  );
}

export default function Hero() {
  const clusterRef = useRef(null);
  const sphereRefs = useRef([]);

  useEffect(() => {
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const handleMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      HERO_SPHERES.forEach((s, i) => {
        const el = sphereRefs.current[i];
        if (!el) return;
        const tx = nx * s.depth;
        const ty = ny * s.depth;
        el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), 0)`;
      });
    };

    const handleLeave = () => {
      sphereRefs.current.forEach((el) => {
        if (el) el.style.transform = 'translate3d(-50%, -50%, 0)';
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        {/* Left Column: Complete Introduction */}
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-name">
            <span className="hero-name-line hero-enter hero-enter-1">
              {heroData.greeting}
            </span>
            <span className="hero-name-line hero-name-rotate-row hero-enter hero-enter-2">
              <span>Mrunal</span>
              <RotatingText
                texts={['Bhavsar.', 'Developer.', 'Designer.', 'Creator.']}
                effect="slide"
                direction="up"
                staggerFrom="last"
                staggerDuration={0.025}
                rotationInterval={2200}
                mainClassName="hero-rotating-text"
                splitLevelClassName="hero-rotating-mask"
              />
            </span>
          </h1>
          <p className="hero-tagline hero-enter hero-enter-3">
            {heroData.tagline}
          </p>

          <div className="hero-intro hero-enter hero-enter-4">
            {heroData.introductionLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="hero-actions hero-enter hero-enter-5">
            <MagneticLink href={heroData.primaryCta.href} className="btn btn-primary hero-cta">
              {heroData.primaryCta.label}
            </MagneticLink>
            <MagneticLink href={heroData.secondaryCta.href} className="btn btn-secondary hero-cta">
              {heroData.secondaryCta.label}
            </MagneticLink>
          </div>
        </div>

        {/* Right Column: 3D Transparent Liquid-Glass Bubble Composition */}
        <div ref={clusterRef} className="hero-visual" aria-hidden="true">
          {HERO_SPHERES.map((sphere, index) => (
            <div
              key={sphere.id}
              ref={(node) => {
                sphereRefs.current[index] = node;
              }}
              className={`hero-sphere-wrap glass-tone--${sphere.tone}`}
              style={{
                left: `${sphere.x}%`,
                top: `${sphere.y}%`,
                width: `${sphere.size}px`,
                height: `${sphere.size}px`,
                '--hs-dur': `${sphere.duration}s`,
                '--hs-delay': `${sphere.delay}s`,
              }}
            >
              <span className="gb-sphere hero-sphere-anim">
                <span className="gb-iridescence" />
                <span className="gb-refraction" />
                <span className="gb-window-reflection" />
                <span className="gb-glint" />
                <span className="gb-caustic" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
