import * as React from 'react';
import LiquidDrag from '../LiquidDrag';

/**
 * Reading Morph Card — ported from @kedhareswer/reading-morph-card (21st.dev)
 * to JavaScript ESM with live React Bits LiquidDrag integrated directly inside
 * the card frame (zero stacked overlay cards).
 *
 * Rest (dark face): full-bleed LiquidDrag visual covers 100% of the card with
 * light ink top-left title/subtitle, frosted CTA top-right, and 4 stats at bottom.
 * Hover/focus/tap (light face): same card morphs smoothly via critically damped
 * spring between two measured ghost layouts; dual-ink clip-path keeps every glyph
 * crisp across the moving frame edge.
 */

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export function seg(x, a, b) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function springStep(x, v, target, omega, dt) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
export const lead = (p, k) => 1 - Math.pow(1 - clamp01(p), k);
export function inkCut(y, h, fb) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

const R_OUT = 24;
const INSET = 8;
const R_IN = R_OUT - INSET;
const OMEGA = 8.4;

const css =
  '.rmc-card{position:relative;flex:none;max-width:100%;overflow:hidden;border-radius:26px;contain:layout paint;isolation:isolate;background:#ffffff;font-family:var(--font-sans,"Plus Jakarta Sans",system-ui,sans-serif);-webkit-tap-highlight-color:transparent;outline:none;border:1px solid rgba(27,34,52,.1);box-shadow:0 28px 60px -24px rgba(27,34,52,.24),0 4px 16px -6px rgba(95,70,224,.1);cursor:grab}' +
  '.rmc-card:active{cursor:grabbing}' +
  '.rmc-card *,.rmc-card *::before,.rmc-card *::after{box-sizing:border-box}' +
  '.rmc-card:focus-visible{box-shadow:0 28px 60px -24px rgba(27,34,52,.24),0 0 0 2.5px #5f46e0}' +
  '.rmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}' +
  '.rmc-ghost-a{padding:26px 28px 50px;container-type:inline-size}' +
  '.rmc-ghost-a .rmc-head{display:flex;align-items:center;justify-content:space-between;gap:16px}' +
  '.rmc-ghost-a .rmc-headtxt{flex:1;min-width:0}' +
  '.rmc-ghost-a .rmc-gstats{margin-top:auto;padding-top:16px;border-top:1px solid rgba(27,34,52,.08);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:center}' +
  '.rmc-ghost-a .rmc-gstat{padding:0 12px 0 16px}' +
  '.rmc-ghost-a .rmc-gstat:first-child{padding-left:0}' +
  '.rmc-ghost-b{padding:10px;container-type:inline-size}' +
  '.rmc-ghost-b .rmc-gframe{flex:1 1 auto;min-height:190px}' +
  '.rmc-ghost-b .rmc-body{flex:none;padding:18px 14px 12px}' +
  '.rmc-ghost-b .rmc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(27,34,52,.08)}' +
  '.rmc-ghost-b .rmc-gstats{display:flex;gap:24px;align-items:center}' +
  '.rmc-ghost-b .rmc-gbtn{margin-left:auto}' +
  '.rmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;letter-spacing:-.025em;line-height:1.15}' +
  '.rmc-a{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13.5px;font-weight:500;line-height:1.3;margin-top:3px}' +
  '.rmc-ghost-b .rmc-a{margin-top:4px}' +
  '.rmc-syn{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:14px;line-height:1.52;margin:12px 0 0;color:#434d63;font-weight:500}' +
  '.rmc-gs{display:inline-block;vertical-align:top}' +
  '.rmc-sv{display:block;font-size:17px;font-weight:700;line-height:1.2;letter-spacing:-.015em;white-space:nowrap}' +
  '.rmc-sl{display:block;font-size:12px;font-weight:500;line-height:1.3;margin-top:3px;white-space:nowrap}' +
  '.rmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:13.5px;font-weight:600;line-height:1;white-space:nowrap}' +
  '.rmc-ghost-a .rmc-gbtn{height:40px;padding:0 20px}' +
  '.rmc-ghost-b .rmc-gbtn{height:44px;padding:0 22px}' +
  '.rmc-live{position:absolute;left:0;top:0;will-change:transform;pointer-events:none}' +
  '.rmc-ink>span{display:block}' +
  '.rmc-ink>.rmc-inkd{position:absolute;left:0;top:0;width:100%}' +
  '.rmc-inkl .rmc-t,.rmc-inkl .rmc-sv{color:#1b2234}.rmc-inkd .rmc-t,.rmc-inkd .rmc-sv{color:#1b2234}' +
  '.rmc-inkl .rmc-a{color:#5f46e0}.rmc-inkd .rmc-a{color:#5f46e0}' +
  '.rmc-inkl .rmc-sl{color:#434d63}.rmc-inkd .rmc-sl{color:#525d75}' +
  '.rmc-div{background:rgba(27,34,52,.16)}' +
  '.rmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:#e5ebf5;z-index:0}' +
  '.rmc-frame .liquid-drag{width:100%;height:100%;aspect-ratio:auto}' +
  '.rmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(243,246,252,.62) 0%,rgba(243,246,252,0) 32%,rgba(243,246,252,0) 64%,rgba(243,246,252,.78) 100%);z-index:1}' +
  '.rmc-ctl{position:absolute;inset:0;pointer-events:none;z-index:2}' +
  '.rmc-arrow{position:absolute;top:50%;width:40px;height:40px;margin-top:-20px;border-radius:999px;border:1px solid rgba(27,34,52,.14);background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#1b2234;display:grid;place-items:center;cursor:pointer;padding:0;pointer-events:auto;box-shadow:0 8px 20px -8px rgba(27,34,52,.18);transition:background-color .2s,color .2s,transform .18s}' +
  '.rmc-arrow:hover{background:#5f46e0;border-color:#5f46e0;color:#fff;transform:scale(1.06)}' +
  '.rmc-arrow:active{transform:scale(.95)}' +
  '.rmc-arrow svg{width:16px;height:16px;display:block}' +
  '.rmc-dots{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:5px;pointer-events:auto}' +
  '.rmc-dot{width:18px;height:18px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}' +
  '.rmc-dot::before{content:"";width:7px;height:7px;border-radius:999px;background:rgba(27,34,52,.25);transition:width .24s,background-color .24s}' +
  '.rmc-dot[aria-current=true]::before{width:22px;background:#5f46e0}' +
  '.rmc-btn{position:absolute;left:0;top:0;border:0;padding:0;border-radius:999px;cursor:pointer;font:inherit;font-size:13.5px;font-weight:600;line-height:1;white-space:nowrap;display:grid;place-items:center;overflow:hidden;background:none;z-index:3}' +
  '.rmc-btn>.rmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.78);box-shadow:inset 0 0 0 1px rgba(27,34,52,.12),0 8px 18px -10px rgba(27,34,52,.22);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}' +
  '.rmc-btn>.rmc-solid{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#6e55ef 0%,#5f46e0 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.28)}' +
  '.rmc-btn>.rmc-bl{position:absolute;inset:0;display:grid;place-items:center;padding:0 18px}.rmc-btn>.rmc-bl-l{color:#1b2234}.rmc-btn>.rmc-bl-d{color:#ffffff}' +
  '.rmc-btn:focus-visible,.rmc-arrow:focus-visible,.rmc-dot:focus-visible{outline:2px solid #5f46e0;outline-offset:2px}' +
  '.rmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 12px 26px -10px rgba(95,70,224,.55);z-index:2}' +
  '@container (max-width:420px){.rmc-ghost-a{padding:20px 18px 46px}.rmc-ghost-a .rmc-head{flex-wrap:wrap;gap:10px}.rmc-ghost-a .rmc-gstats{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px;padding-top:12px}.rmc-ghost-a .rmc-gdiv{display:none}.rmc-ghost-a .rmc-gstat{padding:0}.rmc-ghost-b .rmc-gframe{min-height:175px}.rmc-ghost-b .rmc-body{padding:14px 12px 10px}.rmc-ghost-b .rmc-foot{margin-top:12px;padding-top:12px}.rmc-ghost-b .rmc-gbtn{flex:1 1 100%;margin-left:0}.rmc-ghost-b .rmc-gstats{width:100%;justify-content:space-between;gap:12px}.rmc-sv{font-size:15.5px}.rmc-syn{-webkit-line-clamp:3;font-size:13.5px}}';

