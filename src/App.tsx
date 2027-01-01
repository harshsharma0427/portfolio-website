import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CareerFlowCaseStudy from './components/case-study/CareerFlowCaseStudy';

function isStandaloneCaseStudyRoute(): boolean {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return (
    path === '/careerflow' ||
    path === '/careerflow/' ||
    path === '/careerflow/index.html' ||
    path === '/careerflow-case-study' ||
    path === '/careerflow-case-study/' ||
    path === '/careerflow-case-study/index.html' ||
    hash === '#case-study/careerflow'
  );
}

export default function App() {
  const [standaloneCaseStudy, setStandaloneCaseStudy] = useState<boolean>(() =>
    isStandaloneCaseStudyRoute()
  );
  const [activeSection, setActiveSection] = useState('about');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const inverseX = useSpring(useTransform(mouseX, (v) => -v * 1.2), springConfig);
  const inverseY = useSpring(useTransform(mouseY, (v) => -v * 1.2), springConfig);

  useEffect(() => {
    const syncRoute = () => {
      setStandaloneCaseStudy(isStandaloneCaseStudyRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (standaloneCaseStudy) return;
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / 8;
      const y = (e.clientY - window.innerHeight / 2) / 8;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, standaloneCaseStudy]);

  useEffect(() => {
    if (standaloneCaseStudy) return;
    const sections = ['about', 'projects', 'experiences', 'skills', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [standaloneCaseStudy]);

  const handleScrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top - bodyRect - 80;
      window.scrollTo({ top: elementRect, behavior: 'smooth' });
    }
  };

  if (standaloneCaseStudy) {
    return <CareerFlowCaseStudy standalone />;
  }

  return (
    <div
      className="bg-[#030303] min-h-screen text-white relative font-sans selection:bg-cyan-500/20 selection:text-cyan-400 overflow-x-hidden"
      id="portfolio-app-root"
    >
      {/* Background Interactive Ambient Orbs & Subtle Radial Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-cyan-950/15 blur-[130px] opacity-70"
        />
        <motion.div
          style={{ x: inverseX, y: inverseY }}
          className="absolute -bottom-[15%] -right-[10%] w-[70vw] h-[70vw] max-w-[700px] max-h-[700px] rounded-full bg-blue-950/20 blur-[150px] opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.004)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.004)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)] opacity-40 z-0" />
      </div>

      <Header activeSection={activeSection} />

      <main className="relative z-10" id="main-content">
        <Hero onViewProjects={handleScrollToProjects} />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
