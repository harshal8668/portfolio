import { motion } from 'framer-motion';
import {
  FaTrophy, FaCertificate, FaUsers, FaLightbulb, FaMedal, FaHandshake,
} from 'react-icons/fa';
import { achievements, certifications } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { SectionWrapper, AnimatedSection, FadeUpItem } from '../../animations/variants';

const iconMap = {
  patent: FaLightbulb,
  trophy: FaTrophy,
  hackathon: FaMedal,
  certificate: FaCertificate,
  volunteer: FaHandshake,
  team: FaUsers,
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-obsidian-light/30">
      <SectionHeading
        tag="Achievements"
        title="Recognition & Milestones"
        subtitle="Awards, certifications, and accomplishments along the journey"
      />

      <AnimatedSection className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {achievements.map((item, index) => {
          const Icon = iconMap[item.icon] || FaTrophy;
          return (
            <FadeUpItem key={item.title} delay={index * 0.08}>
              <GlassCard className="h-full relative overflow-hidden group">
                <motion.div
                  className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-neon-cyan/5 group-hover:bg-neon-cyan/10 transition-colors"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
                      <Icon className="text-neon-cyan w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-gray-600 uppercase tracking-wider">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-2 leading-relaxed">{item.description}</p>
                  <span className="text-xs font-mono text-neon-purple">{item.date}</span>
                </div>
              </GlassCard>
            </FadeUpItem>
          );
        })}
      </AnimatedSection>

      <FadeUpItem delay={0.3}>
        <GlassCard className="max-w-3xl mx-auto">
          <h3 className="font-display text-xl font-semibold text-white mb-6 text-center">
            Certifications
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-4 rounded-xl glass"
              >
                <FaCertificate className="w-6 h-6 text-neon-cyan mx-auto mb-2" />
                <p className="text-sm text-white font-medium mb-1">{cert.name}</p>
                <p className="text-xs text-gray-500">{cert.authority}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </FadeUpItem>
    </SectionWrapper>
  );
}
