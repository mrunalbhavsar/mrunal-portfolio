import { useEffect, useId, useRef, useState } from 'react';
import './VenomButton.css';

const TENDRIL_COUNT = 7;
const PAD = 104;
const PROXIMITY_RANGE = 148;
const SNAP_DISTANCE = 118;

/**
 * Interactive Venom symbiote goo button inspired by exteestudio/venom-button.
 * Adds idle living edge bursts, cross-webbed mozzarella fibres between tendrils,
 * elastic stretch/snap recoil with shrinking droplets, hover lift, and glossy sheen.
 */
export default function VenomButton({
  as: Tag = 'button',
  className = '',
  children,
  color = '#1b2234',
  sheenColor = 'rgba(138, 120, 240, 0.55)',
  ...rest
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const filterId = `venom-goo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let time = 0;
    let snappedCooldown = 0;
    let idleBurstTimer = 2.8;
    let idleBurstAngle = -Math.PI * 0.4;
    let idleBurstStrength = 0;

    let pointerInside = false;
    let pointerNear = false;
    let px = 0;
    let py = 0;

    const blob = { x: 0, y: 0, vx: 0, vy: 0, r: 0 };
    const droplets = [];

    const tendrils = Array.from({ length: TENDRIL_COUNT }, (_, i) => ({
      offset: (i - (TENDRIL_COUNT - 1) / 2) * 0.22,
      phase: i * 1.19,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      baseR: 8.5 + (i % 3) * 2.1,
    }));

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round((width + PAD * 2) * dpr));
      canvas.height = Math.max(1, Math.round((height + PAD * 2) * dpr));
      canvas.style.width = `${width + PAD * 2}px`;
      canvas.style.height = `${height + PAD * 2}px`;
      ctx.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
    };

    const drawRoundedPill = (x, y, w, h, r) => {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.arcTo(x + w, y, x + w, y + rad, rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
      ctx.lineTo(x + rad, y + h);
      ctx.arcTo(x, y + h, x, y + h - rad, rad);
      ctx.lineTo(x, y + rad);
      ctx.arcTo(x, y, x + rad, y, rad);
      ctx.closePath();
    };

    const nearestPointOnPill = (tx, ty) => {
      const r = height * 0.5;
      const cx = Math.max(r, Math.min(width - r, tx));
      const cy = height * 0.5;
      const dx = tx - cx;
      const dy = ty - cy;
      const len = Math.hypot(dx, dy);
      if (len < 0.001) {
        return { x: cx, y: 0, nx: 0, ny: -1, dist: 0 };
      }
      const dist = Math.max(0, len - r);
      const nx = dx / len;
      const ny = dy / len;
      return { x: cx + nx * (r - 4), y: cy + ny * (r - 4), nx, ny, dist };
    };

    const spawnSnapDroplets = (ax, ay, bx, by) => {
      for (let i = 0; i < 4; i++) {
        const t = 0.25 + Math.random() * 0.5;
        droplets.push({
          x: ax + (bx - ax) * t + (Math.random() - 0.5) * 10,
          y: ay + (by - ay) * t + (Math.random() - 0.5) * 10,
          vx: (ax - bx) * (0.04 + Math.random() * 0.05),
          vy: (ay - by) * (0.04 + Math.random() * 0.05),
          r: 3.5 + Math.random() * 4.5,
        });
      }
    };

    const drawTendrilBeads = (ax, ay, bx, by, baseRadius, tipRadius, phase) => {
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy);
      if (len < 1.5) return;

      const steps = Math.max(6, Math.min(20, Math.floor(len / 4.8)));
      const perpX = -dy / len;
      const perpY = dx / len;
      const stretchFactor = Math.min(1, len / SNAP_DISTANCE);

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const slither =
          Math.sin(t * Math.PI) *
          Math.sin(time * 3.3 + phase + t * 2.6) *
          Math.min(8, len * 0.13);
        const cx = ax + dx * t + perpX * slither;
        const cy = ay + dy * t + perpY * slither;
        // Thin out dramatically as the strand nears snapping (melted rubber necking)
        const neck = 1 - Math.sin(t * Math.PI) * (0.38 + stretchFactor * 0.34);
        const rad = Math.max(2.1, (baseRadius * (1 - t) + tipRadius * t) * neck);
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      const dt = 0.016;
      time += 0.032;
      if (snappedCooldown > 0) snappedCooldown -= dt;

      // Living idle pulse every few seconds when cursor isn't nearby
      idleBurstTimer -= dt;
      if (!pointerNear && idleBurstTimer <= 0) {
        idleBurstTimer = 3.2 + Math.random() * 2.4;
        idleBurstAngle = (Math.random() - 0.5) * Math.PI * 2;
        idleBurstStrength = 1;
      }
      if (idleBurstStrength > 0.01) {
        idleBurstStrength *= 0.94;
      } else {
        idleBurstStrength = 0;
      }

      ctx.clearRect(-PAD, -PAD, width + PAD * 2, height + PAD * 2);

      const nearest = nearestPointOnPill(px, py);
      const rawInRange = pointerNear && nearest.dist < PROXIMITY_RANGE;
      const inRange = rawInRange && snappedCooldown <= 0;

      // Trigger elastic snap when stretched past SNAP_DISTANCE
      if (inRange && !pointerInside && nearest.dist > SNAP_DISTANCE && blob.r > 4) {
        spawnSnapDroplets(nearest.x, nearest.y, blob.x, blob.y);
        snappedCooldown = 0.36;
      }

      const activePull = inRange && snappedCooldown <= 0;
      const pullStrength = activePull
        ? Math.max(0, 1 - nearest.dist / PROXIMITY_RANGE)
        : 0;

      const targetBlobX = activePull ? px : nearest.x;
      const targetBlobY = activePull ? py : nearest.y;
      const targetBlobR = activePull
        ? pointerInside
          ? 12.5
          : 9.5 + pullStrength * 5.8
        : 0;

      blob.vx = (blob.vx + (targetBlobX - blob.x) * (activePull ? 0.25 : 0.24)) * 0.68;
      blob.vy = (blob.vy + (targetBlobY - blob.y) * (activePull ? 0.25 : 0.24)) * 0.68;
      blob.x += blob.vx;
      blob.y += blob.vy;
      blob.r += (targetBlobR - blob.r) * (activePull ? 0.22 : 0.2);

      const active =
        activePull || blob.r > 0.6 || droplets.length > 0 || idleBurstStrength > 0.04;

      if (active) {
        ctx.fillStyle = color;

        // 1. Pill core silhouette
        drawRoundedPill(1, 1, width - 2, height - 2, height * 0.5);
        ctx.fill();

        // 2. Idle living wave burst when quiet
        if (idleBurstStrength > 0.04 && !activePull) {
          const edgeX = width * 0.5 + Math.cos(idleBurstAngle) * (width * 0.36);
          const edgeY = height * 0.5 + Math.sin(idleBurstAngle) * (height * 0.42);
          const tipX = edgeX + Math.cos(idleBurstAngle) * (18 * idleBurstStrength);
          const tipY = edgeY + Math.sin(idleBurstAngle) * (16 * idleBurstStrength);
          drawTendrilBeads(edgeX, edgeY, tipX, tipY, 7.5, 4.2, time);
        }

        // 3. Tendrils reaching & latching toward cursor
        tendrils.forEach((tr) => {
          const anchorBase = nearestPointOnPill(
            px + tr.offset * width * 0.68,
            py + tr.offset * height * 0.58
          );
          const wave = Math.sin(time * 2.6 + tr.phase) * 7;
          const tX = activePull
            ? blob.x + -nearest.ny * tr.offset * (18 + wave * 0.6)
            : anchorBase.x;
          const tY = activePull
            ? blob.y + nearest.nx * tr.offset * (18 + wave * 0.6)
            : anchorBase.y;

          tr.vx = (tr.vx + (tX - tr.x) * 0.22) * 0.7;
          tr.vy = (tr.vy + (tY - tr.y) * 0.22) * 0.7;
          tr.x += tr.vx;
          tr.y += tr.vy;

          const distFromBase = Math.hypot(tr.x - anchorBase.x, tr.y - anchorBase.y);
          if (distFromBase > 2) {
            drawTendrilBeads(
              anchorBase.x,
              anchorBase.y,
              tr.x,
              tr.y,
              tr.baseR * (0.65 + pullStrength * 0.42),
              Math.max(3.8, blob.r * 0.58),
              tr.phase
            );
          }
        });

        // 4. Mozzarella cross-webbing fibres bridging adjacent stretched tendrils
        if (activePull && !pointerInside && nearest.dist > 14) {
          ctx.strokeStyle = color;
          ctx.lineCap = 'round';
          for (let i = 0; i < tendrils.length - 1; i++) {
            const a = tendrils[i];
            const b = tendrils[i + 1];
            const midX = (a.x + b.x) * 0.5 + (nearest.x - blob.x) * 0.3;
            const midY = (a.y + b.y) * 0.5 + (nearest.y - blob.y) * 0.3;
            ctx.lineWidth = Math.max(2.2, 4.8 * pullStrength);
            ctx.beginPath();
            ctx.moveTo((a.x + nearest.x) * 0.5, (a.y + nearest.y) * 0.5);
            ctx.quadraticCurveTo(midX, midY, (b.x + nearest.x) * 0.5, (b.y + nearest.y) * 0.5);
            ctx.stroke();
          }
        }

        // 5. Recoiling snap droplets
        for (let i = droplets.length - 1; i >= 0; i--) {
          const d = droplets[i];
          d.x += d.vx;
          d.y += d.vy;
          d.r *= 0.91;
          if (d.r < 0.8) {
            droplets.splice(i, 1);
          } else {
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 6. Cursor-gripping glossy symbiote cap
        if (blob.r > 1.2) {
          ctx.beginPath();
          ctx.arc(blob.x, blob.y, blob.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 7. Glossy rim sheen on cursor blob
        if (blob.r > 3.2 && !pointerInside) {
          ctx.fillStyle = sheenColor;
          ctx.beginPath();
          ctx.arc(
            blob.x - blob.r * 0.28,
            blob.y - blob.r * 0.28,
            blob.r * 0.36,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        ctx.clearRect(-PAD, -PAD, width + PAD * 2, height + PAD * 2);
      }
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onWindowMove = (event) => {
      const rect = wrap.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside !== pointerInside) {
        pointerInside = inside;
        setHovered(inside);
      }

      const near =
        px > -PROXIMITY_RANGE &&
        px < width + PROXIMITY_RANGE &&
        py > -PROXIMITY_RANGE &&
        py < height + PROXIMITY_RANGE;

      if (near && !pointerNear) {
        const n = nearestPointOnPill(px, py);
        blob.x = n.x;
        blob.y = n.y;
        tendrils.forEach((tr) => {
          tr.x = n.x;
          tr.y = n.y;
          tr.vx = 0;
          tr.vy = 0;
        });
      }

      pointerNear = near;
      if (near) start();
    };

    const onWindowLeave = () => {
      pointerNear = false;
      pointerInside = false;
      setHovered(false);
      start();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    window.addEventListener('pointermove', onWindowMove, { passive: true });
    window.addEventListener('pointerleave', onWindowLeave);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onWindowMove);
      window.removeEventListener('pointerleave', onWindowLeave);
    };
  }, [color, sheenColor]);

  return (
    <span ref={wrapRef} className={`venom-wrap${hovered ? ' is-lifted' : ''}`}>
      <svg className="venom-svg-defs" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.2" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <canvas
        ref={canvasRef}
        className="venom-canvas"
        style={{ filter: `url(#${filterId})` }}
        aria-hidden="true"
      />
      <Tag className={`venom-btn ${className}`} {...rest}>
        {children}
      </Tag>
    </span>
  );
}
