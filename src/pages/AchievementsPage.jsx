import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import { siteData } from '../data/site-data';
import './AchievementsPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function AchievementsPage() {
  const prefersReduced = useReducedMotion();

  const timelineItems = useMemo(() => {
    const items = [];

    siteData.certifications.forEach((cert) => {
      items.push({
        id: cert.id,
        type: 'Certification',
        date: cert.date || 'Date not listed',
        title: cert.title,
        org: cert.issuer,
        detail: cert.domain,
        fileUrl: cert.fileUrl || '',
        fileName: cert.fileName || '',
      });
    });

    // Order education most recent first (BCA -> Junior College -> Schooling)
    [...siteData.education].reverse().forEach((edu) => {
      const highlightText = Array.isArray(edu.highlights)
        ? edu.highlights.map((h) => `${h.label}: ${h.value}`).join(' · ')
        : '';
      items.push({
        id: edu.id,
        type: edu.stage,
        date: edu.period || edu.status || 'Date not listed',
        title: edu.qualification,
        org: edu.institution,
        detail: highlightText,
        fileUrl: '',
        fileName: '',
      });
    });

    return items;
  }, []);

  const hasSeparateAwards =
    Array.isArray(siteData.achievements) && siteData.achievements.length > 0;

  return (
    <PageShell
      title="Achievements"
      description="Verified certifications and academic milestones of Mrunal Bhavsar."
      heading="Achievements"
      subtitle="A chronological timeline of verified certifications and academic milestones already documented on this portfolio."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Achievements' },
      ]}
    >
      <div className="ach-shell">
        {timelineItems.length === 0 ? (
          <div className="ach-empty">
            <h2 className="ach-empty-title">No milestones listed yet</h2>
            <p className="ach-empty-copy">
              Verified certifications and milestones will appear here once added to <code>src/data/site-data.js</code>.
            </p>
          </div>
        ) : (
          <ol className="ach-timeline">
            {timelineItems.map((item, index) => (
              <motion.li
                key={item.id}
                className="ach-entry grid-12"
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: EASE_OUT,
                }}
              >
                <div className="ach-entry-rail">
                  <span className="ach-node" aria-hidden="true" />
                  <span className="ach-date">{item.date}</span>
                </div>

                <article className="ach-card">
                  <div className="ach-card-top">
                    <span className="ach-type">{item.type}</span>
                    <span className="ach-org">{item.org}</span>
                  </div>
                  <h2 className="ach-title">{item.title}</h2>
                  {item.detail && <p className="ach-detail">{item.detail}</p>}
                  {item.fileUrl && (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ach-cert-link"
                    >
                      View certificate PDF <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              </motion.li>
            ))}
          </ol>
        )}

        {!hasSeparateAwards && (
          <section className="ach-note-box" aria-label="Additional awards status">
            <h2 className="ach-note-title">Additional awards &amp; recognition</h2>
            <p className="ach-note-copy">
              No separate competition awards, honors, or speaking milestones are listed yet in <code>src/data/site-data.js</code>.
            </p>
          </section>
        )}
      </div>

      <nav className="page-related" aria-label="Related pages">
        <span className="page-related-label">Explore next</span>
        <div className="page-related-links">
          <Link to="/now" className="page-related-link">Now →</Link>
          <Link to="/projects" className="page-related-link">Projects →</Link>
          <Link to="/uses" className="page-related-link">Uses →</Link>
        </div>
      </nav>
    </PageShell>
  );
}
