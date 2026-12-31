import * as React from 'react';
import './WorksWheel.css';

/**
 * Scroll-driven Works Wheel — ported from @crafterui/works-wheel (21st.dev).
 * No outer card box: floats directly over the page background and ties `turn`
 * straight to natural window scroll progress through a sticky track so scrolling
 * from Home -> Contact smoothly opens the ring into the bowed 3D drum and cycles
 * through every skill before releasing into the next section.
 */

const CARD_H = 0.36;
const CARD_MAX_W = 0.34;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 0.94;
const BOW = 1.82;
const TITLE = 0.11;
const INDEX = 0.044;
const CULL = 1.65;
const EASE = 0.14;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (deg) => (deg * Math.PI) / 180;
const bowAt = (drumDeg, bow) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(ringDeg, drumDeg, ringR, drumR, bow, m) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items = [],
  label = 'My Skills',
  subtitle = '',
  className = '',
  ...props
}) {
  const trackRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const wheelRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  const labelRef = React.useRef(null);
  const titleRef = React.useRef(null);
  const turn = React.useRef(0);
  const target = React.useRef(0);
  const wakeRef = React.useRef(() => {});

  const [active, setActive] = React.useState(0);
  const [inDrum, setInDrum] = React.useState(false);
  const [stage, setStage] = React.useState({ w: 0, h: 0 });
  const [reduced, setReduced] = React.useState(false);

  const count = items.length;
  const last = Math.max(count - 1, 0);
  const totalStops = last + 1; // 0 = ring, 1..count = each skill card on drum
  const isCompact = stage.w > 0 && stage.w < 760;

  React.useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll height gives every skill card comfortable breathing room as you scroll down
  const trackHeightVh = React.useMemo(() => {
    if (isCompact) return Math.max(220, count * 36 + 90);
    return Math.max(300, count * 42 + 100);
  }, [count, isCompact]);

  // Read natural window scroll progress into `target.current` (no wheel hijacking!)
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const readScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / scrollable, 0, 1);
      target.current = progress * totalStops;
      wakeRef.current();
    };

    readScroll();
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
    };
  }, [totalStops]);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const maxWFrac = isCompact ? 0.78 : CARD_MAX_W;
    const hFrac = isCompact ? 0.32 : CARD_H;
    const cardW = Math.max(140, Math.min(h * hFrac * CARD_RATIO, w * maxWFrac));
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * (isCompact ? 0.94 : RING_R);
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.84) / (cardW || 1), 0.28, 1)
      : 1;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * (isCompact ? 0.55 : BOW),
      depth: cardH * LENS,
      title: clamp(cardH * TITLE, 22, 48),
      index: clamp(cardH * INDEX, 12, 15),
    };
  }, [stage, count, isCompact]);

  // Single rAF pass writes 3D transforms straight to DOM; sleeps when settled
  React.useEffect(() => {
    if (!stage.h) return undefined;
    let frame = 0;
    let alive = true;
    const { ringR, ringScale, drumR, bow } = metrics;

    const renderFrame = () => {
      frame = 0;
      if (!alive) return;
      const gap = target.current - turn.current;
      const moving = Math.abs(gap) >= 0.0005;
      if (!moving) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i += 1) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m
          );
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? '0' : '1';
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = String(1 - m);
        labelRef.current.style.transform = `scale(${1 + m * 0.08})`;
      }
      if (titleRef.current) {
        titleRef.current.style.opacity = String(m);
        titleRef.current.style.transform = `translateY(calc(-50% + ${(1 - m) * 18}px))`;
      }

      const near = clamp(Math.round(pos), 0, last);
      const drumFlag = m > 0.35;
      setActive((prev) => (prev === near ? prev : near));
      setInDrum((prev) => (prev === drumFlag ? prev : drumFlag));

      if (moving) frame = requestAnimationFrame(renderFrame);
    };

    const wake = () => {
      if (!frame && alive) frame = requestAnimationFrame(renderFrame);
    };
    wakeRef.current = wake;
    renderFrame();

    return () => {
      alive = false;
      wakeRef.current = () => {};
      cancelAnimationFrame(frame);
    };
  }, [metrics, stage.h, count, last, reduced]);

  // Smoothly scroll window to a specific stop (0 = overview ring, 1..count = skill card)
  const scrollToStop = React.useCallback(
    (stopIndex) => {
      const track = trackRef.current;
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const ratio = clamp(stopIndex / Math.max(1, totalStops), 0, 1);
      window.scrollTo({
        top: trackTop + ratio * scrollable,
        behavior: reduced ? 'auto' : 'smooth',
      });
    },
    [totalStops, reduced]
  );

  const activeItem = items[active] || items[0];

  return (
    <div
      ref={trackRef}
      className={`works-wheel-track${className ? ` ${className}` : ''}`}
      style={{ height: `${trackHeightVh}svh` }}
      {...props}
    >
      <div className="works-wheel-sticky">
        <div
          ref={stageRef}
          className="works-wheel__stage"
          style={{ perspective: `${metrics.depth}px` }}
          aria-label={label}
        >
          <div ref={wheelRef} className="works-wheel__drum">
            {items.map((item, i) => (
              <button
                key={item.id || item.title}
                type="button"
                aria-label={`View ${item.title}`}
                aria-pressed={inDrum && i === active}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                className="works-wheel__card"
                style={{
                  width: metrics.cardW,
                  height: metrics.cardH,
                  marginLeft: -metrics.cardW / 2,
                  marginTop: -metrics.cardH / 2,
                }}
                onClick={() => scrollToStop(i + 1)}
              >
                <span className="works-wheel__face">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="works-wheel__img"
                  />
                </span>
              </button>
            ))}
          </div>

          {/* Center ring headline floating openly over ParticleRays */}
          <div
            ref={labelRef}
            className="works-wheel__ring-label"
            aria-hidden={inDrum}
          >
            <h2 className="works-wheel__ring-heading">{label}</h2>
            {subtitle && <p className="works-wheel__hint">{subtitle}</p>}
          </div>

          {/* Drum active skill readout on left (desktop) */}
          <div
            ref={titleRef}
            className="works-wheel__active-info"
            aria-hidden={!inDrum}
          >
            <span className="works-wheel__active-count">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <h3 className="works-wheel__active-title">{activeItem?.title}</h3>
            {activeItem?.description && (
              <p className="works-wheel__active-desc">{activeItem.description}</p>
            )}
          </div>
        </div>

        {/* Floating right-hand clickable index rail (desktop) */}
        <ol
          className="works-wheel__index"
          style={{ fontSize: metrics.index }}
          aria-label="Skills index"
        >
          <li>
            <button
              type="button"
              className={`works-wheel__index-btn${!inDrum ? ' is-active' : ''}`}
              onClick={() => scrollToStop(0)}
            >
              Overview Ring
            </button>
          </li>
          {items.map((item, i) => (
            <li key={item.id || item.title}>
              <button
                type="button"
                className={`works-wheel__index-btn${inDrum && i === active ? ' is-active' : ''}`}
                onClick={() => scrollToStop(i + 1)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ol>

        {/* Mobile clean active skill readout (no pill buttons) */}
        <div className="works-wheel__mobile-bar">
          {inDrum && activeItem ? (
            <div className="works-wheel__mobile-detail">
              <span className="works-wheel__active-count">
                {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <h3 className="works-wheel__mobile-title">{activeItem.title}</h3>
              {activeItem.description && (
                <p className="works-wheel__mobile-desc">{activeItem.description}</p>
              )}
            </div>
          ) : (
            <p className="works-wheel__mobile-hint">Keep scrolling to turn the wheel</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default WorksWheel;
