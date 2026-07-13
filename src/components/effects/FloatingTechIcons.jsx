import { motion } from 'framer-motion';
import {
  SiReact, SiPython, SiJavascript, SiGit, SiHtml5,
  SiFlask, SiMysql, SiLinux,
} from 'react-icons/si';
import { FaJava, FaCss3 } from 'react-icons/fa';

const iconMap = {
  react: SiReact,
  python: SiPython,
  javascript: SiJavascript,
  java: FaJava,
  git: SiGit,
  html5: SiHtml5,
  css3: FaCss3,
  flask: SiFlask,
  mysql: SiMysql,
  linux: SiLinux,
};

const positions = [
  { top: '15%', left: '8%', delay: 0 },
  { top: '25%', right: '10%', delay: 0.5 },
  { top: '45%', left: '5%', delay: 1 },
  { top: '60%', right: '7%', delay: 1.5 },
  { top: '75%', left: '12%', delay: 2 },
  { top: '35%', right: '15%', delay: 0.8 },
  { top: '55%', left: '15%', delay: 1.2 },
  { top: '80%', right: '12%', delay: 1.8 },
  { top: '20%', left: '20%', delay: 0.3 },
  { top: '70%', right: '20%', delay: 2.2 },
];

export default function FloatingTechIcons({ icons }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block" aria-hidden="true">
      {icons.map((iconName, index) => {
        const Icon = iconMap[iconName];
        if (!Icon) return null;
        const pos = positions[index % positions.length];

        return (
          <motion.div
            key={iconName}
            className="absolute text-white/10"
            style={pos}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 6 + index,
              repeat: Infinity,
              delay: pos.delay,
              ease: 'easeInOut',
            }}
          >
            <Icon className="w-8 h-8 md:w-10 md:h-10" />
          </motion.div>
        );
      })}
    </div>
  );
}
