import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import './GreetingPreloader.css';

const DEFAULT_GREETINGS = [
  { text: 'Hello', language: 'en' },
  { text: 'Bonjour', language: 'fr' },
  { text: '안녕하세요', language: 'ko' },
  { text: 'Hola', language: 'es' },
  { text: 'Ciao', language: 'it' },
  { text: 'Hallo', language: 'de' },
  { text: 'नमस्ते', language: 'hi' },
  { text: 'こんにちは', language: 'ja' },
];

/**
 * Greeting Preloader — ported from @odysseyui/components-preloaders-greetings (21st.dev).
 * Uses the project's existing motion/react package instead of adding gsap + framer-motion,
 * keeping bundle size lean and zero new dependencies.
 */
export default function GreetingPreloader({
  greetings,
  intervalMs = 240,
  fullPage = true,
  onComplete,
}) {
  const list = greetings && greetings.length > 0 ? greetings : DEFAULT_GREETINGS;
  const prefersReduced = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [done, setDone] = useState(false);

  // Lock body scroll only while the full-page curtain covers the viewport
  useEffect(() => {
    if (!fullPage || done) return undefined;
    document.body.classList.add('no-scroll');
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [fullPage, done]);

  // Step rapidly through greetings, then lift the curtain
  useEffect(() => {
    if (isExiting || done) return undefined;

    if (prefersReduced) {
      const reducedTimer = window.setTimeout(() => {
        setIsExiting(true);
      }, 280);
      return () => window.clearTimeout(reducedTimer);
    }

    const timer = window.setTimeout(() => {
      if (currentIndex + 1 >= list.length) {
        setIsExiting(true);
        document.body.classList.remove('no-scroll');
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    }, currentIndex === 0 ? Math.max(intervalMs, 340) : intervalMs);

    return () => window.clearTimeout(timer);
  }, [currentIndex, isExiting, done, list.length, intervalMs, prefersReduced]);

  // Finish and unmount cleanly after curtain finishes lifting
  useEffect(() => {
    if (!isExiting || done) return undefined;
    const finishMs = prefersReduced ? 220 : 820;
    const doneTimer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, finishMs);
    return () => window.clearTimeout(doneTimer);
  }, [isExiting, done, onComplete, prefersReduced]);

  if (done) return null;

  const active = list[currentIndex] || list[0];

  return (
    <motion.div
      className={`greeting-preloader${fullPage ? ' is-fullpage' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ y: '0%', opacity: 1 }}
      animate={
        isExiting
          ? prefersReduced
            ? { opacity: 0 }
            : { y: '-110%' }
          : { y: '0%', opacity: 1 }
      }
      transition={
        prefersReduced
          ? { duration: 0.2, ease: 'easeOut' }
          : { duration: 0.78, ease: [0.76, 0, 0.24, 1] }
      }
    >
      <div className="greeting-preloader-inner" aria-label="Rapid greetings in different languages">
        <div className="greeting-preloader-slot">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={currentIndex}
              className="greeting-preloader-word"
              lang={active.language}
              aria-live="off"
              initial={prefersReduced ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: -28, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="greeting-preloader-dot" aria-hidden="true" />
              <span>{active.text}</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
