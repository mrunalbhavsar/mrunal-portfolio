import { memo, useMemo } from 'react';
import { skillsData } from '../data/portfolioData';
import WorksWheel from './ui/WorksWheel';
import './Skills.css';

// Additional capabilities strictly evidenced in package.json & live 3D Website project
const EXTRA_EVIDENCED_SKILLS = [
  {
    id: 'react-router',
    icon: 'layers',
    title: 'React & Routing',
    shortLabel: 'React',
    description: 'React 19 and React Router 7 multi-page architecture with lazy code-splitting.',
  },
  {
    id: 'motion-ux',
    icon: 'wave',
    title: 'Motion & Scroll',
    shortLabel: 'Motion',
    description: 'Scroll-linked reveals, Lenis smooth scrolling, and reduced-motion-safe transitions.',
  },
  {
    id: 'webgl-3d',
    icon: 'cube',
    title: 'WebGL & 3D',
    shortLabel: 'WebGL',
    description: 'Custom shader effects, ParticleRays, LiquidDrag, and interactive 3D web experiences.',
  },
];

const SHORT_LABELS = {
  frontend: 'Frontend',
  'ui-design': 'UI Design',
  'creative-thinking': 'Creativity',
  'responsive-design': 'Responsive',
  'problem-solving': 'Problem Solving',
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
  layers:
    '<polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />',
  wave: '<path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />',
  cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />',
};

const CARD_BG_TONES = [
  ['#eef1f8', '#dfe6f5'],
  ['#e8edf7', '#dce4f4'],
  ['#f1f3f8', '#e2e8f4'],
  ['#e6ecf6', '#dae3f2'],
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSkillWheelSvg(skill, index, total) {
  const [c1, c2] = CARD_BG_TONES[index % CARD_BG_TONES.length];
  const num = String(index + 1).padStart(2, '0');
  const tot = String(total).padStart(2, '0');
  const iconSvg = ICON_PATHS[skill.icon] || ICON_PATHS.spark;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="580" height="400" viewBox="0 0 580 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
      <radialGradient id="irisGlow" cx="0.88" cy="0.14" r="0.62">
        <stop offset="0%" stop-color="#5f46e0" stop-opacity="0.26" />
        <stop offset="100%" stop-color="#5f46e0" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="580" height="400" fill="url(#bg)" />
    <rect width="580" height="400" fill="url(#irisGlow)" />
    <circle cx="510" cy="70" r="130" fill="none" stroke="#5f46e0" stroke-opacity="0.14" stroke-width="2" />
    <circle cx="510" cy="70" r="82" fill="none" stroke="#1b2234" stroke-opacity="0.08" stroke-width="1.5" />

    <!-- Top index & icon badge -->
    <text x="44" y="64" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="18" font-weight="700" letter-spacing="3" fill="#525d75">${num} / ${tot}</text>
    <rect x="44" y="100" width="76" height="76" rx="22" fill="#ffffff" fill-opacity="0.9" stroke="#5f46e0" stroke-opacity="0.28" stroke-width="2" />
    <g transform="translate(66 122) scale(1.35)" fill="none" stroke="#5f46e0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      ${iconSvg}
    </g>

    <!-- Title -->
    <text x="44" y="268" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="34" font-weight="800" letter-spacing="-1" fill="#1b2234">${escapeXml(skill.title)}</text>
    <rect x="44" y="294" width="54" height="5" rx="2.5" fill="#5f46e0" />
    <text x="44" y="336" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="18" font-weight="600" fill="#434d63">Click or scroll to explore</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function Skills() {
  const wheelItems = useMemo(() => {
    const base = skillsData.items.map((item) => ({
      ...item,
      shortLabel: SHORT_LABELS[item.id] || item.title,
    }));
    const all = [...base, ...EXTRA_EVIDENCED_SKILLS];
    return all.map((skill, index) => ({
      id: skill.id,
      title: skill.title,
      shortLabel: skill.shortLabel,
      description: skill.description,
      image: buildSkillWheelSvg(skill, index, all.length),
    }));
  }, []);

  return (
    <section id="skills" className="skills-section" aria-label={skillsData.heading}>
      <WorksWheel
        items={wheelItems}
        label={skillsData.heading}
        subtitle="Keep scrolling to turn the wheel"
      />
    </section>
  );
}

export default memo(Skills);
