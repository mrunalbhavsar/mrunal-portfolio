import './LiquidGlass.css';

/**
 * Reusable glossy liquid-glass shape rendered purely with CSS layered gradients,
 * inner specular highlights, rim lighting, and organic floating animations.
 */
export default function LiquidGlass({
  variant = 'blob',
  tone = 'lavender',
  className = '',
  style,
  depth = 0,
  parallax = { x: 0, y: 0 },
}) {
  const tx = depth ? parallax.x * depth : 0;
  const ty = depth ? parallax.y * depth : 0;

  return (
    <div
      className={`liquid-glass liquid-glass--${variant} liquid-glass--${tone} ${className}`}
      style={{
        ...style,
        '--px': `${tx.toFixed(2)}px`,
        '--py': `${ty.toFixed(2)}px`,
      }}
      aria-hidden="true"
    >
      <span className="liquid-glass-inner">
        <span className="liquid-glass-core" />
        <span className="liquid-glass-shine" />
        <span className="liquid-glass-rim" />
      </span>
    </div>
  );
}
