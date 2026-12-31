import { memo, useEffect, useRef } from 'react';
import './FloatingGlassStage.css';

/**
 * Global realistic 3D transparent glass sphere system.
 * Uses three depth layers (foreground, midground, distant) that travel smoothly
 * across the entire website based on scroll progress, gentle autonomous floating,
 * viewport parallax, and subtle cursor repulsion on desktop.
 */
const BUBBLES = [
  // Large foreground spheres
  {
    id: 'fg-lavender',
    depthLayer: 'front',
    tone: 'lavender',
    size: 270,
    x: 86,
    y: 22,
    travelX: -24, // diagonal drift
    travelY: 36,
    parallax: 36,
    repelRadius: 210,
    repelStrength: 24,
    speed: 0.42,
    ampX: 12,
    ampY: 18,
    phase: 0.2,
    rotRate: 16,
  },
  {
    id: 'fg-sky',
    depthLayer: 'front',
    tone: 'sky',
    size: 220,
    x: 10,
    y: 74,
    travelX: 28, // diagonal drift up-right
    travelY: -40,
    parallax: 32,
    repelRadius: 195,
    repelStrength: 22,
    speed: 0.36,
    ampX: 14,
    ampY: 16,
    phase: 1.8,
    rotRate: -14,
  },

  // Medium floating spheres
  {
    id: 'mid-pink',
    depthLayer: 'mid',
    tone: 'pink',
    size: 148,
    x: 82,
    y: 68,
    travelX: -46, // mostly horizontal drift
    travelY: -12,
    parallax: 22,
    repelRadius: 165,
    repelStrength: 28,
    speed: 0.52,
    ampX: 16,
    ampY: 14,
    phase: 2.6,
    rotRate: 22,
  },
  {
    id: 'mid-mint',
    depthLayer: 'mid',
    tone: 'mint',
    size: 128,
    x: 14,
    y: 26,
    travelX: 8, // mostly vertical drift
    travelY: 54,
    parallax: 20,
    repelRadius: 155,
    repelStrength: 26,
    speed: 0.46,
    ampX: 10,
    ampY: 18,
    phase: 0.9,
    rotRate: -18,
  },
  {
    id: 'mid-peach',
    depthLayer: 'mid',
    tone: 'peach',
    size: 112,
    x: 68,
    y: 88,
    travelX: -14, // mostly vertical drift upward
    travelY: -58,
    parallax: 18,
    repelRadius: 150,
    repelStrength: 24,
    speed: 0.4,
    ampX: 12,
    ampY: 15,
    phase: 3.9,
    rotRate: 15,
  },
  {
    id: 'mid-iris',
    depthLayer: 'mid',
    tone: 'iris',
    size: 94,
    x: 24,
    y: 52,
    travelX: 42, // horizontal + gentle wave
    travelY: 14,
    parallax: 16,
    repelRadius: 145,
    repelStrength: 26,
    speed: 0.56,
    ampX: 14,
    ampY: 12,
    phase: 4.7,
    rotRate: -20,
  },

  // Small distant spheres (softer atmospheric depth-of-field)
  {
    id: 'far-pink-1',
    depthLayer: 'far',
    tone: 'pink',
    size: 62,
    x: 74,
    y: 36,
    travelX: -32,
    travelY: 28,
    parallax: 10,
    repelRadius: 120,
    repelStrength: 18,
    speed: 0.62,
    ampX: 9,
    ampY: 13,
    phase: 1.2,
    rotRate: 24,
  },
  {
    id: 'far-sky-2',
    depthLayer: 'far',
    tone: 'sky',
    size: 48,
    x: 34,
    y: 16,
    travelX: 26,
    travelY: 46,
    parallax: 9,
    repelRadius: 115,
    repelStrength: 16,
    speed: 0.58,
    ampX: 10,
    ampY: 11,
    phase: 2.9,
    rotRate: -26,
  },
  {
    id: 'far-mint-3',
    depthLayer: 'far',
    tone: 'mint',
    size: 54,
    x: 90,
    y: 48,
    travelX: -20,
    travelY: -36,
    parallax: 8,
    repelRadius: 110,
    repelStrength: 16,
    speed: 0.5,
    ampX: 8,
    ampY: 14,
    phase: 5.1,
    rotRate: 18,
  },
  {
    id: 'far-peach-4',
    depthLayer: 'far',
    tone: 'peach',
    size: 38,
    x: 6,
    y: 46,
    travelX: 30,
    travelY: -24,
    parallax: 7,
    repelRadius: 100,
    repelStrength: 14,
    speed: 0.68,
    ampX: 11,
    ampY: 9,
    phase: 3.3,
    rotRate: -22,
  },
];

