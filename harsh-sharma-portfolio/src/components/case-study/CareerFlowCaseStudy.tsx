import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  FileText,
  Flag,
  GitBranch,
  Kanban,
  Layers,
  LayoutDashboard,
  Lightbulb,
  List,
  ListChecks,
  Maximize2,
  Menu,
  MessageSquare,
  Monitor,
  Navigation,
  Palette,
  Search,
  Sliders,
  Smile,
  Sparkles,
  Table2,
  Target,
  Users,
  Workflow,
  X,
  Zap,
  ZapOff,
} from 'lucide-react';

import realDashboardImg from '../../assets/images/cf_real_dashboard.png';
import realPipelineImg from '../../assets/images/cf_real_pipeline.png';
import realApplicationsImg from '../../assets/images/cf_real_applications.png';
import realResumeImg from '../../assets/images/cf_real_resume.png';
import realInterviewsImg from '../../assets/images/cf_real_interviews.png';
import realCrmImg from '../../assets/images/cf_real_crm.png';
import realAnalyticsImg from '../../assets/images/cf_real_analytics.png';
import realCoachImg from '../../assets/images/cf_real_coach.png';
import problemIllustrationImg from '../../assets/images/careerflow_problem_illustration_1798525578738.jpg';

import {
  CAREERFLOW_URL,
  COMPETITOR_MATRIX,
  COMPETITORS,
  CORE_FEATURES,
  DESIGN_COLORS,
  EXPERIENCE_NEEDS,
  FeatureItem,
  FLOW_ROW_1,
  FLOW_ROW_2,
  FLOW_ROW_3,
  FUNCTIONAL_NEEDS,
  FUTURE_SCOPE,
  GENERAL_OBSERVATIONS,
  GoalItem,
  IA_SECTIONS,
  NAV_SECTIONS,
  PAIN_POINTS,
  PIPELINE_STAGES,
  PRODUCT_OBSERVATIONS,
  PROJECT_GOALS,
  RESEARCH_TOPICS,
  TOC_SECTIONS,
  TOCItem,
  UX_IMPROVEMENTS,
  UX_OPPORTUNITIES,
} from './careerflowData';

interface CareerFlowCaseStudyProps {
  onClose?: () => void;
  standalone?: boolean;
}

interface ScreenShotItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const REAL_SCREENS: ScreenShotItem[] = [
  {
    id: 'dashboard',
    title: 'Executive Overview Dashboard',
    subtitle: 'Central view for total applications, active pipeline stages, response rate, and upcoming interviews.',
    image: realDashboardImg,
  },
  {
    id: 'pipeline',
    title: 'Smart Job Pipeline',
    subtitle: 'Visual Kanban columns tracking applications across 11 stages with tag filters and quick next-stage controls.',
    image: realPipelineImg,
  },
  {
    id: 'applications',
    title: 'Applications Database',
    subtitle: 'Structured table showing company, location, stage selector, salary range, recruiter, resume variant, and ATS score.',
    image: realApplicationsImg,
  },
  {
    id: 'resume',
    title: 'Resume & ATS AI Analyzer',
    subtitle: 'Upload resume files, compare against job descriptions, inspect keyword gaps, and manage resume versions.',
    image: realResumeImg,
  },
  {
    id: 'interviews',
    title: 'Interviews & Prep Hub',
    subtitle: 'Scheduled rounds paired with preparation checklists, meeting links, and interview notes.',
    image: realInterviewsImg,
  },
  {
    id: 'crm',
    title: 'Recruiter Relationship CRM',
    subtitle: 'Recruiter directory with personal notes, communication logs, follow-up dates, and email draft tools.',
    image: realCrmImg,
  },
  {
    id: 'analytics',
    title: 'Job Source Analytics',
    subtitle: 'Charts comparing application volume and interview callbacks across job portals and referrals.',
    image: realAnalyticsImg,
  },
  {
    id: 'coach',
    title: 'AI Career Coach',
    subtitle: 'Guided chat workspace with quick prompts and document attachment for follow-ups and prep advice.',
    image: realCoachImg,
  },
];

