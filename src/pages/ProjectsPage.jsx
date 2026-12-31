import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import SpotlightCard from '../components/SpotlightCard';
import ActionButton from '../components/ui/ActionButton';
import { siteData } from '../data/site-data';
import './ProjectsPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function ProjectsPage() {
  const prefersReduced = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isReady, setIsReady] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsReady(true), 140);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const projects = siteData.projects;

  const filterOptions = useMemo(() => {
    const categories = new Set();
    const techItems = new Set();
    projects.forEach((project) => {
      if (project.category) categories.add(project.category);
      if (Array.isArray(project.tech)) {
        project.tech.forEach((item) => {
          if (item) techItems.add(item);
        });
      }
    });
    return ['All', ...Array.from(categories), ...Array.from(techItems)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        project.category === selectedFilter ||
        (Array.isArray(project.tech) && project.tech.includes(selectedFilter));

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.category,
        project.description,
        ...(Array.isArray(project.tech) ? project.tech : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [projects, selectedFilter, searchQuery]);

  const hasActiveFilters = selectedFilter !== 'All' || searchQuery.trim().length > 0;

  const clearFilters = () => {
    setSelectedFilter('All');
    setSearchQuery('');
  };

  return (
    <PageShell
      title="Projects"
      description="Editorial archive of web design and frontend development projects by Mrunal Bhavsar."
      heading="Projects"
      subtitle="An editorial archive of selected web design, frontend development, and interactive builds."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Projects' },
      ]}
    >
      <div className="projects-archive">
        <div className="projects-controls grid-12" role="region" aria-label="Filter projects">
          <div className="projects-search-wrap">
            <label htmlFor="projects-search" className="projects-control-label">
              Search archive
            </label>
            <input
              id="projects-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by title, category, or keyword"
              className="projects-search-input"
              autoComplete="off"
            />
          </div>

          <div className="projects-filters-wrap">
            <span className="projects-control-label" id="projects-filter-label">
              Category &amp; tech
            </span>
            <div
              className="projects-filter-list"
              role="group"
              aria-labelledby="projects-filter-label"
            >
              {filterOptions.map((option) => {
                const isActive = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    className={`projects-filter-btn${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedFilter(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="projects-status-bar">
          <p className="projects-count" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="projects-reset-link"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        {!isReady ? (
          <div className="projects-skeleton-list" aria-busy="true" aria-label="Loading projects">
            {[0, 1, 2].map((item) => (
              <div key={item} className="projects-skeleton-row grid-12">
                <div className="projects-skeleton-media skeleton-shimmer" />
                <div className="projects-skeleton-copy">
                  <div className="skeleton-line skeleton-line--short skeleton-shimmer" />
                  <div className="skeleton-line skeleton-line--title skeleton-shimmer" />
                  <div className="skeleton-line skeleton-shimmer" />
                  <div className="skeleton-line skeleton-line--mid skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <motion.div
            className="projects-empty glass-surface"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <h2 className="projects-empty-title">No matching projects</h2>
            <p className="projects-empty-copy">
              No archive entries match your current filter or search query. Clear the filters to view all projects.
            </p>
            <ActionButton
              type="button"
              variant="secondary"
              className="projects-empty-btn"
              onClick={clearFilters}
            >
              Reset archive filters
            </ActionButton>
          </motion.div>
        ) : (
          <div className="projects-list">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className="projects-row-motion"
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(index * 0.07, 0.28),
                  ease: EASE_OUT,
                }}
              >
                <SpotlightCard
                  theme="light"
                  spotlightColor="rgba(124, 92, 230, 0.16)"
                  borderGlow={0.5}
                  intensity={0.22}
                  spotlightSize={280}
                  className="projects-row-card"
                >
                  <Link
                    to={`/projects/${project.id}`}
                    className="projects-row grid-12"
                    aria-label={`Read case study for ${project.title}`}
                  >
                    <div className="projects-row-media">
                      <div className="projects-media-frame">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="projects-media-img"
                            loading={index === 0 ? 'eager' : 'lazy'}
                          />
                        ) : (
                          <div className="projects-media-placeholder" aria-hidden="true">
                            <span className="projects-media-grid" />
                            <span className="projects-media-num">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="projects-media-label">
                              {project.experimental ? 'Interactive 3D' : project.category}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="projects-row-content">
                      <div className="projects-row-meta">
                        <span className="projects-row-index">{project.index}</span>
                        <span className="projects-row-divider" aria-hidden="true">/</span>
                        <span className="projects-row-category">{project.category}</span>
                      </div>

                      <h2 className="projects-row-title">{project.title}</h2>
                      <p className="projects-row-desc">{project.description}</p>

                      <div className="projects-row-footer">
                        <div className="projects-row-tech">
                          {Array.isArray(project.tech) && project.tech.length > 0 ? (
                            project.tech.map((item) => (
                              <span key={item} className="projects-tech-item">
                                {item}
                              </span>
                            ))
                          ) : (
                            <span className="projects-tech-empty">Case study details inside</span>
                          )}
                        </div>

                        <span className="projects-row-cta">
                          View case study
                          <span className="projects-row-arrow" aria-hidden="true">→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
