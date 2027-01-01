import { motion } from 'motion/react';
import { Layers, Search, Wrench, Sparkles } from 'lucide-react';
import ThreeDCard from './ThreeDCard';

export default function Skills() {
  const skillGroups = [
    {
      title: 'Design',
      icon: <Layers size={18} className="text-cyan-400" />,
      skills: [
        'UI/UX Design',
        'Product Design',
        'Interaction Design',
        'Visual Design',
        'Wireframing',
        'Prototyping',
        'User Flows',
        'Information Architecture',
        'Responsive Web Design',
        'Mobile App Design',
      ],
    },
    {
      title: 'Research',
      icon: <Search size={18} className="text-cyan-400" />,
      skills: [
        'User Research',
        'Competitor Analysis',
        'Usability Testing',
        'Personas',
        'User Journeys',
      ],
    },
    {
      title: 'Tools',
      icon: <Wrench size={18} className="text-cyan-400" />,
      skills: ['Figma', 'FigJam', 'Framer', 'Adobe XD'],
    },
    {
      title: 'AI Tools',
      icon: <Sparkles size={18} className="text-cyan-400" />,
      skills: ['ChatGPT', 'Claude Code', 'Google AI Studio'],
    },
  ];

  const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <section
      id="skills"
      className="py-24 relative bg-[#030303] overflow-hidden border-t border-neutral-900/40"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mb-3"
            id="skills-subheading"
          >
            <span className="text-cyan-400 font-display text-sm font-bold uppercase tracking-[0.25em]">
              Skills
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight"
            id="skills-title"
          >
            Tools & Capabilities
          </motion.h2>
        </div>

        {/* Single Unified Skills Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          id="skills-single-card-wrapper"
        >
          <ThreeDCard className="bg-neutral-950/75 border border-neutral-800/80 rounded-2xl p-8 sm:p-12 shadow-[0_15px_35px_rgba(0,0,0,0.35)] group hover:border-neutral-700 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 blur-[80px] pointer-events-none group-hover:bg-cyan-500/10 transition-colors duration-500" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 mb-8 border-b border-neutral-900">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                  Design & Technical Stack
                </h3>
                <p className="text-neutral-400 font-sans text-sm mt-1">
                  Proficiencies across design, research, tools, and AI tools
                </p>
              </div>
              <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-800/40 text-[11px] font-mono uppercase tracking-widest text-cyan-400 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>{totalSkills} Competencies</span>
              </span>
            </div>

            <div className="space-y-8" id="skills-groups-container">
              {skillGroups.map((group, gIdx) => (
                <div key={gIdx} className="space-y-4" id={`skill-group-${gIdx}`}>
                  <div className="flex items-center space-x-2.5">
                    {group.icon}
                    <h4 className="text-sm font-display font-semibold uppercase tracking-wider text-neutral-300">
                      {group.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2.5" id={`skill-pills-wrap-${gIdx}`}>
                    {group.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        id={`skill-pill-${gIdx}-${sIdx}`}
                        className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium tracking-wide bg-[#080808] border border-neutral-800 text-neutral-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-neutral-900 hover:shadow-[0_0_20px_rgba(34,211,238,0.12)] transition-all duration-300 select-none cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ThreeDCard>
        </motion.div>
      </div>
    </section>
  );
}