function FloatingGlassStage() {
  const itemRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let targetScroll = 0;
    let currentScroll = 0;
    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let targetNormX = 0;
    let targetNormY = 0;
    let currentNormX = 0;
    let currentNormY = 0;
    let pointerActive = false;
    let rafId = 0;
    const startTime = performance.now();

    // Per-bubble smoothed cursor repulsion offsets
    const repelState = BUBBLES.map(() => ({ x: 0, y: 0 }));

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointerMove = (event) => {
      pointerActive = true;
      mouseX = event.clientX;
      mouseY = event.clientY;
      targetNormX = event.clientX / window.innerWidth - 0.5;
      targetNormY = event.clientY / window.innerHeight - 0.5;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      targetNormX = 0;
      targetNormY = 0;
    };

    const tick = (now) => {
      const elapsed = (now - startTime) * 0.001;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      currentScroll += (targetScroll - currentScroll) * 0.075;
      currentNormX += (targetNormX - currentNormX) * 0.065;
      currentNormY += (targetNormY - currentNormY) * 0.065;

      const s = currentScroll;

      BUBBLES.forEach((b, i) => {
        const el = itemRefs.current[i];
        if (!el) return;

        // Continuous scroll-linked travel in vw/vh converted to px for smooth 3D motion
        const scrollShiftX = (b.travelX * s * vw) / 100;
        const scrollShiftY = (b.travelY * s * vh) / 100;

        // Autonomous gentle floating drift
        const floatX = Math.sin(elapsed * b.speed + b.phase) * b.ampX;
        const floatY = Math.cos(elapsed * b.speed * 0.85 + b.phase) * b.ampY;

        // Desktop viewport parallax
        const parX = canHover ? currentNormX * b.parallax : 0;
        const parY = canHover ? currentNormY * b.parallax : 0;

        // Subtle cursor repulsion when mouse gets near a bubble
        let targetRepelX = 0;
        let targetRepelY = 0;

        if (canHover && pointerActive) {
          const baseCenterX = (b.x * vw) / 100 + scrollShiftX + floatX + parX;
          const baseCenterY = (b.y * vh) / 100 + scrollShiftY + floatY + parY;
          const dx = baseCenterX - mouseX;
          const dy = baseCenterY - mouseY;
          const dist = Math.hypot(dx, dy);
          const threshold = b.repelRadius + b.size * 0.42;

          if (dist > 0.001 && dist < threshold) {
            const force = Math.pow(1 - dist / threshold, 1.6) * b.repelStrength;
            targetRepelX = (dx / dist) * force;
            targetRepelY = (dy / dist) * force;
          }
        }

        repelState[i].x += (targetRepelX - repelState[i].x) * 0.09;
        repelState[i].y += (targetRepelY - repelState[i].y) * 0.09;

        const tx = scrollShiftX + floatX + parX + repelState[i].x;
        const ty = scrollShiftY + floatY + parY + repelState[i].y;

        // Gentle 3D tilt & subtle rotation so highlights feel alive
        const rotX = Math.sin(elapsed * 0.32 + b.phase) * 9 - currentNormY * 10;
        const rotY = Math.cos(elapsed * 0.28 + b.phase) * 11 + currentNormX * 10;
        const rotZ = s * b.rotRate + Math.sin(elapsed * 0.22 + b.phase) * 4;
        const scale = 1 + Math.sin(s * Math.PI * 1.5 + b.phase) * 0.05;

        el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), 0) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });
    if (canHover) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      if (canHover) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, []);

  return (
    <div className="floating-stage" aria-hidden="true">
      {BUBBLES.map((bubble, index) => (
        <div
          key={bubble.id}
          ref={(node) => {
            itemRefs.current[index] = node;
          }}
          className={`glass-bubble glass-bubble--${bubble.depthLayer} glass-tone--${bubble.tone}`}
          style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
          }}
        >
          <span className="gb-sphere">
            <span className="gb-iridescence" />
            <span className="gb-refraction" />
            <span className="gb-window-reflection" />
            <span className="gb-glint" />
            <span className="gb-caustic" />
          </span>
        </div>
      ))}
    </div>
  );
}

export default memo(FloatingGlassStage);
