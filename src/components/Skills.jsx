import { useMemo } from 'react';
import { skillsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import FlexCarousel from './FlexCarousel';
import './Skills.css';

const TONE_MAP = {
  lavender: { c1: '#B99AFF', c2: '#FF9FCB', glow: '#9F7AEA', tint: '#F5F0FF' },
  pink: { c1: '#FF9FCB', c2: '#FFD09A', glow: '#F472B6', tint: '#FFF2F7' },
  peach: { c1: '#FFD09A', c2: '#FF9FCB', glow: '#FBBF24', tint: '#FFF7EE' },
  sky: { c1: '#82D5F4', c2: '#91E2C4', glow: '#38BDF8', tint: '#EEF9FF' },
  mint: { c1: '#91E2C4', c2: '#82D5F4', glow: '#34D399', tint: '#EFFBF6' },
};

const ICON_PATHS = {
  code: '<polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />',
  palette:
    '<path d="M12 2a10 10 0 1 0 0 20c1.4 0 2-1 2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 22 10.6C22 5.9 17.5 2 12 2Z" /><circle cx="8" cy="10" r="1" /><circle cx="12" cy="7.5" r="1" /><circle cx="16" cy="10" r="1" />',
  spark: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />',
  devices:
    '<rect x="2" y="4" width="14" height="10" rx="2" /><line x1="6" y1="18" x2="12" y2="18" /><line x1="9" y1="14" x2="9" y2="18" /><rect x="17" y="8" width="5" height="12" rx="1" />',
  puzzle:
    '<path d="M19.4 13a2 2 0 1 0 0-4H18V6a2 2 0 0 0-2-2h-3V2.6a2 2 0 1 0-4 0V4H6a2 2 0 0 0-2 2v3h1.4a2 2 0 1 1 0 4H4v3a2 2 0 0 0 2 2h3v-1.4a2 2 0 1 1 4 0V18h3a2 2 0 0 0 2-2v-3h1.4Z" />',
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text, maxChars) {
  const words = String(text).split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildSkillCardSvg(skill, index) {
  const tone = TONE_MAP[skill.accent] || TONE_MAP.lavender;
  const num = String(index + 1).padStart(2, '0');
  const titleLines = wrapLines(skill.title, 15);
  const descLines = wrapLines(skill.description, 26);
  const iconSvg = ICON_PATHS[skill.icon] || ICON_PATHS.spark;

  const titleStartY = 435 - (titleLines.length - 1) * 28;
  const descStartY = titleStartY + titleLines.length * 52 + 24;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="55%" stop-color="${tone.tint}" />
      <stop offset="100%" stop-color="#FAF8F5" />
    </linearGradient>
    <radialGradient id="orb1" cx="0.82" cy="0.16" r="0.58">
      <stop offset="0%" stop-color="${tone.c1}" stop-opacity="0.72" />
      <stop offset="55%" stop-color="${tone.c2}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${tone.c1}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="orb2" cx="0.18" cy="0.86" r="0.52">
      <stop offset="0%" stop-color="${tone.c2}" stop-opacity="0.62" />
      <stop offset="100%" stop-color="${tone.c2}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82" />
      <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="600" height="760" rx="44" fill="url(#bg)" />
  <rect width="600" height="760" rx="44" fill="url(#orb1)" />
  <rect width="600" height="760" rx="44" fill="url(#orb2)" />
  <rect width="600" height="760" rx="44" fill="url(#sheen)" />

  <!-- Decorative translucent glass sphere -->
  <circle cx="480" cy="145" r="108" fill="${tone.c1}" fill-opacity="0.24" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" />
  <ellipse cx="445" cy="98" rx="38" ry="18" transform="rotate(-28 445 98)" fill="#FFFFFF" fill-opacity="0.68" />

  <!-- Skill index -->
  <text x="58" y="88" font-family="Plus Jakarta Sans, system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#6C7282">${num} / 05</text>

  <!-- Glossy icon badge -->
  <rect x="56" y="138" width="96" height="96" rx="26" fill="#FFFFFF" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="2.5" />
  <rect x="56" y="138" width="96" height="96" rx="26" fill="${tone.c1}" fill-opacity="0.2" />
  <g transform="translate(82 164) scale(1.85)" fill="none" stroke="#1E2028" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
    ${iconSvg}
  </g>

  <!-- Skill title -->
  ${titleLines
    .map(
      (line, i) =>
        `<text x="58" y="${titleStartY + i * 54}" font-family="Plus Jakarta Sans, system-ui, -apple-system, sans-serif" font-size="46" font-weight="800" letter-spacing="-1.5" fill="#1E2028">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Divider -->
  <rect x="58" y="${descStartY - 34}" width="64" height="5" rx="2.5" fill="${tone.c1}" />

  <!-- Skill description -->
  ${descLines
    .map(
      (line, i) =>
        `<text x="58" y="${descStartY + i * 38}" font-family="Plus Jakarta Sans, system-ui, -apple-system, sans-serif" font-size="26" font-weight="500" fill="#4E5363">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Subtle outer glass border -->
  <rect x="2" y="2" width="596" height="756" rx="42" fill="none" stroke="#FFFFFF" stroke-opacity="0.92" stroke-width="4" />
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function Skills() {
  const [headerRef, headerVisible] = useReveal();

  const carouselItems = useMemo(
    () =>
      skillsData.items.map((skill, index) => ({
        src: buildSkillCardSvg(skill, index),
        alt: `${skill.title} — ${skill.description}`,
        title: skill.title,
        subtitle: skill.description,
      })),
    []
  );

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header skills-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-eyebrow">{skillsData.eyebrow}</span>
          <h2 id="skills-heading" className="section-title">
            {skillsData.heading}
          </h2>
          <p className="skills-hint">Drag, swipe, or click any card to explore</p>
        </div>
      </div>

      <div className="skills-carousel-wrap">
        <FlexCarousel
          items={carouselItems}
          preset="liquid"
          intro="rise"
          fit="portrait"
          cardHeight={0.62}
          gap={20}
          radius={26}
          squeeze={0.18}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
    </section>
  );
}
