import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import ThreeDCard from './ThreeDCard';
import FigmaModal from './FigmaModal';
import CareerFlowCaseStudy from './case-study/CareerFlowCaseStudy';

import findostImg from '../assets/images/findost_mockup_v2_1783249665720.jpg';
import reviewPilotImg from '../assets/images/review_pilot.jpg';
import careerFlowImg from '../assets/images/career_flow.jpg';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  link: string;
  defaultFigmaUrl?: string;
  hasCaseStudy?: boolean;
}

export default function Projects() {
  const [selectedFigmaProject, setSelectedFigmaProject] = useState<{
    id: string;
    title: string;
    defaultFigmaUrl: string;
  } | null>(null);
  const [isCareerFlowCaseStudyOpen, setIsCareerFlowCaseStudyOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#case-study/careerflow') {
        setIsCareerFlowCaseStudyOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openCareerFlowCaseStudy = () => {
    setIsCareerFlowCaseStudyOpen(true);
    if (window.location.hash !== '#case-study/careerflow') {
      window.history.pushState(null, '', '#case-study/careerflow');
    }
  };

  const closeCareerFlowCaseStudy = () => {
    setIsCareerFlowCaseStudyOpen(false);
    if (window.location.hash === '#case-study/careerflow') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const projects: Project[] = [
    {
      id: 'careerflow',
      title: 'CareerFlow',
      subtitle: 'AI Career Guidance & Job Matching',
      category: 'AI Platform & UI/UX Design',
      image: careerFlowImg,
      link: '',
      hasCaseStudy: true,
    },
    {
      id: 'reviewpilot',
      title: 'Review Pilot',
      subtitle: 'Customer Review & Trust Platform',
      category: 'SaaS Product & Web Design',
      image: reviewPilotImg,
      link: 'https://review-pilot-bice.vercel.app/#problem',
    },
    {
      id: 'findost',
      title: 'FinDost',
      subtitle: 'Finance Management App',
      category: 'FinTech Mobile Application',
      image: findostImg,
      link: '',
      defaultFigmaUrl:
        'https://embed.figma.com/proto/4uWDF8XWUZXTSWF4IisaiQ/Findost?node-id=302-3206&p=f&viewport=511%2C25%2C0.06&t=hBwbMNfo6PCrhTfr-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=302%3A4087&page-id=302%3A887&embed-host=share',
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 relative bg-[#030303] overflow-hidden border-t border-neutral-900/40"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mb-3"
            id="projects-subheading"
          >
            <span className="text-cyan-400 font-display text-sm font-bold uppercase tracking-[0.25em]">
              PROJECTS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight"
            id="projects-title"
          >
            Selected Works
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="flex flex-col h-full"
              id={`project-card-wrapper-${project.id}`}
            >
              <ThreeDCard
                onClick={() => {
                  if (project.hasCaseStudy) {
                    openCareerFlowCaseStudy();
                  } else if (project.defaultFigmaUrl) {
                    setSelectedFigmaProject({
                      id: project.id,
                      title: project.title,
                      defaultFigmaUrl: project.defaultFigmaUrl,
                    });
                  } else if (project.link.startsWith('http')) {
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  } else if (project.link.startsWith('#')) {
                    const el = document.getElementById(project.link.substring(1));
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-neutral-950/80 border border-neutral-800/80 rounded-2xl overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)] group h-full flex flex-col justify-between"
              >
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  id={`project-img-container-${project.id}`}
                >
                  <img
                    id={`project-img-${project.id}`}
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-neutral-800 text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow" id={`project-info-${project.id}`}>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 font-sans text-sm font-normal mb-6">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 mt-auto">
                    {project.hasCaseStudy && (
                      <button
                        id={`project-case-study-${project.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          openCareerFlowCaseStudy();
                        }}
                        className="inline-flex items-center space-x-1.5 text-xs font-display font-bold uppercase tracking-widest text-cyan-400 hover:text-cyan-300 transition-colors duration-300 cursor-pointer"
                      >
                        <BookOpen size={13} />
                        <span>View Case Study</span>
                      </button>
                    )}

                    {project.link && project.link !== '#contact' && (
                      <a
                        id={`project-link-${project.id}`}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center space-x-1 text-xs font-display font-bold uppercase tracking-widest transition-colors duration-300 group/link ${
                          project.hasCaseStudy
                            ? 'text-neutral-300 hover:text-white'
                            : 'text-cyan-400 hover:text-cyan-300'
                        }`}
                      >
                        <span>Live Web</span>
                        <ArrowUpRight
                          size={13}
                          className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                        />
                      </a>
                    )}

                    {project.defaultFigmaUrl && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFigmaProject({
                            id: project.id,
                            title: project.title,
                            defaultFigmaUrl: project.defaultFigmaUrl!,
                          });
                        }}
                        className="inline-flex items-center space-x-1.5 text-xs font-display font-semibold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors duration-300 group/figma cursor-pointer"
                      >
                        <span>Figma Design</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 group-hover/figma:scale-125 transition-transform duration-300" />
                      </button>
                    )}
                  </div>
                </div>
              </ThreeDCard>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedFigmaProject && (
        <FigmaModal
          isOpen={!!selectedFigmaProject}
          onClose={() => setSelectedFigmaProject(null)}
          projectName={selectedFigmaProject.title}
          projectId={selectedFigmaProject.id}
          defaultFigmaUrl={selectedFigmaProject.defaultFigmaUrl}
        />
      )}
      <AnimatePresence>
        {isCareerFlowCaseStudyOpen && (
          <CareerFlowCaseStudy onClose={closeCareerFlowCaseStudy} />
        )}
      </AnimatePresence>
    </section>
  );
}
