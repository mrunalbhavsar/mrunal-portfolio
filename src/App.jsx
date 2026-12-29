import { useCallback, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import FloatingGlassStage from './components/FloatingGlassStage';
import TargetCursor from './components/TargetCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <FloatingGlassStage />
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        targetSelector="a, button, .cursor-target"
      />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
