import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';
import './UsesPage.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

const USES_CATEGORIES = ['All', 'Stack', 'Software', 'Editor & Tools', 'Hardware'];

// Strictly evidenced in package.json of this repository.
const USES_ENTRIES = [
  {
    name: 'React',
    category: 'Stack',
    version: '^19.0.0',
    note: 'Core UI library powering all pages and interactive components.',
  },
  {
    name: 'React Router',
    category: 'Stack',
    version: '^7.18.8',
    note: 'Client-side routing across all portfolio and case-study routes.',
  },
  {
    name: 'Vite',
    category: 'Stack',
    version: '^6.1.0',
    note: 'Development server, bundler, and route-level code splitting.',
  },
  {
    name: 'Motion',
    category: 'Stack',
    version: '^15.0.3',
    note: 'Scroll-linked reveals and reduced-motion-aware transitions.',
  },
  {
    name: 'Three.js',
    category: 'Stack',
    version: '^0.188.0',
    note: 'WebGL 3D engine behind the ambient background canvas.',
  },
  {
    name: 'React Three Fiber',
    category: 'Stack',
    version: '^9.8.2',
    note: 'React renderer used to compose the Three.js scene.',
  },
  {
    name: 'Drei',
    category: 'Stack',
    version: '^10.7.9',
    note: 'Helper abstractions paired with React Three Fiber.',
  },
  {
    name: 'OGL',
    category: 'Stack',
    version: '^1.0.11',
    note: 'Lightweight WebGL utility library installed in dependencies.',
  },
  {
    name: 'Lenis',
    category: 'Stack',
    version: '^1.3.32',
    note: 'Smooth scroll controller disabled under reduced motion.',
  },
];

const EMPTY_CATEGORY_NOTES = {
  Hardware: 'No hardware details are documented in the codebase yet.',
  'Editor & Tools': 'No editor or CLI tooling preferences are documented in the codebase yet.',
  Software: 'No desktop software list is documented in the codebase yet.',
};

export default function UsesPage() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return USES_ENTRIES.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return `${item.name} ${item.category} ${item.version} ${item.note}`
        .toLowerCase()
        .includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const sectionsToRender =
    selectedCategory === 'All'
      ? ['Stack', 'Hardware', 'Editor & Tools', 'Software']
      : [selectedCategory];

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <PageShell
      title="Uses"
      description="Tools and technology stack evidenced in Mrunal Bhavsar's portfolio codebase."
      heading="Uses"
      subtitle="A verified directory of technologies evidenced in this repository. Undocumented hardware and software categories remain honestly empty."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Uses' },
      ]}
    >
      <div className="uses-shell">
        <div className="uses-controls grid-12">
          <div className="uses-search-wrap">
            <label htmlFor="uses-search" className="uses-label">
              Filter directory
            </label>
            <input
              id="uses-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search packages or notes"
              className="uses-search-input"
              autoComplete="off"
            />
          </div>

          <div className="uses-tabs-wrap">
            <span className="uses-label" id="uses-cat-label">Category</span>
            <div className="uses-tabs" role="group" aria-labelledby="uses-cat-label">
              {USES_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`uses-tab${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="uses-sections">
          {sectionsToRender.map((sectionName, idx) => {
            const rows = filteredEntries.filter((e) => e.category === sectionName);
            const hasSearch = searchQuery.trim().length > 0;
            if (hasSearch && rows.length === 0 && selectedCategory === 'All') {
              return null;
            }

            return (
              <motion.section
                key={sectionName}
                className="uses-section"
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: EASE_OUT,
                }}
              >
                <div className="uses-section-head">
                  <h2 className="uses-section-title">{sectionName}</h2>
                  <span className="uses-section-count">
                    {rows.length} {rows.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {rows.length > 0 ? (
                  <div className="uses-table-wrap">
                    <table className="uses-table">
                      <thead>
                        <tr>
                          <th scope="col">Tool</th>
                          <th scope="col">Version</th>
                          <th scope="col">Role in codebase</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row) => (
                          <tr key={row.name}>
                            <td className="uses-cell-name">{row.name}</td>
                            <td className="uses-cell-version"><code>{row.version}</code></td>
                            <td className="uses-cell-note">{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="uses-empty-box">
                    <p className="uses-empty-copy">
                      {hasSearch
                        ? `No items in ${sectionName} match "${searchQuery}".`
                        : EMPTY_CATEGORY_NOTES[sectionName] || 'No items documented yet.'}
                    </p>
                  </div>
                )}
              </motion.section>
            );
          })}

          {filteredEntries.length === 0 && searchQuery.trim().length > 0 && (
            <div className="uses-zero-state">
              <p className="uses-empty-copy">No tools match your search query.</p>
              <ActionButton
                type="button"
                variant="secondary"
                className="uses-reset-btn"
                onClick={resetFilters}
              >
                Reset search &amp; filter
              </ActionButton>
            </div>
          )}
        </div>
      </div>

      <nav className="page-related" aria-label="Related pages">
        <span className="page-related-label">Explore next</span>
        <div className="page-related-links">
          <Link to="/projects" className="page-related-link">Projects →</Link>
          <Link to="/lab" className="page-related-link">Lab →</Link>
          <Link to="/playground" className="page-related-link">Playground →</Link>
        </div>
      </nav>
    </PageShell>
  );
}
