import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import GreetingPreloader from './components/ui/GreetingPreloader';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import ClickSpark from './components/ClickSpark';
import HomePage from './pages/HomePage';

const ParticleRaysBackground = lazy(() => import('./components/ParticleRaysBackground'));
const TargetCursor = lazy(() => import('./components/TargetCursor'));
const Footer = lazy(() => import('./components/Footer'));

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const NowPage = lazy(() => import('./pages/NowPage'));
const UsesPage = lazy(() => import('./pages/UsesPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function RouteScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const tryScroll = (attempts = 0) => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else if (attempts < 12) {
          window.setTimeout(() => tryScroll(attempts + 1), 60);
        }
      };
      tryScroll();
      return;
    }
    scrollToTopInstant();
  }, [pathname, hash]);

  useEffect(() => {
    const onPageShow = () => {
      if (!window.location.hash) scrollToTopInstant();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  return null;
}

function RouteFallback() {
  return <div style={{ minHeight: '70svh' }} aria-hidden="true" />;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [canHover, setCanHover] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_QUERY);
    const onChange = (event) => setCanHover(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
    if (!window.location.hash) {
      scrollToTopInstant();
    }
  }, []);

  useEffect(() => {
    if (!canHover) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [canHover]);

  return (
    <BrowserRouter>
      <RouteScrollHandler />
      {isLoading && <GreetingPreloader onComplete={handleLoadingComplete} />}

      <ErrorBoundary label="ParticleRaysBackground" fallback={null}>
        <Suspense fallback={null}>
          <ParticleRaysBackground />
        </Suspense>
      </ErrorBoundary>
      {canHover && (
        <Suspense fallback={null}>
          <TargetCursor
            spinDuration={2}
            hideDefaultCursor
            parallaxOn
            targetSelector="a, button, .cursor-target"
          />
        </Suspense>
      )}

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ClickSpark
        interactiveOnly
        sparkColor={['#5f46e0', '#8a78f0', '#6b8fc9']}
        sparkSize={9}
        sparkRadius={22}
        sparkCount={8}
        sparkWidth={1.8}
        duration={360}
        easing="ease-out"
        style={{ height: 'auto', minHeight: '100%' }}
      >
        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/now" element={<NowPage />} />
              <Route path="/uses" element={<UsesPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/playground" element={<PlaygroundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Suspense fallback={<div style={{ minHeight: '190px' }} aria-hidden="true" />}>
          <Footer />
        </Suspense>
      </ClickSpark>
    </BrowserRouter>
  );
}
