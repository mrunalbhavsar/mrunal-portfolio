import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';
import { siteData } from '../data/site-data';
import './LabPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];
const STATUS_FILTERS = ['All', 'WIP', 'Prototype', 'Archived'];

function LabTiltCard({ entry, index, prefersReduced }) {
  const cardRef = useRef(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    canTiltRef.current =
      !prefersReduced &&
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }, [prefersReduced]);

  const handlePointerMove = useCallback((event) => {
    if (!canTiltRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 7;
    cardRef.current.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--tilt-x', '0deg');
    cardRef.current.style.setProperty('--tilt-y', '0deg');
  }, []);

  return (
    <motion.div
      className="lab-card-wrap"
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.08, 0.24),
        ease: EASE_OUT,
      }}
    >
      <Link
        ref={cardRef}
        to={`/projects/${entry.id}`}
        className="lab-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`Open experiment ${entry.title}`}
      >
        <div className="lab-card-glare" aria-hidden="true" />
        <div className="lab-card-top">
          <span className="lab-card-code">
            EXP {String(index + 1).padStart(2, '0')}
          </span>
          <span className={`lab-status-tag lab-status--${entry.status.toLowerCase()}`}>
            {entry.status}
          </span>
        </div>

        <div className="lab-card-canvas" aria-hidden="true">
          <span className="lab-canvas-ring lab-canvas-ring--outer" />
          <span className="lab-canvas-ring lab-canvas-ring--inner" />
          <span className="lab-canvas-dot" />
        </div>

        <div className="lab-card-body">
          <h2 className="lab-card-title">{entry.title}</h2>
          <p className="lab-card-category">{entry.category}</p>
          <p className="lab-card-desc">{entry.description}</p>
        </div>

        <div className="lab-card-footer">
          <span className="lab-card-source">From portfolio archive</span>
          <span className="lab-card-cta">
            Inspect <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function LabPage() {
  const prefersReduced = useReducedMotion();
  const [statusFilter, setStatusFilter] = useState('All');
  const [isReady, setIsReady] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsReady(true), 140);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const labEntries = useMemo(() => {
    return siteData.projects
      .filter((project) => project.experimental)
      .map((project) => ({
        ...project,
        status: project.status || 'Prototype',
      }));
  }, []);

  const filteredEntries = useMemo(() => {
    if (statusFilter === 'All') return labEntries;
    return labEntries.filter(
      (entry) => entry.status.toLowerCase() === statusFilter.toLowerCase()
    );
  }, [labEntries, statusFilter]);

  return (
    <PageShell
      title="Lab"
      description="Experimental interfaces, 3D studies, and prototypes by Mrunal Bhavsar."
      heading="Lab"
      subtitle="An experimental space for interactive prototypes, motion studies, and creative frontend explorations."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Lab' },
      ]}
    >
      <div className="lab-shell">
        <div className="lab-toolbar grid-12">
          <div className="lab-toolbar-note">
            <p className="lab-note-text">
              Currently displaying experiments derived from existing portfolio projects. Dedicated lab entries will appear here as they are added.
            </p>
          </div>

          <div className="lab-status-filters" role="group" aria-label="Filter experiments by status">
            {STATUS_FILTERS.map((status) => {
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  className={`lab-filter-btn${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lab-stage">
          {!isReady ? (
            <div className="lab-grid grid-12" aria-busy="true" aria-label="Loading experiments">
              <div className="lab-skeleton-card skeleton-shimmer" />
              <div className="lab-skeleton-card skeleton-shimmer" />
            </div>
          ) : filteredEntries.length === 0 ? (
            <motion.div
              className="lab-empty"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_OUT }}
            >
              <h2 className="lab-empty-title">
                No {statusFilter === 'All' ? '' : `${statusFilter} `}experiments yet
              </h2>
              <p className="lab-empty-copy">
                {statusFilter === 'All'
                  ? 'No experimental entries are listed yet. New prototypes will show up here when added to src/data/site-data.js.'
                  : `There are currently no items tagged ${statusFilter}. Switch back to All to inspect active explorations.`}
              </p>
              {statusFilter !== 'All' && (
                <ActionButton
                  type="button"
                  variant="secondary"
                  className="lab-empty-btn"
                  onClick={() => setStatusFilter('All')}
                >
                  Show all experiments
                </ActionButton>
              )}
            </motion.div>
          ) : (
            <div className="lab-grid grid-12">
              {filteredEntries.map((entry, index) => (
                <LabTiltCard
                  key={entry.id}
                  entry={entry}
                  index={index}
                  prefersReduced={prefersReduced}
                />
              ))}

              <div className="lab-slot-card" aria-label="Upcoming lab slot">
                <div className="lab-slot-inner">
                  <span className="lab-card-code">OPEN SLOT</span>
                  <h2 className="lab-slot-title">More explorations in progress</h2>
                  <p className="lab-slot-copy">
                    New standalone prototypes, shaders, and UI tests will be catalogued here as they are built.
                  </p>
                  <Link to="/projects" className="lab-slot-link">
                    Browse full project archive <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
