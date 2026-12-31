import { memo, useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import ReadingMorphCard from './ui/ReadingMorphCard';
import { siteData } from '../data/site-data';
import { useReveal } from '../hooks/useReveal';
import './ExploreShowcase.css';

// Transparent architectural SVG marks matching the 60-30-10 light Frost Slate + Iris theme
// (no dark background rect, so LiquidDrag renders them cleanly without a box-in-box seam)
function makeSceneArt(ink, accent, motif) {
  let shapes = '';
  if (motif === 'archive') {
    shapes = `
      <rect x="118" y="96" width="236" height="148" rx="26" fill="${accent}" fill-opacity="0.14" stroke="${ink}" stroke-opacity="0.22" stroke-width="3"/>
      <rect x="382" y="96" width="236" height="148" rx="26" fill="#ffffff" fill-opacity="0.72" stroke="${ink}" stroke-opacity="0.18" stroke-width="3"/>
      <rect x="118" y="274" width="500" height="154" rx="26" fill="#ffffff" fill-opacity="0.62" stroke="${ink}" stroke-opacity="0.16" stroke-width="3"/>
      <circle cx="176" cy="148" r="14" fill="${accent}"/>
      <line x1="208" y1="148" x2="310" y2="148" stroke="${ink}" stroke-opacity="0.4" stroke-width="7" stroke-linecap="round"/>
      <line x1="164" y1="336" x2="368" y2="336" stroke="${ink}" stroke-opacity="0.26" stroke-width="9" stroke-linecap="round"/>
      <line x1="164" y1="376" x2="292" y2="376" stroke="${accent}" stroke-opacity="0.55" stroke-width="7" stroke-linecap="round"/>
    `;
  } else if (motif === 'orbit') {
    shapes = `
      <circle cx="380" cy="260" r="158" fill="none" stroke="${ink}" stroke-opacity="0.14" stroke-width="2.5"/>
      <ellipse cx="380" cy="260" rx="224" ry="72" transform="rotate(-16 380 260)" fill="none" stroke="${accent}" stroke-width="5"/>
      <ellipse cx="380" cy="260" rx="188" ry="60" transform="rotate(22 380 260)" fill="none" stroke="${ink}" stroke-opacity="0.34" stroke-width="3.5"/>
      <circle cx="380" cy="260" r="52" fill="${accent}" fill-opacity="0.88"/>
      <circle cx="534" cy="202" r="14" fill="${ink}"/>
    `;
  } else if (motif === 'journal') {
    shapes = `
      <rect x="176" y="96" width="408" height="330" rx="30" fill="#ffffff" fill-opacity="0.78" stroke="${ink}" stroke-opacity="0.18" stroke-width="3"/>
      <line x1="234" y1="176" x2="462" y2="176" stroke="${accent}" stroke-width="11" stroke-linecap="round"/>
      <line x1="234" y1="234" x2="520" y2="234" stroke="${ink}" stroke-opacity="0.28" stroke-width="8" stroke-linecap="round"/>
      <line x1="234" y1="280" x2="482" y2="280" stroke="${ink}" stroke-opacity="0.2" stroke-width="8" stroke-linecap="round"/>
      <line x1="234" y1="326" x2="408" y2="326" stroke="${ink}" stroke-opacity="0.16" stroke-width="8" stroke-linecap="round"/>
    `;
  } else if (motif === 'pulse') {
    shapes = `
      <circle cx="380" cy="260" r="154" fill="${accent}" fill-opacity="0.1"/>
      <circle cx="380" cy="260" r="96" fill="#ffffff" fill-opacity="0.62" stroke="${ink}" stroke-opacity="0.14" stroke-width="2.5"/>
      <path d="M126 260 H252 L296 150 L368 370 L428 208 L474 260 H634" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  } else if (motif === 'layers') {
    shapes = `
      <polygon points="380,104 576,192 380,280 184,192" fill="#ffffff" fill-opacity="0.86" stroke="${ink}" stroke-opacity="0.22" stroke-width="3"/>
      <polygon points="380,180 576,268 380,356 184,268" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-opacity="0.55" stroke-width="3"/>
      <polygon points="380,256 576,344 380,432 184,344" fill="${ink}" fill-opacity="0.08" stroke="${ink}" stroke-opacity="0.2" stroke-width="3"/>
    `;
  } else if (motif === 'timeline') {
    shapes = `
      <line x1="146" y1="264" x2="614" y2="264" stroke="${ink}" stroke-opacity="0.24" stroke-width="4" stroke-linecap="round"/>
      <circle cx="216" cy="264" r="28" fill="#ffffff" stroke="${ink}" stroke-opacity="0.45" stroke-width="7"/>
      <circle cx="380" cy="264" r="38" fill="${accent}" stroke="#ffffff" stroke-width="8"/>
      <circle cx="544" cy="264" r="28" fill="#ffffff" stroke="${ink}" stroke-opacity="0.3" stroke-width="7"/>
    `;
  } else {
    shapes = `
      <rect x="166" y="114" width="194" height="150" rx="28" fill="${accent}" fill-opacity="0.82"/>
      <circle cx="516" cy="188" r="78" fill="#ffffff" fill-opacity="0.82" stroke="${ink}" stroke-opacity="0.2" stroke-width="3"/>
      <rect x="192" y="302" width="376" height="106" rx="53" fill="#ffffff" fill-opacity="0.78" stroke="${ink}" stroke-opacity="0.18" stroke-width="3"/>
      <circle cx="284" cy="355" r="24" fill="${accent}"/>
      <circle cx="380" cy="355" r="24" fill="${ink}" fill-opacity="0.22"/>
      <circle cx="476" cy="355" r="24" fill="${accent}" fill-opacity="0.45"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 520" width="760" height="520">${shapes}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function ExploreShowcase() {
  const navigate = useNavigate();
  const [headerRef, headerVisible] = useReveal();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const liveProjectsCount = siteData.projects.filter((p) => Boolean(p.liveDemoUrl)).length;
  const totalProjects = siteData.projects.length;

  const cards = useMemo(
    () => [
      {
        title: 'Projects',
        subtitle: '01 / 07 · Archive',
        to: '/projects',
        background: '#edf1f8',
        image: makeSceneArt('#1b2234', '#5f46e0', 'archive'),
        actionLabel: 'Open Projects',
        synopsis:
          'Searchable archive and case studies for Resume Website, Answer.ai, and 3D Website with live demos.',
        stats: [
          { value: String(totalProjects), label: 'Projects' },
          { value: String(liveProjectsCount), label: 'Live Demos' },
          { value: 'Filter', label: 'Search' },
          { value: 'Case', label: 'Studies', restOnly: true },
        ],
      },
      {
        title: 'Lab',
        subtitle: '02 / 07 · Prototypes',
        to: '/lab',
        background: '#e6ecf6',
        image: makeSceneArt('#1b2234', '#5f46e0', 'orbit'),
        actionLabel: 'Open Lab',
        synopsis:
          'Interactive prototypes with status tags and tilt cards, featuring the live 3D Website experiment.',
        stats: [
          { value: '1', label: 'Prototype' },
          { value: '3D', label: 'Interactive' },
          { value: 'Live', label: 'Demo' },
          { value: 'Tilt', label: 'Motion', restOnly: true },
        ],
      },
      {
        title: 'Journal',
        subtitle: '03 / 07 · Writing',
        to: '/journal',
        background: '#f1f3f8',
        image: makeSceneArt('#1b2234', '#5f46e0', 'journal'),
        actionLabel: 'Open Journal',
        synopsis:
          'Typography-first reading space with category filters, reading time, and a clean entry template.',
        stats: [
          { value: '0', label: 'Published' },
          { value: '3', label: 'Categories' },
          { value: 'Ready', label: 'System' },
          { value: 'Clean', label: 'Measure', restOnly: true },
        ],
      },
      {
        title: 'Now',
        subtitle: '04 / 07 · Live Status',
        to: '/now',
        background: '#e8eef7',
        image: makeSceneArt('#1b2234', '#5f46e0', 'pulse'),
        actionLabel: 'Open Now',
        synopsis:
          'Current focus, active builds, BCA studies at IMRD College Shirpur, and areas of exploration.',
        stats: [
          { value: '9.82', label: 'CGPA' },
          { value: '2nd', label: 'Year BCA' },
          { value: String(totalProjects), label: 'Active' },
          { value: '2026', label: 'Updated', restOnly: true },
        ],
      },
      {
        title: 'Uses',
        subtitle: '05 / 07 · Tech Stack',
        to: '/uses',
        background: '#eef2f7',
        image: makeSceneArt('#1b2234', '#5f46e0', 'layers'),
        actionLabel: 'Open Uses',
        synopsis:
          'Searchable directory of every verified package in this repo: React 19, Router 7, Vite 6, and Motion.',
        stats: [
          { value: '9', label: 'Packages' },
          { value: 'React 19', label: 'Core UI' },
          { value: 'Vite 6', label: 'Bundler' },
          { value: 'Verified', label: 'Stack', restOnly: true },
        ],
      },
      {
        title: 'Achievements',
        subtitle: '06 / 07 · Timeline',
        to: '/achievements',
        background: '#e9eef6',
        image: makeSceneArt('#1b2234', '#5f46e0', 'timeline'),
        actionLabel: 'Open Timeline',
        synopsis:
          'Chronological timeline of verified milestones: Infosys Internship Certificate and academic records.',
        stats: [
          { value: '1', label: 'Certificate' },
          { value: '9.82', label: 'FY CGPA' },
          { value: '82.2%', label: '10th Grade' },
          { value: '79.0%', label: '12th Grade', restOnly: true },
        ],
      },
      {
        title: 'Playground',
        subtitle: '07 / 07 · Mini-Apps',
        to: '/playground',
        background: '#e3eaf5',
        image: makeSceneArt('#1b2234', '#5f46e0', 'playground'),
        actionLabel: 'Open Playground',
        synopsis:
          'Three live browser tools: Palette Generator, Word Counter, and Particle Canvas with PNG export.',
        stats: [
          { value: '3', label: 'Mini-Apps' },
          { value: '0', label: 'APIs' },
          { value: 'PNG', label: 'Export' },
          { value: 'Live', label: 'Controls', restOnly: true },
        ],
      },
    ],
    [liveProjectsCount, totalProjects]
  );

  const handleAction = useCallback(
    (item) => {
      if (item?.to) navigate(item.to);
    },
    [navigate]
  );

  return (
    <section
      id="explore"
      className="section explore-section"
      aria-labelledby="explore-heading"
    >
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header explore-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <h2 id="explore-heading" className="section-title">
            Explore Everything
          </h2>
          <p className="section-subtitle">
            Drag anywhere on the card for liquid glass transitions. Hover or tap to morph open details.
          </p>
        </div>

        {/* No scale animation on parent so ReadingMorphCard measures exact 1:1 pixel geometry */}
        <motion.div
          className="explore-card-stage"
          initial={prefersReduced ? false : { opacity: 0.72, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <ReadingMorphCard
            items={cards}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            onAction={handleAction}
            width="min(100%, 720px)"
            height="clamp(456px, 58svh, 520px)"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default memo(ExploreShowcase);
