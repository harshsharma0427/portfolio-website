import { motion } from 'motion/react';
import ThreeDCard from './ThreeDCard';

export default function Experience() {
  const experiences = [
    {
      period: 'Jan 2026 to Apr 2026',
      role: 'UI/UX Design Intern',
      company: 'PTWO Technologies Pvt. Ltd.',
      points: [
        'Conducted observation research on how people shop for shoes, which shaped the location search and the price, brand, rating and distance filters in SoleSearch.',
        'Designed 4 key screens for SoleSearch, a shoe discovery website, in Figma, from user flows and wireframes to high-fidelity UI.',
        'Built interactive prototypes of the FinDost app for usability tests.',
        'Refined designs through reviews with a senior UI/UX designer and applied responsive design practices.',
      ],
    },
    {
      period: 'Jun 2025 to Jul 2025',
      role: 'Product Designer Intern',
      company: "Arttd'inox (Jindal Stainless)",
      points: [
        'Sketched and refined stainless steel product concepts with the design team, and gained hands-on exposure to manufacturing processes and product detailing.',
      ],
    },
  ];

  return (
    <section
      id="experiences"
      className="py-24 relative bg-[#030303] overflow-hidden border-t border-neutral-900/40"
    >
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mb-3"
            id="experience-subheading"
          >
            <span className="text-cyan-400 font-display text-sm font-bold uppercase tracking-[0.25em]">
              Experience
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight"
            id="experience-title"
          >
            Internship & Design Experience
          </motion.h2>
        </div>

        <div className="flex flex-col space-y-10" id="experience-list-container">
          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative pl-6 group"
              id={`experience-item-${index}`}
            >
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-cyan-400 opacity-80 group-hover:bg-cyan-300 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300 rounded-full" />
              <ThreeDCard className="bg-neutral-950/40 border border-neutral-900/60 p-8 rounded-2xl hover:bg-neutral-950/80 hover:border-neutral-800 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-4 gap-2">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {item.role} — {item.company}
                  </h3>
                  <span className="text-xs sm:text-sm font-mono text-cyan-400/90 shrink-0 whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
                <ul className="space-y-2.5 text-neutral-300 font-sans text-base leading-relaxed font-normal list-disc pl-5 marker:text-cyan-400">
                  {item.points.map((point, pointIdx) => (
                    <li key={pointIdx}>{point}</li>
                  ))}
                </ul>
              </ThreeDCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