function renderFeatureIcon(icon: FeatureItem['icon']) {
  const props = { size: 18, strokeWidth: 1.75 };
  switch (icon) {
    case 'layout':
      return <LayoutDashboard {...props} />;
    case 'kanban':
      return <Kanban {...props} />;
    case 'list':
      return <ListChecks {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'message-square':
      return <MessageSquare {...props} />;
  }
}

function renderGoalIcon(icon: GoalItem['icon']) {
  const props = { size: 18, strokeWidth: 1.75 };
  switch (icon) {
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'navigation':
      return <Navigation {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'smile':
      return <Smile {...props} />;
  }
}

function renderTOCIcon(icon: TOCItem['icon'], isActive: boolean) {
  const props = {
    size: 14,
    strokeWidth: 1.85,
    className: isActive ? 'text-[#A78BFA] shrink-0' : 'text-neutral-500 shrink-0 group-hover:text-neutral-300',
  };
  switch (icon) {
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'alert':
      return <AlertCircle {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'table':
      return <Table2 {...props} />;
    case 'zap-off':
      return <ZapOff {...props} />;
    case 'lightbulb':
      return <Lightbulb {...props} />;
    case 'check-square':
      return <CheckSquare {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'monitor':
      return <Monitor {...props} />;
    case 'sliders':
      return <Sliders {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'flag':
      return <Flag {...props} />;
  }
}

export default function CareerFlowCaseStudy({
  onClose,
  standalone = false,
}: CareerFlowCaseStudyProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [readProgress, setReadProgress] = useState(0);
  const [showMobileTOC, setShowMobileTOC] = useState(false);
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);
  const [previewFullscreen, setPreviewFullscreen] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [featuredScreenIndex, setFeaturedScreenIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousTitle = document.title;
    document.body.style.overflow = 'hidden';
    document.title = 'CareerFlow — UX Case Study';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else if (previewFullscreen) {
          setPreviewFullscreen(false);
        } else if (showMobileTOC) {
          setShowMobileTOC(false);
        } else if (!standalone && onClose) {
          onClose();
        }
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % REAL_SCREENS.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + REAL_SCREENS.length) % REAL_SCREENS.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (!standalone) {
        document.title = previousTitle;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, standalone, lightboxIndex, previewFullscreen, showMobileTOC]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = Math.max(scrollHeight - clientHeight, 1);
      setReadProgress(Math.min(100, Math.round((scrollTop / maxScroll) * 100)));

      let currentId = TOC_SECTIONS[0].id;
      for (const sec of TOC_SECTIONS) {
        const el = container.querySelector(`#cs-${sec.id}`) as HTMLElement | null;
        if (el && el.offsetTop - 160 <= scrollTop) {
          currentId = sec.id;
        }
      }
      setActiveSection(currentId);
    };

    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJump = (sectionId: string) => {
    const container = scrollContainerRef.current;
    const target = container?.querySelector(`#cs-${sectionId}`) as HTMLElement | null;
    if (container && target) {
      setActiveSection(sectionId);
      setShowMobileTOC(false);
      container.scrollTo({
        top: target.offsetTop - 32,
        behavior: 'smooth',
      });
    }
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => undefined);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  const activeScreen = REAL_SCREENS[featuredScreenIndex];

  const handleScrollToTop = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setActiveSection('overview');
      setShowMobileTOC(false);
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const caseStudyContent = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9000] bg-[#060608] text-neutral-100 flex flex-col"
      role={standalone ? undefined : 'dialog'}
      aria-modal={standalone ? undefined : true}
      aria-label="CareerFlow UX Case Study"
    >
      {/* Top Bar — 3-Zone Contract */}
      <header className="shrink-0 h-16 px-4 sm:px-6 lg:px-8 bg-[#060608]/95 backdrop-blur-md border-b border-white/[0.08] flex items-center justify-between gap-6 z-30 relative">
        <div className="flex items-center gap-3 shrink-0">
          {standalone ? (
            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-2 text-sm font-display font-bold text-white hover:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D5DFC] rounded-md px-1 py-1"
            >
              <span className="h-2 w-2 rounded-full bg-[#6D5DFC]" aria-hidden="true" />
              <span>CareerFlow</span>
              <span className="hidden sm:inline font-sans font-normal text-neutral-400 text-xs">
                UX Case Study
              </span>
            </button>
          ) : (
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D5DFC] rounded-md px-1 py-1"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Back to Portfolio</span>
              <span className="sm:hidden">Back</span>
            </button>
          )}

          <button
            onClick={() => setShowMobileTOC(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/[0.06] border border-white/10 text-xs font-medium text-neutral-200 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Open sections menu"
          >
            <Menu size={14} />
            <span>Sections</span>
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-400">
          {NAV_SECTIONS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleJump(item.id)}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                activeSection === item.id
                  ? 'text-white border-b border-[#6D5DFC]'
                  : 'hover:text-white border-b border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          href={CAREERFLOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D5DFC] hover:bg-[#5b4be0] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>Live Site</span>
          <ArrowUpRight size={15} />
        </a>
      </header>

      {/* Main Layout: Persistent Side Table of Contents + Scrollable Case Study */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Desktop Side Table of Contents */}
        <aside
          className="hidden lg:flex flex-col w-[268px] shrink-0 bg-[#08080c] border-r border-white/[0.07] h-full overflow-hidden"
          aria-label="Case study sections"
        >
          <div className="px-5 pt-5 pb-4 border-b border-white/[0.07]">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-display font-semibold text-white flex items-center gap-2">
                <List size={14} className="text-[#8B5CF6]" />
                <span>Case Study Contents</span>
              </span>
              <span className="font-mono text-neutral-400 tabular-nums">{readProgress}%</span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full bg-[#6D5DFC] transition-all duration-150 rounded-full"
                style={{ width: `${readProgress}%` }}
              />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
            {TOC_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleJump(item.id)}
                  className={`group w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#6D5DFC]/15 text-white font-semibold'
                      : 'text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-100'
                  }`}
                >
                  {renderTOCIcon(item.icon, isActive)}
                  <span className="font-mono text-[11px] tabular-nums text-neutral-500 shrink-0">
                    {item.number}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/[0.07] bg-white/[0.015]">
            <p className="text-[11px] text-neutral-400 leading-snug">
              17 sections · Real screens from live CareerFlow app
            </p>
          </div>
        </aside>

        {/* Scrollable Case Study Content */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto scroll-smooth">
          <article className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 pb-28">
            {/* 01. Project Overview */}
            <section id="cs-overview" className="pt-12 sm:pt-16 pb-20 border-b border-white/[0.07]">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3.5">01. Project Overview</p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
                  CareerFlow - AI-Powered Job Application Tracking SaaS
                </h1>
                <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                  A web-based workspace that helps job seekers track applications, organize resumes, prepare for interviews, and manage recruiter follow-ups—all in one clean place.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-neutral-400">
                  <span>UX Case Study</span>
                  <span aria-hidden="true">·</span>
                  <span>Role: UI/UX Designer & Product Builder</span>
                  <span aria-hidden="true">·</span>
                  <span>Responsive Web App</span>
                  <span aria-hidden="true">·</span>
                  <span>Live Product</span>
                </div>
              </div>

              <button
                onClick={() => setLightboxIndex(0)}
                className="mt-10 block w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0d0e14] cursor-zoom-in group text-left"
                title="Click to inspect full screenshot"
              >
                <div className="relative">
                  <img
                    src={realDashboardImg}
                    alt="Real screenshot of the live CareerFlow Dashboard"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover"
                  />
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md text-xs font-medium text-white inline-flex items-center gap-1.5">
                    <Maximize2 size={13} />
                    <span>Expand screenshot</span>
                  </div>
                </div>
              </button>
              <p className="mt-3 text-xs sm:text-sm text-neutral-500">
                Real screenshot of the live CareerFlow Executive Overview Dashboard (displays sample demo data).
              </p>
            </section>

            {/* 02. Product Background */}
            <section id="cs-background" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">02. Product Background</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  What CareerFlow does today
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Instead of splitting job hunting across notes, calendars, and email folders, CareerFlow groups every core task into eight focused sections inside one sidebar.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CORE_FEATURES.map((feature) => (
                  <div
                    key={feature.id}
                    className="p-5 rounded-xl bg-white/[0.025] border border-white/[0.08] flex flex-col gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#6D5DFC]/15 text-[#A78BFA] flex items-center justify-center shrink-0">
                      {renderFeatureIcon(feature.icon)}
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Problem Statement */}
            <section id="cs-problem" className="py-20 border-b border-white/[0.07]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-sm font-medium text-[#8B5CF6]">03. Problem Statement</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                    “Wait, did I already apply here?”
                  </h2>
                  <p className="text-neutral-300 leading-relaxed">
                    When you apply to lots of jobs, it gets hard to remember where you applied, which resume you sent, and who replied.
                  </p>
                  <p className="text-neutral-300 leading-relaxed">
                    Your details end up spread across emails, spreadsheets, notes, and browser tabs. Keeping track of everything takes extra time and causes stress.
                  </p>
                  <p className="text-neutral-400 leading-relaxed">
                    Job seekers need one simple place to track every application, resume, recruiter message, and interview date.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0b0c10]">
                    <img
                      src={problemIllustrationImg}
                      alt="Illustration of a job seeker juggling browser tabs, emails, resumes, calendar notes, and spreadsheets"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 04. Project Goals */}
            <section id="cs-goals" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">04. Project Goals</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  What this project aims to improve
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROJECT_GOALS.map((goal) => (
                  <div
                    key={goal.title}
                    className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] flex flex-col gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/[0.06] text-neutral-200 flex items-center justify-center">
                      {renderGoalIcon(goal.icon)}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{goal.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{goal.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 05. Secondary Research */}
            <section id="cs-research" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">05. Secondary Research</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Areas reviewed before shaping improvements
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Research looked at online articles, job search workflow guides, and popular job tracking platforms to understand everyday user habits.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {RESEARCH_TOPICS.map((topic, idx) => (
                  <div
                    key={topic.title}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col gap-2.5"
                  >
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{topic.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06. Research Observations */}
            <section id="cs-observations" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">06. Research Observations</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Patterns noticed in research and in the live product
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white mb-5 pb-3 border-b border-white/10">
                    General Research Observations
                  </h3>
                  <div className="space-y-3.5">
                    {GENERAL_OBSERVATIONS.map((obs) => (
                      <div
                        key={obs.title}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] flex items-start gap-3.5"
                      >
                        <Search size={17} className="text-neutral-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-semibold text-white">{obs.title}</h4>
                          <p className="mt-1 text-sm text-neutral-400 leading-relaxed">
                            {obs.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-white mb-5 pb-3 border-b border-white/10">
                    Existing CareerFlow Observations
                  </h3>
                  <div className="space-y-3.5">
                    {PRODUCT_OBSERVATIONS.map((obs) => (
                      <div
                        key={obs.title}
                        className="p-4 rounded-xl bg-[#6D5DFC]/[0.05] border border-[#6D5DFC]/20 flex items-start gap-3.5"
                      >
                        <Layers size={17} className="text-[#A78BFA] shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-semibold text-white">{obs.title}</h4>
                          <p className="mt-1 text-sm text-neutral-300 leading-relaxed">
                            {obs.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 07. Competitive Analysis — Simple Clean Table */}
            <section id="cs-competitive" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">07. Competitive Analysis</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  How Teal, Huntr, and Simplify compare
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  A simple look at what each platform offers and how they focus on different parts of a job search.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0c12]">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/10">
                      <th className="py-3.5 px-5 text-xs font-semibold text-neutral-300">Feature</th>
                      {COMPETITORS.map((comp) => (
                        <th
                          key={comp.name}
                          className="py-3.5 px-5 text-sm font-display font-semibold text-white"
                        >
                          {comp.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07] text-sm">
                    <tr className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-5 font-medium text-neutral-200">Main focus</td>
                      {COMPETITORS.map((comp) => (
                        <td key={comp.name} className="py-3.5 px-5 text-neutral-400">
                          {comp.tagline}
                        </td>
                      ))}
                    </tr>
                    {COMPETITOR_MATRIX.map((row) => (
                      <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-5 font-medium text-neutral-200">{row.feature}</td>
                        <td className="py-3.5 px-5 text-neutral-400">
                          <span className="text-neutral-200">{row.teal.label}</span> — {row.teal.detail}
                        </td>
                        <td className="py-3.5 px-5 text-neutral-400">
                          <span className="text-neutral-200">{row.huntr.label}</span> — {row.huntr.detail}
                        </td>
                        <td className="py-3.5 px-5 text-neutral-400">
                          <span className="text-neutral-200">{row.simplify.label}</span> — {row.simplify.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 08. Key Pain Points */}
            <section id="cs-pain-points" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">08. Key Pain Points</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Main friction points noticed during review
                </h2>
                <p className="mt-3 text-sm text-neutral-400">
                  Based on secondary research and product inspection rather than direct user interviews.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PAIN_POINTS.map((point) => (
                  <div
                    key={point.number}
                    className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] flex flex-col gap-3"
                  >
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {point.number}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{point.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{point.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 09. UX Opportunities */}
            <section id="cs-opportunities" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">09. UX Opportunities</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Problem to possible solution
                </h2>
              </div>

              <div className="space-y-4">
                {UX_OPPORTUNITIES.map((item) => (
                  <div
                    key={item.problem}
                    className="p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center"
                  >
                    <div className="lg:col-span-5">
                      <p className="text-xs text-neutral-500 mb-1">Problem</p>
                      <p className="text-sm sm:text-base text-neutral-200">{item.problem}</p>
                    </div>
                    <div className="hidden lg:flex lg:col-span-1 justify-center text-neutral-500">
                      <ArrowRight size={18} />
                    </div>
                    <div className="lg:col-span-6">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="text-xs text-neutral-500">Solution</span>
                        <span
                          className={`text-xs font-medium ${
                            item.status === 'Exists' ? 'text-emerald-400' : 'text-[#A78BFA]'
                          }`}
                        >
                          {item.status === 'Exists' ? 'In current product' : 'Proposed improvement'}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-white">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 10. User Requirements */}
            <section id="cs-requirements" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">10. User Requirements</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  What people need from a tracking platform
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-7 rounded-xl bg-white/[0.025] border border-white/[0.08]">
                  <h3 className="font-display text-xl font-semibold text-white mb-5">
                    Functional Needs
                  </h3>
                  <ul className="space-y-3.5">
                    {FUNCTIONAL_NEEDS.map((need) => (
                      <li
                        key={need}
                        className="flex items-start gap-3 text-sm sm:text-base text-neutral-300"
                      >
                        <Check size={16} className="text-[#8B5CF6] shrink-0 mt-1" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-7 rounded-xl bg-white/[0.025] border border-white/[0.08]">
                  <h3 className="font-display text-xl font-semibold text-white mb-5">
                    Easy-to-Use Experience
                  </h3>
                  <ul className="space-y-3.5">
                    {EXPERIENCE_NEEDS.map((need) => (
                      <li
                        key={need}
                        className="flex items-start gap-3 text-sm sm:text-base text-neutral-300"
                      >
                        <Check size={16} className="text-neutral-400 shrink-0 mt-1" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 11. Information Architecture */}
            <section id="cs-architecture" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">
                  11. Information Architecture
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  How CareerFlow sections are organized
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Mapped directly from the actual sidebar navigation inside the live CareerFlow web app.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="px-6 py-3 rounded-xl bg-[#6D5DFC] text-white font-display font-semibold text-sm sm:text-base">
                  CareerFlow Web App
                </div>
                <div className="w-px h-8 bg-white/15" aria-hidden="true" />
                <div className="w-full h-px bg-white/15 hidden lg:block" aria-hidden="true" />

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 lg:mt-6">
                  {IA_SECTIONS.map((node) => (
                    <div
                      key={node.name}
                      className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08]"
                    >
                      <h3 className="font-display text-sm font-semibold text-white mb-2.5">
                        {node.name}
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-400">
                        {node.children.map((child) => (
                          <li key={child} className="leading-snug">
                            {child}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/[0.07]">
                <h3 className="font-display text-sm font-semibold text-neutral-200 mb-4">
                  Actual 11-Stage Job Pipeline
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs sm:text-sm text-neutral-400">
                  {PIPELINE_STAGES.map((stage, i) => (
                    <span key={stage} className="inline-flex items-center gap-2.5">
                      <span className="text-neutral-200">{stage}</span>
                      {i < PIPELINE_STAGES.length - 1 && (
                        <ArrowRight
                          size={13}
                          className="text-neutral-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 12. User Flow — Connected Proper Flowchart Diagram */}
            <section id="cs-user-flow" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">12. User Flow</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  How a user adds and tracks a job application
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Follow the step-by-step path from opening CareerFlow to updating progress on the pipeline. Only the final reminder node is proposed.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#0b0c12] border border-white/10">
                {/* Flowchart Legend */}
                <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400 mb-8 pb-5 border-b border-white/[0.07]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-6 h-0.5 bg-[#6D5DFC] rounded-full" />
                    <span className="text-neutral-200 font-medium">Current product flow</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-6 border-t-2 border-dashed border-[#A78BFA]" />
                    <span className="text-[#A78BFA] font-medium">Proposed future step</span>
                  </span>
                </div>

                {/* Row 1: Start -> Open CareerFlow -> Applications -> Click Add Job */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-3">
                  {FLOW_ROW_1.map((node, idx) => (
                    <div key={node.id} className="contents">
                      <div
                        className={`p-4 border text-center md:text-left transition-colors ${
                          idx === 0
                            ? 'rounded-full bg-[#6D5DFC] border-[#6D5DFC] text-white'
                            : 'rounded-xl bg-white/[0.03] border-white/15 text-white'
                        }`}
                      >
                        <p
                          className={`font-mono text-[11px] tabular-nums mb-1 ${
                            idx === 0 ? 'text-white/80' : 'text-neutral-500'
                          }`}
                        >
                          Step {node.step}
                        </p>
                        <p className="font-display text-sm font-bold leading-snug">{node.label}</p>
                        <p
                          className={`text-xs mt-1 leading-snug ${
                            idx === 0 ? 'text-white/85' : 'text-neutral-400'
                          }`}
                        >
                          {node.sublabel}
                        </p>
                      </div>
                      {idx < FLOW_ROW_1.length - 1 && (
                        <div className="flex justify-center text-[#8B5CF6]" aria-hidden="true">
                          <ArrowRight size={18} className="hidden md:block shrink-0" />
                          <ArrowDown size={18} className="md:hidden shrink-0" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Clean Elbow Connector Row 1 -> Row 2 */}
                <div className="hidden md:block my-2" aria-hidden="true">
                  <svg viewBox="0 0 1000 54" className="w-full h-12 overflow-visible" fill="none">
                    <path
                      d="M 885 0 L 885 26 L 115 26 L 115 48"
                      stroke="#6D5DFC"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 109 42 L 115 50 L 121 42"
                      stroke="#6D5DFC"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex md:hidden justify-center my-3 text-[#8B5CF6]" aria-hidden="true">
                  <ArrowDown size={18} />
                </div>

                {/* Row 2: Fill Details -> Save Record -> View in Pipeline -> Update Stage */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-3">
                  {FLOW_ROW_2.map((node, idx) => (
                    <div key={node.id} className="contents">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/15 text-center md:text-left">
                        <p className="font-mono text-[11px] tabular-nums text-neutral-500 mb-1">
                          Step {node.step}
                        </p>
                        <p className="font-display text-sm font-bold text-white leading-snug">
                          {node.label}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1 leading-snug">{node.sublabel}</p>
                      </div>
                      {idx < FLOW_ROW_2.length - 1 && (
                        <div className="flex justify-center text-[#8B5CF6]" aria-hidden="true">
                          <ArrowRight size={18} className="hidden md:block shrink-0" />
                          <ArrowDown size={18} className="md:hidden shrink-0" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Clean Elbow Connector Row 2 -> Row 3 */}
                <div className="hidden md:block my-2" aria-hidden="true">
                  <svg viewBox="0 0 1000 54" className="w-full h-12 overflow-visible" fill="none">
                    <path
                      d="M 885 0 L 885 26 L 260 26 L 260 48"
                      stroke="#6D5DFC"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 254 42 L 260 50 L 266 42"
                      stroke="#6D5DFC"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex md:hidden justify-center my-3 text-[#8B5CF6]" aria-hidden="true">
                  <ArrowDown size={18} />
                </div>

                {/* Row 3: Track Progress (Current End) ---> Auto Follow-Up Nudge (Proposed) */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:max-w-2xl md:mx-auto items-center">
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-between gap-2 mb-1">
                      <span className="font-mono text-[11px] tabular-nums text-emerald-300">
                        Step {FLOW_ROW_3[0].step}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
                        <CheckCircle2 size={12} />
                        <span>Live</span>
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-white leading-snug">
                      {FLOW_ROW_3[0].label}
                    </p>
                    <p className="text-xs text-neutral-300 mt-1 leading-snug">
                      {FLOW_ROW_3[0].sublabel}
                    </p>
                  </div>

                  <div className="flex items-center justify-center text-[#A78BFA]" aria-hidden="true">
                    <div className="hidden md:flex items-center">
                      <span className="w-8 border-t-2 border-dashed border-[#A78BFA]" />
                      <ArrowRight size={16} className="-ml-1.5" />
                    </div>
                    <ArrowDown size={18} className="md:hidden" />
                  </div>

                  <div className="p-4 rounded-xl bg-[#6D5DFC]/[0.07] border border-dashed border-[#A78BFA]/70 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-between gap-2 mb-1">
                      <span className="font-mono text-[11px] tabular-nums text-[#A78BFA]">
                        Step {FLOW_ROW_3[1].step}
                      </span>
                      <span className="text-[11px] font-medium text-[#A78BFA]">Proposed</span>
                    </div>
                    <p className="font-display text-sm font-bold text-white leading-snug">
                      {FLOW_ROW_3[1].label}
                    </p>
                    <p className="text-xs text-neutral-300 mt-1 leading-snug">
                      {FLOW_ROW_3[1].sublabel}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 13. Design System */}
            <section id="cs-design-system" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">13. Design System</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Actual styles used in CareerFlow
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Tokens inspected from the live CareerFlow web application: dark navy navigation rail, clean light canvas, violet primary actions, and crisp slate typography.
                </p>
              </div>

              <div className="mb-12">
                <h3 className="font-display text-lg font-semibold text-white mb-5">Color Palette</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {DESIGN_COLORS.map((swatch) => (
                    <button
                      key={swatch.hex}
                      onClick={() => handleCopyHex(swatch.hex)}
                      className="text-left rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-white/25 transition-colors cursor-pointer"
                      title={`Copy ${swatch.hex}`}
                    >
                      <div
                        className="h-20 w-full flex items-end justify-between p-3"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        <span
                          className={`font-mono text-xs font-medium ${
                            swatch.lightText ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-semibold text-white">{swatch.name}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">{swatch.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                <h3 className="text-sm font-semibold text-[#6D5DFC] mb-6">Typography</h3>
                <div className="divide-y divide-slate-200">
                  <div className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}
                    >
                      Welcome back
                    </p>
                    <span className="font-mono text-xs text-slate-500">Page heading · Bold</span>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p
                      className="text-2xl font-bold tracking-tight text-[#0F172A]"
                      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}
                    >
                      Section heading
                    </p>
                    <span className="font-mono text-xs text-slate-500">Section title · Bold</span>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p
                      className="text-lg font-semibold text-[#111827]"
                      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}
                    >
                      Card title
                    </p>
                    <span className="font-mono text-xs text-slate-500">Card header · SemiBold</span>
                  </div>
                  <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p
                      className="text-sm font-medium text-[#334155]"
                      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}
                    >
                      Navigation and labels
                    </p>
                    <span className="font-mono text-xs text-slate-500">UI labels · Medium</span>
                  </div>
                  <div className="py-4 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p
                      className="text-xs sm:text-sm text-[#475569]"
                      style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif' }}
                    >
                      Body text and table details
                    </p>
                    <span className="font-mono text-xs text-slate-500">Body / table · Regular</span>
                  </div>
                </div>
                <p className="mt-6 pt-5 border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Bold headings, small body text. Inter and Plus Jakarta Sans are loaded, but the screens currently show the device’s system font.
                </p>
              </div>

              {/* Buttons, Cards, Icons, Navigation, Spacing and corners */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Buttons */}
                <div className="p-6 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                  <h3 className="text-sm font-semibold text-[#6D5DFC] mb-5">Buttons</h3>
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="px-4 py-2 rounded-lg bg-[#6D5DFC] text-white text-sm font-semibold">
                      + Add Job
                    </span>
                    <span className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-sm font-medium">
                      Run Scan
                    </span>
                    <span className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-[#111827] text-sm font-medium">
                      Export CSV
                    </span>
                    <span className="px-3.5 py-2 rounded-lg bg-[#6D5DFC]/10 text-[#6D5DFC] text-sm font-medium">
                      Ask AI Coach
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Solid violet buttons drive primary actions like adding jobs, while bordered white buttons handle secondary actions.
                  </p>
                </div>

                {/* Cards */}
                <div className="p-6 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                  <h3 className="text-sm font-semibold text-[#6D5DFC] mb-5">Cards</h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-4 rounded-xl bg-white border border-slate-200">
                      <p className="text-xs text-slate-500">Total Apps</p>
                      <p className="text-2xl font-bold text-[#0F172A] mt-1 tabular-nums">10</p>
                      <p className="text-[11px] text-emerald-600 mt-1">Active workspace</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-slate-200">
                      <p className="text-xs font-semibold text-[#0F172A]">Pipeline Card</p>
                      <p className="text-[11px] text-slate-500 mt-1">Company · Role title</p>
                      <p className="text-[11px] text-[#6D5DFC] font-medium mt-2">ATS 88%</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Clean white containers with soft hairline borders keep stats and job records separated on the light canvas.
                  </p>
                </div>

                {/* Icons */}
                <div className="p-6 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                  <h3 className="text-sm font-semibold text-[#6D5DFC] mb-5">Icons</h3>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 mb-4">
                    {[
                      { icon: LayoutDashboard, label: 'Dash' },
                      { icon: Kanban, label: 'Board' },
                      { icon: ListChecks, label: 'Apps' },
                      { icon: FileText, label: 'Resume' },
                      { icon: Calendar, label: 'Prep' },
                      { icon: Users, label: 'CRM' },
                      { icon: BarChart3, label: 'Stats' },
                      { icon: MessageSquare, label: 'Coach' },
                    ].map(({ icon: IconComp, label }) => (
                      <div key={label} className="flex flex-col items-center gap-1.5">
                        <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#334155]">
                          <IconComp size={16} strokeWidth={1.75} />
                        </div>
                        <span className="text-[10px] text-slate-500">{label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Simple outline icons with a consistent 1.75px stroke weight across sidebar items, cards, and toolbars.
                  </p>
                </div>

                {/* Navigation */}
                <div className="p-6 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                  <h3 className="text-sm font-semibold text-[#6D5DFC] mb-5">Navigation</h3>
                  <div className="rounded-xl bg-[#0F172A] p-3 text-slate-300 space-y-1 mb-4">
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#6D5DFC]/20 text-white text-xs font-semibold">
                      <LayoutDashboard size={14} className="text-[#A78BFA]" />
                      <span>Dashboard</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 text-xs">
                      <Kanban size={14} />
                      <span>Job Pipeline</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 text-xs">
                      <ListChecks size={14} />
                      <span>Applications</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Persistent dark navy left sidebar rail with subtle violet active highlights separates navigation from main content.
                  </p>
                </div>

                {/* Spacing and corners */}
                <div className="lg:col-span-2 p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] text-[#111827] border border-white/10">
                  <h3 className="text-sm font-semibold text-[#6D5DFC] mb-6">Spacing and corners</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A] mb-3">Spacing Scale (4px base)</p>
                      <div className="space-y-2.5">
                        {[
                          { px: '4px', width: 'w-2' },
                          { px: '8px', width: 'w-4' },
                          { px: '12px', width: 'w-6' },
                          { px: '16px', width: 'w-10' },
                          { px: '24px', width: 'w-16' },
                          { px: '32px', width: 'w-24' },
                        ].map((s) => (
                          <div key={s.px} className="flex items-center gap-3 text-xs">
                            <span className="font-mono text-slate-500 w-10 tabular-nums">{s.px}</span>
                            <span className={`h-2.5 rounded-sm bg-[#6D5DFC] ${s.width}`} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#0F172A] mb-3">Corner Radius</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { label: '8px', role: 'Inputs & btns', cls: 'rounded-lg' },
                          { label: '12px', role: 'Inner cards', cls: 'rounded-xl' },
                          { label: '16px', role: 'Main panels', cls: 'rounded-2xl' },
                          { label: 'Full', role: 'Avatars', cls: 'rounded-full' },
                        ].map((r) => (
                          <div key={r.label} className="flex flex-col items-center text-center gap-2">
                            <div
                              className={`w-14 h-14 bg-white border-2 border-[#6D5DFC]/60 ${r.cls}`}
                            />
                            <div>
                              <p className="font-mono text-xs font-semibold text-[#0F172A]">{r.label}</p>
                              <p className="text-[11px] text-slate-500">{r.role}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 14. UI Design — All 8 Real Screenshots */}
            <section id="cs-ui-design" className="py-20 border-b border-white/[0.07]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[#8B5CF6] mb-3">14. UI Design</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    Real screens from CareerFlow
                  </h2>
                  <p className="mt-4 text-neutral-300 leading-relaxed">
                    Every screen below is captured directly from the live CareerFlow web app (showing built-in sample demo entries, not real user results). Click any screenshot to inspect it full screen.
                  </p>
                </div>
                <a
                  href={CAREERFLOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A78BFA] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open live app</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>

              {/* Interactive Tab Selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5">
                {REAL_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    onClick={() => setFeaturedScreenIndex(idx)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      featuredScreenIndex === idx
                        ? 'bg-[#6D5DFC] text-white'
                        : 'bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {screen.title.split(' ')[0] === 'Executive'
                      ? 'Dashboard'
                      : screen.title.split(' ')[0] === 'Smart'
                        ? 'Job Pipeline'
                        : screen.title.split(' ')[0] === 'Job'
                          ? 'Analytics'
                          : screen.title.split(' ')[0] === 'AI'
                            ? 'AI Coach'
                            : screen.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Featured Large Screen */}
              <div className="mb-10">
                <button
                  onClick={() => setLightboxIndex(featuredScreenIndex)}
                  className="block w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0d0e14] cursor-zoom-in group text-left"
                >
                  <div className="relative">
                    <img
                      src={activeScreen.image}
                      alt={activeScreen.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover"
                    />
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md text-xs font-medium text-white inline-flex items-center gap-1.5">
                      <Maximize2 size={13} />
                      <span>Full screen</span>
                    </div>
                  </div>
                </button>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {activeScreen.title}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-0.5">{activeScreen.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        setFeaturedScreenIndex(
                          (featuredScreenIndex - 1 + REAL_SCREENS.length) % REAL_SCREENS.length
                        )
                      }
                      aria-label="Previous screen"
                      className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 cursor-pointer transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="font-mono text-xs text-neutral-400 tabular-nums px-1">
                      {featuredScreenIndex + 1} / {REAL_SCREENS.length}
                    </span>
                    <button
                      onClick={() =>
                        setFeaturedScreenIndex((featuredScreenIndex + 1) % REAL_SCREENS.length)
                      }
                      aria-label="Next screen"
                      className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 cursor-pointer transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* All 8 Screens Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {REAL_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="group text-left rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-[#6D5DFC]/50 transition-colors cursor-zoom-in"
                  >
                    <div className="overflow-hidden border-b border-white/[0.08]">
                      <img
                        src={screen.image}
                        alt={screen.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-display text-sm font-semibold text-white">
                        {screen.title}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        {screen.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Opt-in Live Interactive Embed */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                <div className="px-5 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Try the live CareerFlow app
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                      Load the interactive website directly inside this page.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {showLiveEmbed && (
                      <button
                        onClick={() => setPreviewFullscreen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        title="Open live preview full screen"
                      >
                        <Maximize2 size={14} />
                        <span>Full Screen</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowLiveEmbed((prev) => {
                          if (prev) setPreviewFullscreen(false);
                          return !prev;
                        });
                      }}
                      className="px-4 py-2 rounded-lg bg-[#6D5DFC] hover:bg-[#5b4be0] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {showLiveEmbed ? 'Hide Live Preview' : 'Load Live Preview'}
                    </button>
                  </div>
                </div>

                {showLiveEmbed && (
                  <div className="p-3 sm:p-5 bg-[#040406]">
                    <div className="w-full h-[72vh] min-h-[560px] rounded-xl overflow-hidden border border-white/15 bg-[#F8FAFC]">
                      <iframe
                        title="CareerFlow Live Website"
                        src={CAREERFLOW_URL}
                        className="w-full h-full border-0 bg-[#F8FAFC]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* 15. Key UX Improvements */}
            <section id="cs-improvements" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">15. Key UX Improvements</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Current experience vs proposed improvements
                </h2>
                <p className="mt-3 text-sm text-neutral-400">
                  All proposed items below are future design ideas—not yet implemented.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {UX_IMPROVEMENTS.map((item) => (
                  <div
                    key={item.area}
                    className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] flex flex-col gap-4"
                  >
                    <h3 className="font-display text-base font-semibold text-white">{item.area}</h3>
                    <div className="space-y-3 text-sm">
                      <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <p className="text-xs text-neutral-500 mb-1">Before (Current)</p>
                        <p className="text-neutral-300 leading-relaxed">{item.current}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-[#6D5DFC]/[0.07] border border-[#6D5DFC]/25">
                        <p className="text-xs text-[#A78BFA] mb-1">Proposed Improvement</p>
                        <p className="text-white leading-relaxed">{item.proposed}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 16. Limitations & Future Scope */}
            <section id="cs-future" className="py-20 border-b border-white/[0.07]">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">
                  16. Limitations & Future Scope
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Ideas planned for future versions
                </h2>
                <p className="mt-4 text-neutral-300 leading-relaxed">
                  Today, saving applications and updating statuses is largely manual. The ideas below are future possibilities—not existing features.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {FUTURE_SCOPE.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-white/[0.02] border border-dashed border-white/15"
                  >
                    <p className="text-xs text-[#A78BFA] font-medium mb-2">Future idea</p>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 17. Conclusion */}
            <section id="cs-conclusion" className="pt-20 pb-8">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-[#8B5CF6] mb-3">17. Conclusion</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Bringing order to a stressful process
                </h2>
                <p className="mt-5 text-neutral-300 leading-relaxed">
                  CareerFlow brings the essential parts of a job search—applications, pipeline tracking, resumes, interviews, recruiter contacts, analytics, and career guidance—into one clean workspace.
                </p>
                <p className="mt-4 text-neutral-400 leading-relaxed">
                  Reviewing the live product closely showed a clear and organized foundation. The strongest next wins are reducing manual typing, bringing related records together inside each job card, and adding simple follow-up reminders.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={CAREERFLOW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D5DFC] hover:bg-[#5b4be0] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Visit Live CareerFlow</span>
                    <ArrowUpRight size={16} />
                  </a>
                  {standalone ? (
                    <button
                      onClick={handleScrollToTop}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={16} className="rotate-90" />
                      <span>Back to Top</span>
                    </button>
                  ) : (
                    <button
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <X size={16} />
                      <span>Close Case Study</span>
                    </button>
                  )}
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Mobile Drawer Table of Contents */}
      <AnimatePresence>
        {showMobileTOC && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileTOC(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-72 max-w-[85vw] h-full bg-[#09090e] border-r border-white/10 flex flex-col z-10"
              aria-label="Case study sections"
            >
              <div className="px-5 pt-4 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-sm font-semibold text-white flex items-center gap-2">
                    <List size={15} className="text-[#8B5CF6]" />
                    <span>Case Study Contents</span>
                  </span>
                  <button
                    onClick={() => setShowMobileTOC(false)}
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Close sections menu"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="flex items-center gap-2.5 text-xs">
                  <div className="flex-1 h-1 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full bg-[#6D5DFC] transition-all duration-150 rounded-full"
                      style={{ width: `${readProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                    {readProgress}%
                  </span>
                </div>
              </div>
              <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
                {TOC_SECTIONS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleJump(item.id)}
                      className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#6D5DFC]/15 text-white font-semibold'
                          : 'text-neutral-400 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      {renderTOCIcon(item.icon, isActive)}
                      <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                        {item.number}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-white/[0.07] bg-white/[0.015]">
                <p className="text-[11px] text-neutral-400 leading-snug">
                  17 sections · Real screens from live CareerFlow app
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Full Screen Live Preview Modal (Portal to body so nothing clips it) */}
      {previewFullscreen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-[#060608] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="CareerFlow Full Screen Live Preview"
          >
            <div className="shrink-0 h-16 px-4 sm:px-6 bg-[#0a0a10] border-b border-white/15 flex items-center justify-between gap-4">
              <button
                onClick={() => setPreviewFullscreen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6D5DFC] hover:bg-[#5b4be0] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <span className="hidden sm:inline font-display text-sm font-semibold text-white truncate">
                CareerFlow — Live Preview
              </span>

              <a
                href={CAREERFLOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Open Tab</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="flex-1 min-h-0 bg-[#F8FAFC]">
              <iframe
                title="CareerFlow Full Screen Live Website"
                src={CAREERFLOW_URL}
                className="w-full h-full border-0 bg-[#F8FAFC]"
              />
            </div>
          </div>,
          document.body
        )}

      {/* Fullscreen Screenshot Lightbox with Prominent Back Button (Portal to body) */}
      {lightboxIndex !== null &&
        createPortal(
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[9999] bg-[#050507] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={REAL_SCREENS[lightboxIndex].title}
          >
            {/* Fixed Top Bar with High-Contrast Back Button */}
            <div
              className="shrink-0 h-16 px-4 sm:px-6 bg-[#0b0c12] border-b border-white/15 flex items-center justify-between gap-4 z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6D5DFC] hover:bg-[#5b4be0] text-white text-sm font-semibold cursor-pointer shrink-0 transition-colors shadow-md"
                aria-label="Back to case study"
              >
                <ArrowLeft size={17} />
                <span>Back</span>
              </button>

              <div className="min-w-0 flex-1 text-center">
                <h3 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {REAL_SCREENS[lightboxIndex].title}
                </h3>
                <p className="hidden md:block text-xs text-neutral-400 truncate">
                  {lightboxIndex + 1} / {REAL_SCREENS.length}
                </p>
              </div>

              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0 transition-colors"
                aria-label="Close screenshot viewer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="flex-1 min-h-0 flex items-center justify-center relative p-4 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + REAL_SCREENS.length) % REAL_SCREENS.length)
                }
                aria-label="Previous screenshot"
                className="absolute left-3 sm:left-6 p-3 rounded-full bg-[#11121a] border border-white/20 text-white hover:bg-[#6D5DFC] cursor-pointer z-20 transition-colors"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                src={REAL_SCREENS[lightboxIndex].image}
                alt={REAL_SCREENS[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[calc(100vh-140px)] max-w-full object-contain rounded-xl border border-white/15 shadow-2xl"
              />

              <button
                onClick={() => setLightboxIndex((lightboxIndex + 1) % REAL_SCREENS.length)}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-6 p-3 rounded-full bg-[#11121a] border border-white/20 text-white hover:bg-[#6D5DFC] cursor-pointer z-20 transition-colors"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>,
          document.body
        )}
    </motion.div>
  );

  return standalone ? caseStudyContent : createPortal(caseStudyContent, document.body);
}
