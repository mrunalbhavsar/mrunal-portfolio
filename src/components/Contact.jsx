import { useCallback, useEffect, useRef, useState } from 'react';
import { contactData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import GlareHover from './GlareHover';
import VenomButton from './VenomButton';
import './Contact.css';

function MailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="icon-check-draw"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const BURST_PARTICLES = [
  { x: -34, y: -26, color: 'var(--pastel-lavender)', delay: '0ms' },
  { x: 34, y: -24, color: 'var(--pastel-pink)', delay: '20ms' },
  { x: -20, y: -38, color: 'var(--pastel-sky)', delay: '10ms' },
  { x: 18, y: -36, color: 'var(--pastel-mint)', delay: '30ms' },
  { x: -42, y: 4, color: 'var(--pastel-peach)', delay: '25ms' },
  { x: 42, y: 6, color: 'var(--pastel-lavender)', delay: '15ms' },
  { x: -22, y: 24, color: 'var(--pastel-pink)', delay: '35ms' },
  { x: 24, y: 22, color: 'var(--pastel-sky)', delay: '20ms' },
];

export default function Contact() {
  const [copyState, setCopyState] = useState('idle');
  const [errorKey, setErrorKey] = useState(0);
  const timerRef = useRef(0);
  const cardRef = useRef(null);
  const [ref, isVisible] = useReveal();

  const forwardGlareEvent = useCallback((type, event) => {
    const glareEl = cardRef.current?.querySelector('.contact-email-glare');
    if (!glareEl || typeof PointerEvent !== 'function') return;
    glareEl.dispatchEvent(
      new PointerEvent(type, {
        bubbles: false,
        clientX: event.clientX,
        clientY: event.clientY,
        pointerId: event.pointerId,
        pointerType: event.pointerType,
      }),
    );
  }, []);

  const copied = copyState === 'copied';
  const copyFailed = copyState === 'error';

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    window.clearTimeout(timerRef.current);
    // Instant optimistic feedback (<400ms Doherty Threshold)
    setCopyState('copied');

    let success = false;
    try {
      await navigator.clipboard.writeText(contactData.email);
      success = true;
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = contactData.email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        success = Boolean(document.execCommand('copy'));
        document.body.removeChild(textArea);
      } catch {
        success = false;
      }
    }

    if (success) {
      timerRef.current = window.setTimeout(() => setCopyState('idle'), 2000);
    } else {
      setCopyState('error');
      setErrorKey((k) => k + 1);
      timerRef.current = window.setTimeout(() => setCopyState('idle'), 2600);
    }
  }, []);

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div
          ref={ref}
          className={`contact-content reveal${isVisible ? ' is-visible' : ''}`}
        >
          <h2 id="contact-heading" className="section-title contact-heading">
            {contactData.heading}
          </h2>
          <p className="contact-description">{contactData.description}</p>

          <div
            ref={cardRef}
            className="contact-email-card glass-surface"
            onPointerEnter={(e) => forwardGlareEvent('pointerenter', e)}
            onPointerLeave={(e) => forwardGlareEvent('pointerleave', e)}
          >
            <GlareHover
              width="100%"
              height="100%"
              background="transparent"
              borderRadius="var(--radius-xl)"
              borderColor="transparent"
              glareColor="#ffffff"
              glareOpacity={0.55}
              glareAngle={-45}
              glareSize={30}
              softness={0.65}
              variant="streak"
              blendMode="screen"
              rimGlint={true}
              mode="hover"
              transitionDuration={650}
              className="contact-email-glare"
            />
            <a href={`mailto:${contactData.email}`} className="contact-email-link">
              <span className="contact-email-icon" aria-hidden="true">
                <MailIcon />
              </span>
              <span className="contact-email-address">{contactData.email}</span>
            </a>

            <div className="contact-copy-wrap">
              {copied && (
                <span className="copy-burst" aria-hidden="true">
                  {BURST_PARTICLES.map((p, i) => (
                    <span
                      key={i}
                      className="copy-burst-dot"
                      style={{
                        '--bx': `${p.x}px`,
                        '--by': `${p.y}px`,
                        '--bcolor': p.color,
                        '--bdelay': p.delay,
                      }}
                    />
                  ))}
                </span>
              )}
              <span
                className={`copy-tooltip${copied ? ' is-visible' : ''}`}
                aria-hidden="true"
              >
                Email copied!
              </span>
              <VenomButton
                key={copyFailed ? `err-${errorKey}` : 'btn'}
                type="button"
                color="#272936"
                sheenColor="rgba(185, 154, 255, 0.55)"
                className={`btn btn-secondary contact-copy-btn${copied ? ' is-copied' : ''}${copyFailed ? ' is-error' : ''}`}
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? 'Email address copied'
                    : copyFailed
                      ? 'Copy failed. Click to retry'
                      : 'Copy email address'
                }
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>
                  {copied ? 'Copied' : copyFailed ? 'Copy Failed' : 'Copy Email'}
                </span>
              </VenomButton>
            </div>
          </div>

          {copyFailed && (
            <p className="contact-error-alert" role="alert">
              Could not copy automatically, please tap the email address directly.
            </p>
          )}

          <ul className="social-list" aria-label="Social media profiles">
            {contactData.socialLinks.map((social, index) => (
              <li
                key={social.id}
                className={`social-item reveal${isVisible ? ' is-visible' : ''}`}
                style={{ '--reveal-delay': `${index * 45}ms` }}
              >
                {social.url ? (
                  <a
                    href={social.url}
                    className="social-pill"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SocialIcon id={social.id} />
                    <span>{social.label}</span>
                  </a>
                ) : (
                  <span
                    className="social-pill is-pending"
                    aria-disabled="true"
                    title={`${social.label} link can be added in portfolioData.js`}
                  >
                    <SocialIcon id={social.id} />
                    <span>{social.label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
