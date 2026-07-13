import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { SectionWrapper, AnimatedSection, FadeUpItem } from '../../animations/variants';
import { useInView } from '../../hooks/useInView';

function IntroVideo() {
  const videoRef = useRef(null);
  const [containerRef, isInView] = useInView({ threshold: 0.4 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-2xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity" />
      <GlassCard hover={false} className="relative overflow-hidden p-0">
        <video
          ref={videoRef}
          className="w-full aspect-video object-cover rounded-xl"
          muted
          loop
          playsInline
          poster="/assets/images/video-poster.svg"
        >
          <source src={personalInfo.introVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-obsidian/90 to-transparent">
          <p className="text-xs text-gray-400 font-mono">AI Introduction · Auto-plays on scroll</p>
        </div>
      </GlassCard>
    </div>
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        tag="About Me"
        title="Crafting Digital Experiences"
        subtitle="Passionate about building intelligent, scalable software solutions"
      />

      <AnimatedSection className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <FadeUpItem>
          <GlassCard className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center font-display text-2xl font-bold text-obsidian">
                HB
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{personalInfo.name}</h3>
                <p className="text-neon-cyan text-sm">{personalInfo.title}</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{personalInfo.summary}</p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-400">
                <FaMapMarkerAlt className="text-neon-cyan w-4 h-4 shrink-0" />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <FaEnvelope className="text-neon-cyan w-4 h-4 shrink-0" />
                {personalInfo.email}
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <FaPhone className="text-neon-cyan w-4 h-4 shrink-0" />
                {personalInfo.phone}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2 text-sm">Career Objective</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{personalInfo.objective}</p>
            </div>
          </GlassCard>
        </FadeUpItem>

        <div className="space-y-6">
          <FadeUpItem delay={0.1}>
            <IntroVideo />
          </FadeUpItem>

          <FadeUpItem delay={0.2}>
            <GlassCard>
              <h4 className="font-display text-lg font-semibold text-white mb-4">What I Enjoy Building</h4>
              <div className="flex flex-wrap gap-2">
                {personalInfo.passions.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs rounded-full glass border border-white/5 text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          </FadeUpItem>

          <FadeUpItem delay={0.3}>
            <GlassCard>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Core Strengths</h4>
              <ul className="space-y-2">
                {personalInfo.strengths.map((strength, i) => (
                  <motion.li
                    key={strength}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 text-sm text-gray-400"
                  >
                    <span className="text-neon-cyan mt-1">▹</span>
                    {strength}
                  </motion.li>
                ))}
              </ul>
            </GlassCard>
          </FadeUpItem>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
