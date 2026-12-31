const THRESHOLDS = {
  LCP: [2500, 4000],
  CLS: [0.1, 0.25],
  INP: [200, 500],
  FCP: [1800, 3000],
  TTFB: [800, 1800],
};

function getRating(name, value) {
  const limits = THRESHOLDS[name];
  if (!limits) return 'good';
  if (value <= limits[0]) return 'good';
  if (value <= limits[1]) return 'needs-improvement';
  return 'poor';
}

function roundMetric(name, value) {
  return name === 'CLS' ? Math.round(value * 10000) / 10000 : Math.round(value);
}

function emitMetric(name, value, onReport) {
  const rounded = roundMetric(name, value);
  const metric = {
    name,
    value: rounded,
    rating: getRating(name, rounded),
    unit: name === 'CLS' ? 'score' : 'ms',
    timestamp: Date.now(),
  };

  if (import.meta.env.DEV) {
    const unitLabel = metric.unit === 'ms' ? `${metric.value}ms` : `${metric.value}`;
    console.info(`[Web Vitals] ${metric.name}: ${unitLabel} (${metric.rating})`, metric);
  }

  if (typeof onReport === 'function') {
    try {
      onReport(metric);
    } catch {
      // Never let a reporting callback break the app.
    }
  }
}

function observe(type, callback, options = {}) {
  try {
    if (
      typeof PerformanceObserver === 'undefined' ||
      (Array.isArray(PerformanceObserver.supportedEntryTypes) &&
        !PerformanceObserver.supportedEntryTypes.includes(type))
    ) {
      return null;
    }

    const observer = new PerformanceObserver((list) => {
      callback(list.getEntries());
    });
    observer.observe({ type, buffered: true, ...options });
    return observer;
  } catch {
    return null;
  }
}

/**
 * Initializes lightweight, zero-dependency Core Web Vitals tracking
 * (LCP, CLS, INP, FCP, TTFB) using the native PerformanceObserver API.
 *
 * @param {(metric: {name: string, value: number, rating: string, unit: string, timestamp: number}) => void} [onReport]
 * @returns {() => void} Cleanup function that disconnects observers and listeners.
 */
export function initWebVitals(onReport) {
  if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
    return () => {};
  }

  const observers = [];
  const reported = new Set();

  const reportOnce = (name, value) => {
    if (reported.has(name) || typeof value !== 'number' || Number.isNaN(value)) {
      return;
    }
    reported.add(name);
    emitMetric(name, value, onReport);
  };

  // TTFB from Navigation Timing
  try {
    const navEntries = window.performance?.getEntriesByType?.('navigation');
    const nav = navEntries && navEntries[0];
    if (nav && nav.responseStart > 0) {
      const ttfb = Math.max(0, nav.responseStart - (nav.activationStart || 0));
      reportOnce('TTFB', ttfb);
    }
  } catch {
    // Ignore unsupported navigation timing APIs.
  }

  // FCP
  const fcpObserver = observe('paint', (entries) => {
    for (const entry of entries) {
      if (entry.name === 'first-contentful-paint') {
        reportOnce('FCP', entry.startTime);
      }
    }
  });
  if (fcpObserver) observers.push(fcpObserver);

  // LCP (latest entry before page hide / visibility change)
  let lcpValue = null;
  const lcpObserver = observe('largest-contentful-paint', (entries) => {
    const last = entries[entries.length - 1];
    if (last) {
      lcpValue = last.startTime;
    }
  });
  if (lcpObserver) observers.push(lcpObserver);

  // CLS (session-windowed, ignoring recent input)
  let clsValue = 0;
  let sessionValue = 0;
  let sessionEntries = [];
  const clsObserver = observe('layout-shift', (entries) => {
    for (const entry of entries) {
      if (entry.hadRecentInput) continue;

      const first = sessionEntries[0];
      const prev = sessionEntries[sessionEntries.length - 1];

      if (
        first &&
        prev &&
        entry.startTime - prev.startTime < 1000 &&
        entry.startTime - first.startTime < 5000
      ) {
        sessionValue += entry.value;
        sessionEntries.push(entry);
      } else {
        sessionValue = entry.value;
        sessionEntries = [entry];
      }

      if (sessionValue > clsValue) {
        clsValue = sessionValue;
      }
    }
  });
  if (clsObserver) observers.push(clsObserver);

  // INP (track longest duration per interactionId)
  const interactions = new Map();
  const inpObserver = observe(
    'event',
    (entries) => {
      for (const entry of entries) {
        if (!entry.interactionId) continue;
        const prev = interactions.get(entry.interactionId) || 0;
        if (entry.duration > prev) {
          interactions.set(entry.interactionId, entry.duration);
        }
      }
    },
    { durationThreshold: 16 }
  );
  if (inpObserver) observers.push(inpObserver);

  const getInpValue = () => {
    if (interactions.size === 0) return null;
    const sorted = Array.from(interactions.values()).sort((a, b) => b - a);
    const index = Math.min(sorted.length - 1, Math.floor(sorted.length / 50));
    return sorted[index];
  };

  const flush = () => {
    if (lcpValue !== null) {
      reportOnce('LCP', lcpValue);
    }
    if (clsObserver) {
      reportOnce('CLS', clsValue);
    }
    const inp = getInpValue();
    if (inp !== null) {
      reportOnce('INP', inp);
    }
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      flush();
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange, { capture: true });
  window.addEventListener('pagehide', flush, { capture: true });

  return () => {
    document.removeEventListener('visibilitychange', onVisibilityChange, { capture: true });
    window.removeEventListener('pagehide', flush, { capture: true });
    for (const observer of observers) {
      try {
        observer.disconnect();
      } catch {
        // Ignore disconnect errors.
      }
    }
  };
}
