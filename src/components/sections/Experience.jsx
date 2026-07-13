import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import { experience } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { SectionWrapper, FadeUpItem } from '../../animations/variants';

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        tag="Experience"
        title="Professional Journey"
        subtitle="Hands-on experience in ML, IoT, and software development"
      />

      <div className="relative max-w-4xl mx-auto space-y-8">
        {experience.map((item, index) => (
          <FadeUpItem key={item.company} delay={index * 0.15}>
            <motion.div
              whileInView={{ x: [index % 2 === 0 ? -30 : 30, 0], opacity: [0, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className="relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-cyan to-neon-purple" />

                <div className="pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
                        <FaBriefcase className="text-neon-cyan w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">{item.role}</h3>
                        <p className="text-neon-cyan text-sm">{item.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-gray-500">{item.period}</p>
                      <p className="text-xs text-gray-600">{item.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {item.responsibilities.map((resp, i) => (
                      <motion.li
                        key={resp}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-2 text-sm text-gray-400"
                      >
                        <span className="text-neon-cyan mt-1 shrink-0">▹</span>
                        {resp}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-md glass text-gray-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </FadeUpItem>
        ))}
      </div>
    </SectionWrapper>
  );
}
