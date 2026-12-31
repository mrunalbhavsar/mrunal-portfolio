import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';
import {
  JOURNAL_CATEGORIES,
  estimateReadingTime,
  journalPosts,
} from '../data/journal';
import './JournalPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function JournalPage() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isReady, setIsReady] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsReady(true), 140);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return journalPosts;
    return journalPosts.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageShell
      title="Journal"
      description="Reading-focused notes, process logs, and learning reflections by Mrunal Bhavsar."
      heading="Journal"
      subtitle="Typography-first notes on frontend development, interface craft, and building for the web."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Journal' },
      ]}
    >
      <div className="journal-layout grid-12">
        <aside className="journal-rail" aria-label="Filter journal by category">
          <h2 className="journal-rail-title">Categories</h2>
          <div className="journal-category-list" role="group" aria-label="Journal categories">
            {JOURNAL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`journal-category-btn${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="journal-rail-meta" aria-live="polite">
            {filteredPosts.length}{' '}
            {filteredPosts.length === 1 ? 'entry' : 'entries'}
          </p>
        </aside>

        <div className="journal-stream">
          {!isReady ? (
            <div className="journal-skeleton" aria-busy="true" aria-label="Loading journal entries">
              {[0, 1].map((item) => (
                <div key={item} className="journal-skeleton-item">
                  <div className="skeleton-line skeleton-line--short skeleton-shimmer" />
                  <div className="skeleton-line skeleton-line--title skeleton-shimmer" />
                  <div className="skeleton-line skeleton-shimmer" />
                </div>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <motion.section
              className="journal-empty"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <h2 className="journal-empty-title">No published entries yet</h2>
              <p className="journal-empty-copy">
                The journal system is ready, and no real articles have been published yet. Add entries using the template structure in <code>src/data/journal.js</code>.
              </p>
              <div className="journal-empty-actions">
                {activeCategory !== 'All' && (
                  <ActionButton
                    type="button"
                    variant="secondary"
                    className="journal-action-btn"
                    onClick={() => setActiveCategory('All')}
                  >
                    View all categories
                  </ActionButton>
                )}
                <Link to="/projects" className="journal-text-link">
                  Explore projects <span aria-hidden="true">→</span>
                </Link>
                <Link to="/lab" className="journal-text-link">
                  Visit the lab <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.section>
          ) : (
            <ol className="journal-list">
              {filteredPosts.map((post, index) => {
                const readingTime =
                  post.readingTimeMinutes || estimateReadingTime(post.content || post.excerpt);
                return (
                  <motion.li
                    key={post.slug}
                    className="journal-item"
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.06, 0.24),
                      ease: EASE_OUT,
                    }}
                  >
                    <article className="journal-article">
                      <div className="journal-article-meta">
                        <span>{post.category}</span>
                        <span aria-hidden="true">/</span>
                        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                        <span aria-hidden="true">/</span>
                        <span>{readingTime} min read</span>
                      </div>
                      <h2 className="journal-article-title">{post.title}</h2>
                      <p className="journal-article-excerpt">{post.excerpt}</p>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </PageShell>
  );
}
