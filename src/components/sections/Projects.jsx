import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronDown } from 'react-icons/fa';
import { projects } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { SectionWrapper, AnimatedSection, FadeUpItem } from '../../animations/variants';

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * 10, y: -x * 10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <FadeUpItem delay={index * 0.1}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <GlassCard className="overflow-hidden p-0 h-full flex flex-col">
          <div className="relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 text-xs rounded-full glass text-neon-cyan font-mono">
                {project.category}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card via-transparent to-transparent" />
          </div>

          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-display text-lg font-semibold text-white leading-tight">
                {project.title}
              </h3>
              <span className="text-xs text-gray-600 font-mono whitespace-nowrap">{project.period}</span>
            </div>

            <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 text-sm text-neon-cyan hover:text-white transition-colors mb-4 cursor-pointer"
            >
              <FaChevronDown className={`w-3 h-3 transition-transform ${expanded ? 'rotate-180' : ''}`} />
              {expanded ? 'Hide Details' : 'View Features'}
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-2 mb-4 overflow-hidden"
                >
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-neon-purple mt-0.5">•</span>
                      {feature}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <div className="flex gap-3 mt-auto">
              <Button
                variant="secondary"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                icon={FaGithub}
                className="flex-1 text-xs py-2.5"
              >
                GitHub
              </Button>
              <Button
                variant="outline"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                icon={FaExternalLinkAlt}
                className="flex-1 text-xs py-2.5"
              >
                Live Demo
              </Button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </FadeUpItem>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        tag="Projects"
        title="Featured Work"
        subtitle="Real-world applications spanning ML, IoT, and full-stack development"
      />

      <AnimatedSection className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </AnimatedSection>
    </SectionWrapper>
  );
}
