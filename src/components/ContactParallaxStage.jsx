import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Scroll-linked parallax stage for the Contact ("Let's Connect!") section.
 * Holds Contact sharp and interactive when centered, then smoothly sinks,
 * scales back, and softens it underneath the rising Footer curtain.
 */
export default function ContactParallaxStage({ children }) {
  const stageRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 16%', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 155]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.915]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.45, 0.28]);

  return (
    <div
      ref={stageRef}
      className="contact-parallax-stage"
      style={{
        position: 'relative',
        zIndex: 1,
        overflowX: 'clip',
      }}
    >
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                y,
                scale,
                opacity,
                transformOrigin: 'center bottom',
                willChange: 'transform, opacity',
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
