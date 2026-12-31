import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import { siteData } from '../data/site-data';
import './NowPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];
const LAST_UPDATED = '2026-12-30';

export default function NowPage() {
  const prefersReduced = useReducedMotion();
  const bca = siteData.education.find((item) => item.id === 'bca');
  const firstYearHighlight = bca?.highlights?.find((h) => h.label === 'First Year');
  const cgpaMatch = firstYearHighlight?.value?.match(/([\d.]+)/);
  const cgpaValue = cgpaMatch ? Number.parseFloat(cgpaMatch[1]) : null;
  const cgpaPercent = cgpaValue !== null ? Math.min(100, (cgpaValue / 10) * 100) : null;

  const experimentalCount = siteData.projects.filter((p) => p.experimental).length;

  return (
    <PageShell
      title="Now"
      description="Current focus, studies, and ongoing work by Mrunal Bhavsar."
      heading="Now"
      subtitle="A living snapshot of what I am building, studying, and exploring right now."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Now' },
      ]}
    >
      <div className="now-layout grid-12">
        <aside className="now-rail" aria-label="Status summary and navigation">
          <div className="now-meta-card">
            <span className="now-meta-label">Last updated</span>
            <time dateTime={LAST_UPDATED} className="now-meta-date">
              {LAST_UPDATED}
            </time>
            <p className="now-meta-note">
              All entries on this page reflect verified data from <code>src/data/site-data.js</code>.
            </p>
          </div>

          <nav className="now-jump" aria-label="Sections on this page">
            <a href="#now-building" className="now-jump-link">Currently Building</a>
            <a href="#now-learning" className="now-jump-link">Learning</a>
            <a href="#now-exploring" className="now-jump-link">Exploring</a>
            <a href="#now-goals" className="now-jump-link">Goals</a>
          </nav>

          <div className="now-quick-links">
            <Link to="/projects" className="now-cta-link">
              View projects <span aria-hidden="true">→</span>
            </Link>
            <Link to="/lab" className="now-cta-link">
              Visit the lab ({experimentalCount}) <span aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>

        <div className="now-stream">
          <motion.section
            id="now-building"
            className="now-band"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
          >
            <h2 className="now-band-title">Currently Building</h2>
            <p className="now-band-desc">
              Active portfolio entries currently catalogued in the project archive and lab.
            </p>
            <ul className="now-project-list">
              {siteData.projects.map((project) => (
                <li key={project.id} className="now-project-item">
                  <Link
                    to={`/projects/${project.id}`}
                    className="now-project-link"
                  >
                    <span className="now-project-main">
                      <span className="now-project-title">{project.title}</span>
                      <span className="now-project-cat">{project.category}</span>
                    </span>
                    <span className="now-project-action">
                      {project.status || 'View'} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            id="now-learning"
            className="now-band"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT }}
          >
            <h2 className="now-band-title">Learning</h2>
            {bca ? (
              <div className="now-learning-card">
                <div className="now-learning-head">
                  <div>
                    <h3 className="now-learning-title">{bca.qualification}</h3>
                    <p className="now-learning-sub">{bca.institution}</p>
                  </div>
                  <span className="now-status-text">{bca.status}</span>
                </div>

                {cgpaPercent !== null && (
                  <div className="now-progress-block">
                    <div className="now-progress-head">
                      <span className="now-progress-label">First Year CGPA</span>
                      <span className="now-progress-value">{cgpaValue.toFixed(2)} / 10</span>
                    </div>
                    <div
                      className="now-progress-track"
                      role="progressbar"
                      aria-valuenow={cgpaValue}
                      aria-valuemin={0}
                      aria-valuemax={10}
                      aria-label={`First Year CGPA ${cgpaValue} out of 10`}
                    >
                      <motion.div
                        className="now-progress-fill"
                        initial={prefersReduced ? { scaleX: cgpaPercent / 100 } : { scaleX: 0 }}
                        whileInView={{ scaleX: cgpaPercent / 100 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: EASE_OUT }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="now-empty-text">No active study entry listed yet.</p>
            )}
          </motion.section>

          <motion.section
            id="now-exploring"
            className="now-band"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT }}
          >
            <h2 className="now-band-title">Exploring</h2>
            <p className="now-band-desc">
              Core focus areas drawn from the portfolio profile.
            </p>
            <ul className="now-interests-list">
              {siteData.owner.interests.map((interest) => (
                <li key={interest} className="now-interest-item">
                  {interest}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            id="now-goals"
            className="now-band"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.1, ease: EASE_OUT }}
          >
            <h2 className="now-band-title">Goals</h2>
            <p className="now-empty-text">
              No specific milestones or dated goals are listed yet. Once added to <code>src/data/site-data.js</code>, they will appear here with real progress indicators.
            </p>
          </motion.section>
        </div>
      </div>

      <nav className="page-related" aria-label="Related pages">
        <span className="page-related-label">Explore next</span>
        <div className="page-related-links">
          <Link to="/projects" className="page-related-link">Projects →</Link>
          <Link to="/lab" className="page-related-link">Lab →</Link>
          <Link to="/journal" className="page-related-link">Journal →</Link>
        </div>
      </nav>
    </PageShell>
  );
}
