import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';
import { siteData } from '../data/site-data';
import './ProjectDetailPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const prefersReduced = useReducedMotion();
  const [isReady, setIsReady] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsReady(true);
      return undefined;
    }
    setIsReady(false);
    const timer = window.setTimeout(() => setIsReady(true), 120);
    return () => window.clearTimeout(timer);
  }, [slug, prefersReduced]);

  const projectIndex = siteData.projects.findIndex((item) => item.id === slug);
  const project = projectIndex >= 0 ? siteData.projects[projectIndex] : null;

  if (!project) {
    return (
      <PageShell
        title="Project Not Found"
        description="The requested project case study could not be found."
        heading="Project not found"
        subtitle={`No project matches "${slug}".`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: slug || 'Unknown' },
        ]}
      >
        <div className="case-not-found">
          <ActionButton as={Link} to="/projects" variant="secondary" className="btn btn-secondary">
            Back to Projects
          </ActionButton>
        </div>
      </PageShell>
    );
  }

  const nextProject =
    siteData.projects[(projectIndex + 1) % siteData.projects.length];

  const hasTech = Array.isArray(project.tech) && project.tech.length > 0;
  const hasLiveLink = Boolean(project.liveDemoUrl);
  const hasProjectLink = Boolean(project.viewProjectUrl);

  return (
    <PageShell
      title={project.title}
      description={project.description}
      heading={project.title}
      subtitle={project.category}
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Projects', to: '/projects' },
        { label: project.title },
      ]}
    >
      {!isReady ? (
        <div className="case-skeleton" aria-busy="true" aria-label="Loading case study">
          <div className="case-skeleton-hero skeleton-shimmer" />
          <div className="case-skeleton-grid grid-12">
            <div className="case-skeleton-block skeleton-shimmer" />
            <div className="case-skeleton-block skeleton-shimmer" />
          </div>
        </div>
      ) : (
        <article className="case-study">
          <motion.figure
            className="case-hero-media"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="case-hero-img"
              />
            ) : (
              <div className="case-hero-placeholder" aria-hidden="true">
                <span className="case-hero-grid" />
                <span className="case-hero-index">{project.index}</span>
                <span className="case-hero-caption">
                  Preview image pending real project capture
                </span>
              </div>
            )}
          </motion.figure>

          <div className="case-sections grid-12">
            <motion.section
              className="case-main"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
            >
              <div className="case-block">
                <h2 className="case-block-heading">Problem &amp; Overview</h2>
                <p className="case-block-copy">{project.description}</p>
              </div>

              <div className="case-block">
                <h2 className="case-block-heading">The Build</h2>
                <p className="case-block-copy">
                  {project.build ||
                    `Scoped within ${project.category}. Detailed architecture notes and process milestones can be added to src/data/site-data.js once documented.`}
                </p>
              </div>
            </motion.section>

            <motion.aside
              className="case-meta"
              aria-label="Project specifications"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT }}
            >
              <div className="case-meta-row">
                <h3 className="case-meta-label">Category</h3>
                <p className="case-meta-value">{project.category}</p>
              </div>

              {project.status && (
                <div className="case-meta-row">
                  <h3 className="case-meta-label">Status</h3>
                  <p className="case-meta-value case-meta-accent">{project.status}</p>
                </div>
              )}

              <div className="case-meta-row">
                <h3 className="case-meta-label">Technology</h3>
                {hasTech ? (
                  <ul className="case-tech-list">
                    {project.tech.map((item) => (
                      <li key={item} className="case-tech-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="case-meta-muted">Not listed yet.</p>
                )}
              </div>

              <div className="case-meta-row">
                <h3 className="case-meta-label">Links</h3>
                {hasLiveLink || hasProjectLink ? (
                  <div className="case-links">
                    {hasLiveLink && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link"
                      >
                        Live demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {hasProjectLink && (
                      <a
                        href={project.viewProjectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link"
                      >
                        Source / details <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="case-meta-muted">Links will be added once published.</p>
                )}
              </div>
            </motion.aside>
          </div>

          {nextProject && nextProject.id !== project.id && (
            <nav className="case-next" aria-label="Next project">
              <Link to={`/projects/${nextProject.id}`} className="case-next-link">
                <span className="case-next-label">Next project</span>
                <span className="case-next-row">
                  <span className="case-next-title">{nextProject.title}</span>
                  <span className="case-next-arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </nav>
          )}
        </article>
      )}
    </PageShell>
  );
}
