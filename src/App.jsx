import { useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/effects/LoadingScreen';
import ScrollProgress from './components/effects/ScrollProgress';
import ScrollToTop from './components/effects/ScrollToTop';
import CustomCursor from './components/effects/CustomCursor';
import MouseGlow from './components/effects/MouseGlow';
import ParticleBackground from './components/effects/ParticleBackground';
import AnimatedBackground from './components/effects/AnimatedBackground';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';

const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Education = lazy(() => import('./components/sections/Education'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Achievements = lazy(() => import('./components/sections/Achievements'));
const Resume = lazy(() => import('./components/sections/Resume'));
const Contact = lazy(() => import('./components/sections/Contact'));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin" />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen">
          <AnimatedBackground />
          <ParticleBackground />
          <MouseGlow />
          <ScrollProgress />
          <CustomCursor />
          <ScrollToTop />

          <Header />

          <main className="relative z-10">
            <Hero />
            <Suspense fallback={<SectionLoader />}>
              <About />
              <Skills />
              <Projects />
              <Education />
              <Experience />
              <Resume />
              <Achievements />
              <Contact />
            </Suspense>
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
