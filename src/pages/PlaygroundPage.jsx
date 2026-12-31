import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';
import './PlaygroundPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

/* ---------- Helpers for Palette Generator ---------- */
function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = s / 100;
  const light = l / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (n) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function getInkForHex(hex) {
  const clean = hex.replace('#', '');
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#18191f' : '#ffffff';
}

function buildPalette(baseHue, harmony) {
  if (harmony === 'Analogous') {
    return [
      hslToHex(baseHue - 32, 68, 66),
      hslToHex(baseHue - 16, 72, 60),
      hslToHex(baseHue, 74, 58),
      hslToHex(baseHue + 16, 72, 62),
      hslToHex(baseHue + 32, 68, 70),
    ];
  }
  if (harmony === 'Complementary') {
    return [
      hslToHex(baseHue, 68, 76),
      hslToHex(baseHue, 72, 58),
      hslToHex(baseHue, 65, 42),
      hslToHex(baseHue + 180, 68, 62),
      hslToHex(baseHue + 180, 62, 46),
    ];
  }
  if (harmony === 'Triadic') {
    return [
      hslToHex(baseHue, 72, 60),
      hslToHex(baseHue, 68, 76),
      hslToHex(baseHue + 120, 60, 62),
      hslToHex(baseHue + 240, 68, 62),
      hslToHex(baseHue + 240, 58, 44),
    ];
  }
  // Monochromatic
  return [
    hslToHex(baseHue, 65, 86),
    hslToHex(baseHue, 70, 72),
    hslToHex(baseHue, 74, 58),
    hslToHex(baseHue, 68, 44),
    hslToHex(baseHue, 62, 28),
  ];
}

function PaletteDemo() {
  const [baseHue, setBaseHue] = useState(254);
  const [harmony, setHarmony] = useState('Analogous');
  const [copiedKey, setCopiedKey] = useState('');

  const swatches = useMemo(() => buildPalette(baseHue, harmony), [baseHue, harmony]);

  const copyText = useCallback(async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1400);
    } catch {
      setCopiedKey('error');
    }
  }, []);

  const cssVars = swatches
    .map((hex, i) => `  --swatch-${i + 1}: ${hex};`)
    .join('\n');

  const handleReset = () => {
    setBaseHue(254);
    setHarmony('Analogous');
    setCopiedKey('');
  };

  return (
    <section className="pg-card" aria-labelledby="pg-palette-title">
      <div className="pg-card-head">
        <div>
          <h2 id="pg-palette-title" className="pg-card-title">01. Color Palette Generator</h2>
          <p className="pg-card-desc">
            Pick a base hue and harmony mode, then click any swatch to copy its hex value.
          </p>
        </div>
        <div className="pg-card-actions">
          <button
            type="button"
            className="pg-btn pg-btn--ghost"
            onClick={() => setBaseHue(Math.floor(Math.random() * 360))}
          >
            Randomize
          </button>
          <button type="button" className="pg-btn pg-btn--ghost" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      <div className="pg-controls-row">
        <label className="pg-field">
          <span className="pg-field-label">Base hue: {baseHue}°</span>
          <input
            type="range"
            min="0"
            max="359"
            value={baseHue}
            onChange={(e) => setBaseHue(Number(e.target.value))}
            className="pg-range"
          />
        </label>

        <div className="pg-harmony-group" role="group" aria-label="Color harmony">
          {['Analogous', 'Monochromatic', 'Complementary', 'Triadic'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`pg-chip${harmony === mode ? ' is-active' : ''}`}
              aria-pressed={harmony === mode}
              onClick={() => setHarmony(mode)}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="pg-swatches">
        {swatches.map((hex) => {
          const ink = getInkForHex(hex);
          const isCopied = copiedKey === hex;
          return (
            <button
              key={hex}
              type="button"
              className="pg-swatch"
              style={{ backgroundColor: hex, color: ink }}
              onClick={() => copyText(hex, hex)}
              aria-label={`Copy ${hex} to clipboard`}
            >
              <span className="pg-swatch-hex">{isCopied ? 'Copied' : hex}</span>
            </button>
          );
        })}
      </div>

      <div className="pg-footer-row">
        <ActionButton
          type="button"
          variant="primary"
          className="pg-btn pg-btn--primary"
          onClick={() => copyText(`:root {\n${cssVars}\n}`, 'css')}
        >
          {copiedKey === 'css' ? 'CSS variables copied' : 'Copy CSS variables'}
        </ActionButton>
      </div>
    </section>
  );
}

