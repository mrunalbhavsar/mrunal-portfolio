import { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { projectsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SpotlightCard from './SpotlightCard';
import ActionButton from './ui/ActionButton';
import './Projects.css';

const SPOTLIGHT_COLORS = {
  lavender: '#b99aff',
  sky: '#82d5f4',
  pink: '#ff9fcb',
};

function ArrowRightIcon() {
  return (
    <svg
      className="project-card-arrow"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function ProjectDetailModal({ project, onClose }) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const spotlightColor = SPOTLIGHT_COLORS[project.accent] || SPOTLIGHT_COLORS.lavender;
  const hasLinks = Boolean(project.liveDemoUrl || project.viewProjectUrl);

  useEffect(() => {
    document.body.classList.add('no-scroll');
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusables = getFocusableElements(panelRef.current);
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="project-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={`project-modal-panel project-modal-panel--${project.accent}`}
        style={{ '--project-accent': spotlightColor }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <div className="project-modal-header">
          <div className="project-modal-meta">
            <span className="project-modal-index">{project.index}</span>
            <span className="project-modal-dot" aria-hidden="true">
              ·
            </span>
            <span className="project-modal-category">{project.category}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon />
          </button>
        </div>

        <h3 id={titleId} className="project-modal-title">
          {project.title}
        </h3>

        <p id={descId} className="project-modal-description">
          {project.description}
        </p>

        <div className="project-modal-footer">
          {hasLinks ? (
            <div className="project-modal-links">
              {project.liveDemoUrl && (
                <ActionButton
                  as="a"
                  variant="primary"
                  href={project.liveDemoUrl}
                  className="btn btn-primary project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </ActionButton>
              )}
              {project.viewProjectUrl && (
                <ActionButton
                  as="a"
                  variant="secondary"
                  href={project.viewProjectUrl}
                  className="btn btn-secondary project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </ActionButton>
              )}
            </div>
          ) : (
            <p className="project-modal-status">Live preview link coming soon.</p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

const ProjectCard = memo(function ProjectCard({ project, index, isVisible, onOpen }) {
  const triggerRef = useRef(null);
  const spotlightColor = SPOTLIGHT_COLORS[project.accent] || SPOTLIGHT_COLORS.lavender;
  const hasLinks = Boolean(project.liveDemoUrl || project.viewProjectUrl);

  const handleCardClick = useCallback(
    (event) => {
      if (event.target.closest('a, button')) return;
      onOpen(project, triggerRef.current);
    },
    [onOpen, project]
  );

  return (
    <SpotlightCard
      className={`project-card project-card--${project.accent}${isVisible ? ' is-materialized' : ''}`}
      theme="light"
      spotlightColor={spotlightColor}
      borderGlow={0.75}
      intensity={0.22}
      spotlightSize={260}
      style={{
        '--project-accent': spotlightColor,
        '--project-delay': `${index * 90}ms`,
      }}
      onClick={handleCardClick}
    >
      <article className="project-card-body">
        <div className="project-card-meta">
          <span className="project-card-index">{project.index}</span>
          <span className="project-card-dot" aria-hidden="true">
            ·
          </span>
          <span className="project-card-category">{project.category}</span>
        </div>

        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>

        <div className="project-card-footer">
          <button
            ref={triggerRef}
            type="button"
            className="project-card-trigger"
            aria-haspopup="dialog"
            aria-label={`View details for ${project.title}`}
            onClick={() => onOpen(project, triggerRef.current)}
          >
            <span>View details</span>
            <ArrowRightIcon />
          </button>

          {hasLinks && (
            <div className="project-card-links">
              {project.liveDemoUrl && (
                <ActionButton
                  as="a"
                  variant="primary"
                  href={project.liveDemoUrl}
                  className="btn btn-primary project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </ActionButton>
              )}
              {project.viewProjectUrl && (
                <ActionButton
                  as="a"
                  variant="secondary"
                  href={project.viewProjectUrl}
                  className="btn btn-secondary project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </ActionButton>
              )}
            </div>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
});

function Projects() {
  const [headerRef, headerVisible] = useReveal();
  const listRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [listVisible, setListVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setListVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setListVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleOpenProject = useCallback((project, triggerEl) => {
    lastTriggerRef.current = triggerEl || null;
    setActiveProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <section id="work" className="section projects-section" aria-labelledby="work-heading">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header projects-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <h2 id="work-heading" className="section-title">
            {projectsData.heading}
          </h2>
        </div>

        <div ref={listRef} className="projects-grid">
          {projectsData.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={listVisible}
              onOpen={handleOpenProject}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectDetailModal project={activeProject} onClose={handleCloseModal} />
      )}
    </section>
  );
}

export default memo(Projects);