export default function ReadingMorphCard({
  items = [],
  activeIndex = 0,
  onIndexChange,
  onAction,
  open,
  width = '540px',
  height = '540px',
  className = '',
  style,
}) {
  const cardRef = React.useRef(null);
  const ghostA = React.useRef(null);
  const ghostB = React.useRef(null);
  const liquidRef = React.useRef(null);
  const initialSlideRef = React.useRef(activeIndex);
  const pointerDownX = React.useRef(null);
  const live = React.useRef({
    frame: null,
    scrim: null,
    ctl: null,
    title: null,
    author: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    stats: [],
    dividers: [],
  });
  const geo = React.useRef(null);
  const anim = React.useRef({ m: 0, mv: 0, raf: 0, last: 0, reduced: false });
  const target = React.useRef({ m: 0 });

  const [hovered, setHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
  );
  const isOpen = open ?? (hovered || focusOpen || tapped);

  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const onChange = (event) => setIsMobile(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const count = Math.max(items.length, 1);
  const current = ((activeIndex % count) + count) % count;
  const activeItem = items[current] || items[0] || {};
  const title = activeItem.title || '';
  const author = activeItem.subtitle || '';
  const synopsis = activeItem.synopsis || '';
  const stats = activeItem.stats || [];
  const resumeLabel = activeItem.actionLabel || 'Open Page';
  const shownStats = stats.filter((s) => !s.restOnly);

  const liquidSlides = React.useMemo(
    () =>
      items.map((item) => ({
        title: '',
        image: item.image,
        background: item.background || '#e5ebf5',
        color: '#1b2234',
        alt: item.alt || item.title,
        imageScale: item.imageScale ?? 0.92,
      })),
    [items]
  );

  const draw = React.useCallback(() => {
    const g = geo.current;
    const L = live.current;
    if (!g || !cardRef.current) return;

    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);

    const at = (p, k) => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    });
    const place = (el, b) => {
      el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
    };
    const ink = (el, b, fb) => {
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0];
      const d = el.children[1];
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`;
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      place(L.frame, f);
      L.frame.style.width = `${f.w}px`;
      L.frame.style.height = `${f.h}px`;
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.52));

    // Keep arrows/dots subtly visible at rest so visitors can switch slides whether hovering or not
    const dotAlpha = seg(m, 0.65, 1);
    if (L.ctl) {
      L.ctl.style.opacity = String(Math.max(0.92, dotAlpha));
    }

    const t = at(g.title, mt);
    if (L.title) {
      place(L.title, t);
      L.title.style.width = `${t.w + 1}px`;
      L.title.style.fontSize = `${lerp(26, 30, mt)}px`;
      ink(L.title, t, fb);
    }
    const a = at(g.author, mt);
    if (L.author) {
      place(L.author, a);
      L.author.style.width = `${a.w + 1}px`;
      ink(L.author, a, fb);
    }

    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    if (L.btn) {
      place(L.btn, b);
      L.btn.style.width = `${b.w}px`;
      L.btn.style.height = `${b.h}px`;
    }
    if (L.btnShadow) {
      place(L.btnShadow, b);
      L.btnShadow.style.width = `${b.w}px`;
      L.btnShadow.style.height = `${b.h}px`;
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
    }
    const topClip = `inset(0 0 ${cut[0]}px 0)`;
    const botClip = `inset(${cut[1]}px 0 0 0)`;
    if (L.glass) L.glass.style.clipPath = topClip;
    if (L.labelL) L.labelL.style.clipPath = topClip;
    if (L.solid) L.solid.style.clipPath = botClip;
    if (L.labelD) L.labelD.style.clipPath = botClip;

    g.stats.forEach((p, i) => {
      const el = L.stats[i];
      if (!el) return;
      const r = at(p, m);
      place(el, r);
      el.style.opacity = String(stats[i] && stats[i].restOnly ? 1 - seg(m, 0, 0.25) : 1);
      ink(el, r, fb);
    });

    g.dividers.forEach((d, i) => {
      const el = L.dividers[i];
      if (!el) return;
      place(el, d);
      el.style.height = `${d.h}px`;
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });

    const syn = seg(m, 0.8, 1);
    if (L.syn) {
      L.syn.style.transform = `translate3d(${g.synopsis.x}px,${g.synopsis.y + (1 - syn) * 8}px,0)`;
      L.syn.style.width = `${g.synopsis.w}px`;
      L.syn.style.opacity = String(syn);
    }
  }, [stats]);

  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;
    const cr = card.getBoundingClientRect();
    // Normalize by any ancestor transform scale so measurements stay 1:1 with card local coordinates
    const sx = card.offsetWidth > 0 ? cr.width / card.offsetWidth : 1;
    const sy = card.offsetHeight > 0 ? cr.height / card.offsetHeight : 1;
    const r = (el) => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return {
        x: (q.left - cr.left) / sx,
        y: (q.top - cr.top) / sy,
        w: q.width / sx,
        h: q.height / sy,
      };
    };
    const q = (root, sel) => root.querySelector(sel);
    const qa = (root, sel) => Array.from(root.querySelectorAll(sel));

    const statsA = qa(A, '.rmc-gs').map(r);
    const statsBEls = qa(B, '.rmc-gs').map(r);
    let bi = 0;
    const pairs = statsA.map((sa, i) => {
      if (stats[i] && stats[i].restOnly) {
        const prev = statsBEls[Math.max(bi - 1, 0)] || sa;
        const prevA = statsA[Math.max(i - 1, 0)];
        return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }];
      }
      const sb = statsBEls[bi++] || sa;
      return [sa, sb];
    });

    geo.current = {
      frame: [
        { x: -1, y: -1, w: card.offsetWidth + 2, h: card.offsetHeight + 2 },
        r(q(B, '.rmc-gframe')),
      ],
      title: [r(q(A, '.rmc-t')), r(q(B, '.rmc-t'))],
      author: [r(q(A, '.rmc-a')), r(q(B, '.rmc-a'))],
      btn: [r(q(A, '.rmc-gbtn')), r(q(B, '.rmc-gbtn'))],
      stats: pairs,
      dividers: qa(A, '.rmc-gdiv').map(r),
      synopsis: r(q(B, '.rmc-syn')),
    };
    draw();
  }, [draw, stats]);

  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m;
        st.mv = 0;
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        st.m = mm[0];
        st.mv = mm[1];
      }
      const settled = Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3;
      if (settled) {
        st.m = tg.m;
        st.mv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  // Re-measure when active slide text/stats change
  React.useEffect(() => {
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [current, measure]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener('change', onMq);
    if (open) {
      anim.current.m = 1;
      target.current.m = 1;
    }
    measure();

    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    [ghostA.current, ghostB.current].forEach((gh) => {
      gh?.querySelectorAll('.rmc-t,.rmc-a,.rmc-gbtn,.rmc-gs,.rmc-syn,.rmc-gframe').forEach((el) =>
        ro.observe(el)
      );
    });

    const st = anim.current;
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure]);

  React.useEffect(() => {
    if (!tapped) return undefined;
    const onDown = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) setTapped(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [tapped]);

  const go = (d) => liquidRef.current?.go(d);
  const goTo = (j) => liquidRef.current?.goTo(j);
  const stop = (e) => e.stopPropagation();

  const L = live.current;
  const statBlock = (s) => (
    <>
      <span className="rmc-sv">{s.value}</span>
      <span className="rmc-sl">{s.label}</span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`rmc-card${className ? ` ${className}` : ''}`}
      style={{ width, height, ...style }}
      tabIndex={0}
      role="group"
      aria-roledescription="morphing showcase card"
      aria-label={`${title}, ${author}`}
      data-open={isOpen ? 'true' : 'false'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onPointerDown={(e) => {
        pointerDownX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'mouse') return;
        if (e.target.closest('button')) return;
        const moved = pointerDownX.current !== null ? Math.abs(e.clientX - pointerDownX.current) : 0;
        pointerDownX.current = null;
        if (moved < 10) setTapped((v) => !v);
      }}
      onFocus={(e) => {
        let visible = false;
        try {
          visible = e.target.matches(':focus-visible');
        } catch {
          visible = true;
        }
        if (visible) setFocusOpen(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current?.contains(e.relatedTarget)) setFocusOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setFocusOpen(false);
          setTapped(false);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <style>{css}</style>

      {/* Ghost face A (dark resting layout) */}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t" style={{ fontSize: 26 }}>
              {title}
            </span>
            <span className="rmc-a">{author}</span>
          </div>
          <span className="rmc-gbtn">{resumeLabel}</span>
        </div>
        <div className="rmc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              {i > 0 && (
                <span
                  className="rmc-gdiv"
                  style={{ position: 'absolute', left: 0, top: 2, bottom: 2, width: 1 }}
                />
              )}
              <div className="rmc-gstat">
                <span className="rmc-gs">{statBlock(s)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ghost face B (light hovered/expanded layout) */}
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-t" style={{ fontSize: 30 }}>
            {title}
          </span>
          <span className="rmc-a">{author}</span>
          <p className="rmc-syn">{synopsis}</p>
          <div className="rmc-foot">
            <div className="rmc-gstats">
              {shownStats.map((s, i) => (
                <div key={i} className="rmc-gstat">
                  <span className="rmc-gs">{statBlock(s)}</span>
                </div>
              ))}
            </div>
            <span className="rmc-gbtn">{resumeLabel}</span>
          </div>
        </div>
      </div>

      {/* Live LiquidDrag visual frame filling the whole card at rest & insetting on hover */}
      <div className="rmc-frame" ref={(el) => { L.frame = el }}>
        <LiquidDrag
          items={liquidSlides}
          initialIndex={initialSlideRef.current}
          controllerRef={liquidRef}
          loop
          draggable
          rotateImages={!isMobile}
          keyboard={false}
          showArrows={false}
          titleSize={0}
          imageSize={1.04}
          dragSensitivity={isMobile ? 1.45 : 1.15}
          maxDpr={isMobile ? 1.25 : 1.75}
          duration={isMobile ? 0.68 : 0.9}
          distortion={anim.current.reduced ? 0.15 : isMobile ? 0.9 : 1.3}
          dispersion={anim.current.reduced ? 0 : isMobile ? 0.45 : 1.15}
          shine={anim.current.reduced ? 0.2 : isMobile ? 0.85 : 1.25}
          onIndexChange={onIndexChange}
          ariaLabel="Drag across the card to switch portfolio sections"
        />
        <div className="rmc-scrim" ref={(el) => { L.scrim = el }} />
        <div className="rmc-ctl" ref={(el) => { L.ctl = el }}>
          <button
            type="button"
            className="rmc-arrow"
            style={{ left: 12 }}
            aria-label="Previous section"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            onPointerUp={stop}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3.5 5.5 8l4.5 4.5" />
            </svg>
          </button>
          <button
            type="button"
            className="rmc-arrow"
            style={{ right: 12 }}
            aria-label="Next section"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            onPointerUp={stop}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          </button>
          <div className="rmc-dots">
            {items.map((item, j) => (
              <button
                key={item.to || j}
                type="button"
                className="rmc-dot"
                aria-label={`Show ${item.title} (${j + 1} of ${count})`}
                aria-current={j === current ? 'true' : 'false'}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(j);
                }}
                onPointerUp={stop}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dual-ink live text layers clipped cleanly at the frame's moving bottom edge */}
      <div className="rmc-live rmc-ink" ref={(el) => { L.title = el }} style={{ zIndex: 2 }}>
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>{title}</span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>{title}</span>
        </span>
      </div>

      <div className="rmc-live rmc-ink" ref={(el) => { L.author = el }} style={{ zIndex: 2 }}>
        <span className="rmc-inkl">
          <span className="rmc-a" style={{ marginTop: 0 }}>{author}</span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-a" style={{ marginTop: 0 }}>{author}</span>
        </span>
      </div>

      <p className="rmc-live rmc-syn" ref={(el) => { L.syn = el }} style={{ margin: 0, opacity: 0, zIndex: 1 }}>
        {synopsis}
      </p>

      {stats.map((s, i) => (
        <div key={i} className="rmc-live rmc-ink" ref={(el) => { L.stats[i] = el }} style={{ zIndex: 2 }}>
          <span className="rmc-inkl">{statBlock(s)}</span>
          <span className="rmc-inkd" aria-hidden="true">{statBlock(s)}</span>
        </div>
      ))}

      {stats.slice(1).map((_, i) => (
        <div
          key={i}
          className="rmc-live rmc-div"
          ref={(el) => { L.dividers[i] = el }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}

      <div className="rmc-btnshadow" ref={(el) => { L.btnShadow = el }} aria-hidden="true" />
      <button
        type="button"
        className="rmc-btn"
        ref={(el) => { L.btn = el }}
        onClick={(e) => {
          e.stopPropagation();
          onAction?.(activeItem);
        }}
        onPointerUp={stop}
      >
        <span className="rmc-glass" ref={(el) => { L.glass = el }} />
        <span className="rmc-solid" ref={(el) => { L.solid = el }} />
        <span className="rmc-bl rmc-bl-l" ref={(el) => { L.labelL = el }}>{resumeLabel}</span>
        <span className="rmc-bl rmc-bl-d" ref={(el) => { L.labelD = el }} aria-hidden="true">{resumeLabel}</span>
      </button>
    </div>
  );
}