/* ---------- Word & Reading Counter ---------- */
const SAMPLE_TEXT =
  'Design systems stay calm when every choice earns its place. Clear hierarchy, generous spacing, and consistent motion turn ordinary layouts into interfaces people enjoy reading.';

function WordCounterDemo() {
  const [text, setText] = useState('');
  const [goal, setGoal] = useState(50);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0).length
      : 0;
    const readingSec = Math.max(0, Math.ceil((words / 200) * 60));
    const progress = Math.min(100, (words / Math.max(1, goal)) * 100);
    return { words, chars, charsNoSpaces, sentences, readingSec, progress };
  }, [text, goal]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setText('');
    setGoal(50);
    setCopied(false);
  };

  return (
    <section className="pg-card" aria-labelledby="pg-counter-title">
      <div className="pg-card-head">
        <div>
          <h2 id="pg-counter-title" className="pg-card-title">02. Live Typing &amp; Word Counter</h2>
          <p className="pg-card-desc">
            Type or paste text to inspect live counts, reading time, and progress toward a word goal.
          </p>
        </div>
        <div className="pg-card-actions">
          <button
            type="button"
            className="pg-btn pg-btn--ghost"
            onClick={() => setText(SAMPLE_TEXT)}
          >
            Load sample
          </button>
          <button type="button" className="pg-btn pg-btn--ghost" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      <label htmlFor="pg-textarea" className="pg-field-label">
        Input text
      </label>
      <textarea
        id="pg-textarea"
        className="pg-textarea"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing here..."
      />

      <div className="pg-stats-grid">
        <div className="pg-stat">
          <span className="pg-stat-value">{stats.words}</span>
          <span className="pg-stat-label">Words</span>
        </div>
        <div className="pg-stat">
          <span className="pg-stat-value">{stats.chars}</span>
          <span className="pg-stat-label">Characters</span>
        </div>
        <div className="pg-stat">
          <span className="pg-stat-value">{stats.sentences}</span>
          <span className="pg-stat-label">Sentences</span>
        </div>
        <div className="pg-stat">
          <span className="pg-stat-value">
            {stats.readingSec === 0 ? '0s' : `${stats.readingSec}s`}
          </span>
          <span className="pg-stat-label">Read time</span>
        </div>
      </div>

      <div className="pg-goal-row">
        <label className="pg-field">
          <span className="pg-field-label">Word goal: {goal}</span>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="pg-range"
          />
        </label>
        <div
          className="pg-progress-track"
          role="progressbar"
          aria-valuenow={stats.words}
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-label="Word count goal progress"
        >
          <div className="pg-progress-fill" style={{ width: `${stats.progress}%` }} />
        </div>
      </div>

      <div className="pg-footer-row">
        <ActionButton
          type="button"
          variant="primary"
          className="pg-btn pg-btn--primary"
          disabled={!text}
          onClick={handleCopy}
        >
          {copied ? 'Text copied' : 'Copy text'}
        </ActionButton>
        <span className="pg-helper-text">{stats.charsNoSpaces} chars without spaces</span>
      </div>
    </section>
  );
}

