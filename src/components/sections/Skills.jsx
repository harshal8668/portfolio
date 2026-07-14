import { motion } from 'framer-motion';
import { VscVscodeInsiders,VscGithubInverted  } from "react-icons/vsc";
import { TbBrandNetbeans } from "react-icons/tb";
import {
  SiPython, SiJavascript, SiHtml5, SiReact,
  SiFlask, SiPhp, SiMysql, SiGit, SiLinux, SiCplusplus,
  SiMongodb,SiPostgresql,SiCursor,SiPostman,SiSwagger,SiVercel  
} from 'react-icons/si';
import { TbBrandVisualStudio } from "react-icons/tb";
import { FaJava, FaCss3, FaDatabase, FaBrain, FaCloud, FaCode, FaChartBar, FaMicrochip, FaBug, FaCodeBranch, FaServer,FaGitlab  } from 'react-icons/fa';
import { skills } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import ProgressBar from '../ui/ProgressBar';
import { SectionWrapper, AnimatedSection, FadeUpItem } from '../../animations/variants';

const iconMap = {
  python: SiPython,
  javascript: SiJavascript,
  java: FaJava,
  html5: SiHtml5,
  css3: FaCss3,
  react: SiReact,
  flask: SiFlask,
  php: SiPhp,
  mysql: SiMysql,
  mongodb:SiMongodb,
  postgres:SiPostgresql,
  git: SiGit,
  linux: SiLinux,
  cplusplus: SiCplusplus,
  database: FaDatabase,
  brain: FaBrain,
  cloud: FaCloud,
  vscode:VscVscodeInsiders,
  visualstudio:TbBrandVisualStudio,
  github:VscGithubInverted,
  netbeans:TbBrandNetbeans,
  gitlab:FaGitlab,
  postman:SiPostman,
  swagger:SiSwagger,
  vercel:SiVercel,
  code: FaCode,
  cursor:SiCursor,
  chart: FaChartBar,
  chip: FaMicrochip,
  debug: FaBug,
  branch: FaCodeBranch,
  api: FaServer,
  data: FaDatabase,
  model: FaBrain,
  storage: FaDatabase,
  layout: FaCode,
};

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <SectionWrapper id="skills" className="bg-obsidian-light/30">
      <SectionHeading
        tag="Skills"
        title="Technical Expertise"
        subtitle="A diverse toolkit spanning full-stack development, ML, and IoT"
      />

      <AnimatedSection className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map(([category, items], catIndex) => (
          <FadeUpItem key={category} delay={catIndex * 0.05}>
            <GlassCard className="h-full">
              <h3 className="font-display text-lg font-semibold text-white mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-cyan" />
                {category}
              </h3>
              <div className="space-y-4">
                {items.map((skill, i) => {
                  const Icon = iconMap[skill.icon] || FaCode;
                  return (
                    <div key={skill.name} className="group">
                      <div className="flex items-center gap-2 mb-1">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          className="text-neon-cyan"
                        >
                          <Icon className="w-4 h-4" />
                        </motion.div>
                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <ProgressBar label="" value={skill.level} delay={i * 0.05 + catIndex * 0.1} />
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </FadeUpItem>
        ))}
      </AnimatedSection>
    </SectionWrapper>
  );
}
