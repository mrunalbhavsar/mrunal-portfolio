import { lazy, Suspense, useEffect } from 'react';
import { siteData } from '../data/site-data';
import Hero from '../components/Hero';
import ScrollScene from '../components/ScrollScene';
import ContactParallaxStage from '../components/ContactParallaxStage';

const About = lazy(() => import('../components/About'));
const Skills = lazy(() => import('../components/Skills'));
const Education = lazy(() => import('../components/Education'));
const ExploreShowcase = lazy(() => import('../components/ExploreShowcase'));
const Contact = lazy(() => import('../components/Contact'));

function SectionFallback({ id, minHeight }) {
  return (
    <div
      id={id}
      className="section"
      aria-hidden="true"
      style={{ minHeight }}
    />
  );
}

export default function HomePage() {
  useEffect(() => {
    document.title = siteData.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', siteData.meta.description);
    }
  }, []);

  return (
    <>
      <Hero />

      <ScrollScene variant="parallax">
        <Suspense fallback={<SectionFallback id="about" minHeight="560px" />}>
          <About />
        </Suspense>
      </ScrollScene>

      <Suspense fallback={<SectionFallback id="skills" minHeight="100svh" />}>
        <Skills />
      </Suspense>

      <ScrollScene variant="parallax">
        <Suspense fallback={<SectionFallback id="education" minHeight="620px" />}>
          <Education />
        </Suspense>
      </ScrollScene>

      <Suspense fallback={<SectionFallback id="explore" minHeight="100vh" />}>
        <ExploreShowcase />
      </Suspense>

      <ContactParallaxStage>
        <Suspense fallback={<SectionFallback id="contact" minHeight="480px" />}>
          <Contact />
        </Suspense>
      </ContactParallaxStage>
    </>
  );
}
