import StarBorder from '../StarBorder';

const VARIANT_CONFIG = {
  primary: {
    color: '#ffffff',
    trailColor: '#c4b5fd',
    glow: 0.78,
    thickness: 1.5,
    backgroundColor: 'linear-gradient(145deg, #2a2d3a 0%, #171821 100%)',
    textColor: '#ffffff',
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  secondary: {
    color: '#5f46e0',
    trailColor: '#8a78f0',
    glow: 0.65,
    thickness: 1.5,
    backgroundColor: 'rgba(252, 253, 255, 0.86)',
    textColor: '#1b2234',
    borderColor: 'rgba(27, 34, 52, 0.14)',
  },
};

/**
 * Shared React Bits StarBorder action button wrapper matching the 60-30-10 light theme.
 * Supports `as="button" | "a" | Link` while keeping existing `.btn` / `.pg-btn` classes intact.
 */
export default function ActionButton({
  as = 'button',
  variant = 'secondary',
  radius = 9999,
  duration = 4.4,
  className = '',
  children,
  ...rest
}) {
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.secondary;

  return (
    <StarBorder
      as={as}
      theme="light"
      color={cfg.color}
      trailColor={cfg.trailColor}
      glow={cfg.glow}
      thickness={cfg.thickness}
      radius={radius}
      duration={duration}
      trailLength={0.32}
      stars={1}
      hover="lap"
      clickPulse={true}
      backgroundColor={cfg.backgroundColor}
      textColor={cfg.textColor}
      borderColor={cfg.borderColor}
      className={className}
      {...rest}
    >
      {children}
    </StarBorder>
  );
}
