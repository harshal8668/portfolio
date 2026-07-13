import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { education } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { SectionWrapper, FadeUpItem } from '../../animations/variants';

export default function Education() {
  return (
    <SectionWrapper id="education" className="bg-obsidian-light/30">
      <SectionHeading
        tag="Education"
        title="Academic Journey"
        subtitle="Building strong foundations in computer science and engineering"
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent md:-translate-x-px" />

        {education.map((item, index) => (
          <FadeUpItem key={item.degree} delay={index * 0.15}>
            <div className={`relative flex items-start gap-6 mb-10 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="hidden md:block md:w-1/2" />

              <motion.div
                className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-neon-cyan border-4 border-obsidian -translate-x-1/2 z-10 neon-glow-cyan"
                whileInView={{ scale: [0, 1.2, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />

              <div className="ml-14 md:ml-0 md:w-1/2">
                <GlassCard>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 flex items-center justify-center">
                      <FaGraduationCap className="text-neon-cyan w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-neon-cyan">{item.year}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white mb-1">{item.degree}</h3>
                  <p className="text-gray-400 text-sm mb-1">{item.college}</p>
                  <p className="text-gray-500 text-xs mb-3">{item.university}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 text-xs rounded-full bg-neon-cyan/10 text-neon-cyan font-mono">
                      {item.score}
                    </span>
                    {item.honors && (
                      <span className="px-3 py-1 text-xs rounded-full bg-neon-purple/10 text-neon-purple font-mono">
                        {item.honors}
                      </span>
                    )}
                  </div>

                  {item.achievements && (
                    <ul className="space-y-1">
                      {item.achievements.map((achievement) => (
                        <li key={achievement} className="text-xs text-gray-500 flex items-start gap-2">
                          <span className="text-neon-purple">▹</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              </div>
            </div>
          </FadeUpItem>
        ))}
      </div>
    </SectionWrapper>
  );
}
