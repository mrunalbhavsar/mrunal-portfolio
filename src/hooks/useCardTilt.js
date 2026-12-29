import { useCallback } from 'react';

/**
 * Reusable subtle 3D card tilt (max 6deg) with inner parallax CSS vars.
 * Desktop-only; safely no-ops on touch devices or prefers-reduced-motion.
 */
export function useCardTilt(maxDeg = 5.5, liftPx = -6) {
  const handlePointerMove = useCallback(
    (event) => {
      if (
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      const rotY = (px - 0.5) * maxDeg * 2;
      const rotX = (0.5 - py) * maxDeg * 2;

      el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(${liftPx}px)`;
      el.style.setProperty('--tilt-tx', `${((px - 0.5) * 8).toFixed(1)}px`);
      el.style.setProperty('--tilt-ty', `${((py - 0.5) * 8).toFixed(1)}px`);
    },
    [maxDeg, liftPx]
  );

  const handlePointerLeave = useCallback((event) => {
    const el = event.currentTarget;
    el.style.transform = '';
    el.style.removeProperty('--tilt-tx');
    el.style.removeProperty('--tilt-ty');
  }, []);

  return {
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  };
}
