import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { educationData } from '../data/portfolioData';
import AgentRelay from './AgentRelay';
import TechText from './TechText';
import ActionButton from './ui/ActionButton';
import './Education.css';

const ACCENT_HEX = {
  lavender: '#9b7bff',
  sky: '#46b8e8',
  pink: '#f27eb4',
  mint: '#46bfa6',
};

function ChevronIcon({ open }) {
  return (
    <svg
      className={`edu-chevron-icon${open ? ' is-open' : ''}`}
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
      <polyline points="6 9 12 15 18 9" />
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

function CertificateLightbox({ item, onClose }) {
  useEffect(() => {
    document.body.classList.add('no-scroll');
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="cert-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} Certificate`}
      onClick={onClose}
    >
      <div className="cert-lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cert-lightbox-header">
          <div>
            <p className="cert-lightbox-eyebrow">{item.institution} · {item.stage}</p>
            <h3 className="cert-lightbox-title">{item.title} Certificate</h3>
          </div>

          <div className="cert-lightbox-actions">
            <ActionButton
              as="a"
              variant="secondary"
              href={item.certificateImageUrl || item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary cert-action-btn"
            >
              Open Full Image
            </ActionButton>
            <ActionButton
              as="a"
              variant="primary"
              href={item.certificateUrl}
              download={item.certificateFileName}
              className="btn btn-primary cert-action-btn"
            >
              Download PDF
            </ActionButton>
            <button
              type="button"
              className="cert-close-btn"
              onClick={onClose}
              aria-label="Close certificate preview"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="cert-lightbox-frame-wrap">
          {item.certificateImageUrl ? (
            <img
              src={item.certificateImageUrl}
              alt={`${item.title} Certificate`}
              width={item.certificateWidth || 1920}
              height={item.certificateHeight || 1357}
              decoding="async"
              className="cert-lightbox-img"
            />
          ) : (
            <iframe
              src={`${item.certificateUrl}#view=FitH`}
              title={`${item.title} Certificate Preview`}
              className="cert-lightbox-frame"
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Education() {
  const [selectedId, setSelectedId] = useState('bca');
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const headerRef = useRef(null);
  const headerVisible = useInView(headerRef, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();

  const relayAgents = useMemo(
    () =>
      educationData.items.map((item) => ({
        id: item.id,
        name: item.stage,
        task: item.title || item.qualification,
        color: ACCENT_HEX[item.accent] || ACCENT_HEX.lavender,
      })),
    []
  );

  const activeItem =
    educationData.items.find((item) => item.id === selectedId) || educationData.items[0];
  const hasCertificate = Boolean(activeItem.certificateUrl);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    if (id !== 'infosys-internship') {
      setExpanded(false);
    }
  }, []);

  return (
    <section id="education" className="section education-section" aria-labelledby="education-heading">
      <div className="container">
        <motion.div
          ref={headerRef}
          className="section-header education-header"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={headerVisible || reduceMotion ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="education-heading" className="section-title education-focus-heading">
            <span className="sr-only">{educationData.heading}</span>
            <span className="education-tech-heading-wrap" aria-hidden="true">
              <TechText
                text={educationData.heading}
                fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                fontWeight={800}
                fontSize={72}
                letterSpacing={-0.035}
                color="#1b2234"
                accentColor="#5f46e0"
                align="left"
                reach={170}
                lineStyle="dashed"
                reveal="letter"
                specks={12}
                selection={true}
                labels={true}
                draggable={true}
                bounce={0.35}
                sweep={true}
                speed={0.95}
                clickKick={true}
                guides={false}
              />
            </span>
          </h2>
        </motion.div>

        <div className="education-relay-layout">
          <div className="education-relay-col">
            <AgentRelay
              agents={relayAgents}
              value={selectedId}
              onChange={handleSelect}
              label="Journey"
              width={420}
              spacing={14}
              duration={680}
            />
          </div>

          <div className="education-detail-col">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                className={`education-card education-card--${activeItem.accent} glass-surface`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="education-card-row">
                  <div className="education-card-main">
                    <div className="education-card-top">
                      <div className="education-label-group">
                        <span className="education-index">{activeItem.index}</span>
                        <span className="education-stage">{activeItem.stage}</span>
                      </div>
                      {activeItem.status && (
                        <span className="education-status">{activeItem.status}</span>
                      )}
                    </div>

                    <h3 className="education-institution">
                      {activeItem.title || activeItem.institution}
                    </h3>
                    {activeItem.title && (
                      <p className="education-org">{activeItem.institution}</p>
                    )}
                    <p className="education-qualification">{activeItem.qualification}</p>

                    {activeItem.highlights?.length > 0 && (
                      <div className="education-highlights">
                        {activeItem.highlights.map((highlight) => (
                          <div key={highlight.label} className="education-highlight">
                            <span className="education-highlight-label">
                              {highlight.label}
                            </span>
                            <span className="education-highlight-value">
                              {highlight.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {hasCertificate && (
                    <button
                      type="button"
                      className={`edu-expand-btn${expanded ? ' is-open' : ''}`}
                      aria-expanded={expanded}
                      aria-controls={`cert-panel-${activeItem.id}`}
                      aria-label={expanded ? 'Hide Infosys internship certificate' : 'Show Infosys internship certificate'}
                      onClick={() => setExpanded((prev) => !prev)}
                    >
                      <ChevronIcon open={expanded} />
                    </button>
                  )}
                </div>

                {hasCertificate && (
                  <div
                    id={`cert-panel-${activeItem.id}`}
                    className={`edu-cert-accordion${expanded ? ' is-open' : ''}`}
                    aria-hidden={!expanded}
                  >
                    <div className="edu-cert-accordion-inner">
                      <div className="edu-cert-preview">
                        <div className="edu-cert-frame-wrap">
                          {activeItem.certificateImageUrl ? (
                            <img
                              src={activeItem.certificateImageUrl}
                              alt={`${activeItem.title} Certificate`}
                              width={activeItem.certificateWidth || 1920}
                              height={activeItem.certificateHeight || 1357}
                              loading="eager"
                              decoding="async"
                              className="edu-cert-img"
                            />
                          ) : (
                            expanded && (
                              <iframe
                                src={`${activeItem.certificateUrl}#toolbar=0&navpanes=0&view=FitH`}
                                title={`${activeItem.title} Certificate`}
                                className="edu-cert-frame"
                                loading="lazy"
                                tabIndex={0}
                              />
                            )
                          )}
                          <button
                            type="button"
                            className="edu-cert-enlarge-overlay"
                            onClick={() => setLightboxOpen(true)}
                            tabIndex={expanded ? 0 : -1}
                            aria-label="Enlarge Infosys internship certificate"
                          >
                            <span className="edu-cert-enlarge-pill">Click to enlarge</span>
                          </button>
                        </div>

                        <div className="edu-cert-actions">
                          <ActionButton
                            type="button"
                            variant="secondary"
                            className="btn btn-secondary cert-action-btn"
                            onClick={() => setLightboxOpen(true)}
                            tabIndex={expanded ? 0 : -1}
                          >
                            View Larger
                          </ActionButton>
                          <ActionButton
                            as="a"
                            variant="secondary"
                            href={activeItem.certificateImageUrl || activeItem.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary cert-action-btn"
                            tabIndex={expanded ? 0 : -1}
                          >
                            Open Full Image
                          </ActionButton>
                          <ActionButton
                            as="a"
                            variant="primary"
                            href={activeItem.certificateUrl}
                            download={activeItem.certificateFileName}
                            className="btn btn-primary cert-action-btn"
                            tabIndex={expanded ? 0 : -1}
                          >
                            Download PDF
                          </ActionButton>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {lightboxOpen && hasCertificate && (
        <CertificateLightbox item={activeItem} onClose={() => setLightboxOpen(false)} />
      )}
    </section>
  );
}