/* ---------- Canvas Gradient & Particle Generator ---------- */
function CanvasGradientDemo({ prefersReduced }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const [colorA, setColorA] = useState('#7c5ce6');
  const [colorB, setColorB] = useState('#82d5f4');
  const [angle, setAngle] = useState(135);
  const [particleCount, setParticleCount] = useState(28);
  const [isPaused, setIsPaused] = useState(prefersReduced);
  const [copiedCss, setCopiedCss] = useState(false);

  const cssString = `background: linear-gradient(${angle}deg, ${colorA} 0%, ${colorB} 100%);`;

  useEffect(() => {
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0018,
      vy: (Math.random() - 0.5) * 0.0018,
      r: 2 + Math.random() * 4.5,
      a: 0.25 + Math.random() * 0.5,
    }));
  }, [particleCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const rad = (angle * Math.PI) / 180;
      const cx = width / 2;
      const cy = height / 2;
      const dx = Math.cos(rad) * width * 0.6;
      const dy = Math.sin(rad) * height * 0.6;

      const grad = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
      grad.addColorStop(0, colorA);
      grad.addColorStop(1, colorB);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      particlesRef.current.forEach((p) => {
        if (!isPaused) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.a.toFixed(2)})`;
        ctx.fill();
      });

      if (!isPaused) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [colorA, colorB, angle, particleCount, isPaused]);

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard.writeText(cssString);
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1400);
    } catch {
      setCopiedCss(false);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'playground-gradient.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleReset = () => {
    setColorA('#7c5ce6');
    setColorB('#82d5f4');
    setAngle(135);
    setParticleCount(28);
    setIsPaused(prefersReduced);
    setCopiedCss(false);
  };

  return (
    <section className="pg-card" aria-labelledby="pg-canvas-title">
      <div className="pg-card-head">
        <div>
          <h2 id="pg-canvas-title" className="pg-card-title">03. Gradient &amp; Particle Canvas</h2>
          <p className="pg-card-desc">
            Tune gradient colors, angle, and particle density. Copy the CSS or export the canvas as PNG.
          </p>
        </div>
        <div className="pg-card-actions">
          <button
            type="button"
            className="pg-btn pg-btn--ghost"
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          <button type="button" className="pg-btn pg-btn--ghost" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      <div className="pg-canvas-frame">
        <canvas
          ref={canvasRef}
          width={960}
          height={320}
          className="pg-canvas"
          aria-label="Live gradient and particle preview"
        />
      </div>

      <div className="pg-canvas-controls">
        <label className="pg-color-field">
          <span className="pg-field-label">Color A</span>
          <input
            type="color"
            value={colorA}
            onChange={(e) => setColorA(e.target.value)}
            className="pg-color-input"
          />
        </label>
        <label className="pg-color-field">
          <span className="pg-field-label">Color B</span>
          <input
            type="color"
            value={colorB}
            onChange={(e) => setColorB(e.target.value)}
            className="pg-color-input"
          />
        </label>
        <label className="pg-field">
          <span className="pg-field-label">Angle: {angle}°</span>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="pg-range"
          />
        </label>
        <label className="pg-field">
          <span className="pg-field-label">Particles: {particleCount}</span>
          <input
            type="range"
            min="0"
            max="60"
            value={particleCount}
            onChange={(e) => setParticleCount(Number(e.target.value))}
            className="pg-range"
          />
        </label>
      </div>

      <code className="pg-css-preview">{cssString}</code>

      <div className="pg-footer-row">
        <ActionButton type="button" variant="primary" className="pg-btn pg-btn--primary" onClick={handleCopyCss}>
          {copiedCss ? 'CSS copied' : 'Copy CSS'}
        </ActionButton>
        <ActionButton type="button" variant="secondary" className="pg-btn pg-btn--secondary" onClick={handleDownload}>
          Download PNG
        </ActionButton>
      </div>
    </section>
  );
}

export default function PlaygroundPage() {
  const prefersReduced = useReducedMotion();

  return (
    <PageShell
      title="Playground"
      description="Interactive client-side mini-apps built by Mrunal Bhavsar."
      heading="Playground"
      subtitle="Three live, self-contained browser tools built with React and Canvas. Every control runs locally with zero external calls."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Playground' },
      ]}
    >
      <div className="pg-stack">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
        >
          <PaletteDemo />
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
        >
          <WordCounterDemo />
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
        >
          <CanvasGradientDemo prefersReduced={prefersReduced} />
        </motion.div>
      </div>

      <nav className="page-related" aria-label="Related pages">
        <span className="page-related-label">Explore next</span>
        <div className="page-related-links">
          <Link to="/lab" className="page-related-link">Lab →</Link>
          <Link to="/projects" className="page-related-link">Projects →</Link>
          <Link to="/uses" className="page-related-link">Uses →</Link>
        </div>
      </nav>
    </PageShell>
  );
}
