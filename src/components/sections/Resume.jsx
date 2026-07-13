import { motion } from 'framer-motion';
import { HiDownload, HiExternalLink } from 'react-icons/hi';
import { FaFileAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { SectionWrapper, FadeUpItem } from '../../animations/variants';

export default function Resume() {
  return (
    <SectionWrapper id="resume">
      <SectionHeading
        tag="Resume"
        title="My Resume"
        subtitle="Download or view my complete professional profile"
      />

      <FadeUpItem>
        <GlassCard className="max-w-2xl mx-auto text-center relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-purple/5"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <div className="relative">
            <motion.div
              className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FaFileAlt className="w-12 h-12 text-neon-cyan" />
            </motion.div>

            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {personalInfo.fullName}
            </h3>
            <p className="text-gray-400 mb-2">{personalInfo.title} · {personalInfo.subtitle}</p>
            <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
              Comprehensive resume covering education, experience, projects, skills, and achievements.
            </p>

            <div className="glass rounded-xl p-6 mb-8 mx-auto max-w-sm">
              <div className="space-y-3 text-left text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Education</span>
                  <span className="text-neon-cyan">M.Tech + B.Tech</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Experience</span>
                  <span className="text-neon-cyan">2 Internships</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Projects</span>
                  <span className="text-neon-cyan">3+ Featured</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>GATE Score</span>
                  <span className="text-neon-cyan">350/1000</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button href={personalInfo.resumePath} download icon={HiDownload}>
                Download Resume
              </Button>
              <Button
                variant="secondary"
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                icon={HiExternalLink}
              >
                Open Resume
              </Button>
            </div>
          </div>
        </GlassCard>
      </FadeUpItem>
    </SectionWrapper>
  );
}
