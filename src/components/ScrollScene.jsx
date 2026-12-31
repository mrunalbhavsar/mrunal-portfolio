import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

const SPRING_CONFIG = { stiffness: 120, damping: 24, mass: 0.45 };

/**
 * Scroll-driven parallax, expand, and transition wrapper powered by motion/react.
 * Uses GPU-only transforms (y, scale, opacity) and respects prefers-reduced-motion.
 */
export default function ScrollScene({
  variant = 'parallax',
  className = '',
  children,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SPRING_CONFIG);

  const parallaxY = useTransform(smooth, [0, 0.5, 1], [54, 0, -34]);
  const parallaxScale = useTransform(smooth, [0, 0.36, 0.85, 1], [0.955, 1, 1, 0.975]);

  const expandScale = useTransform(smooth, [0, 0.4, 0.8, 1], [0.89, 1, 1, 0.95]);
  const expandY = useTransform(smooth, [0, 0.4, 1], [48, 0, -28]);
  const expandOpacity = useTransform(smooth, [0, 0.22, 0.88, 1], [0.55, 1, 1, 0.72]);

  const riseY = useTransform(smooth, [0, 0.36, 1], [62, 0, -24]);
  const riseScale = useTransform(smooth, [0, 0.36], [0.96, 1]);
  const riseOpacity = useTransform(smooth, [0, 0.2, 0.92, 1], [0.5, 1, 1, 0.85]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  let motionStyle;
  if (variant === 'expand') {
    motionStyle = {
      scale: expandScale,
      y: expandY,
      opacity: expandOpacity,
      transformOrigin: 'center top',
    };
  } else if (variant === 'rise') {
    motionStyle = {
      y: riseY,
      scale: riseScale,
      opacity: riseOpacity,
      transformOrigin: 'center center',
    };
  } else {
    motionStyle = {
      y: parallaxY,
      scale: parallaxScale,
      transformOrigin: 'center center',
    };
  }

  return (
    <div ref={ref} className={className} style={{ overflowX: 'clip' }}>
      <motion.div style={{ ...motionStyle, willChange: 'transform, opacity' }}>
        {children}
      </motion.div>
    </div>
  );
}
