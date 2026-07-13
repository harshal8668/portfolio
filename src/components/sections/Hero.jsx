import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { HiDownload, HiMail } from 'react-icons/hi';
import { FaCode } from 'react-icons/fa';
import { personalInfo, floatingTechIcons } from '../../data/portfolioData';
import Button from '../ui/Button';
import FloatingTechIcons from '../effects/FloatingTechIcons';
import { scrollToSection } from '../../utils/scrollTo';

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: personalInfo.typingStrings,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center section-padding pt-28 md:pt-32 overflow-hidden"
    >
      <FloatingTechIcons icons={floatingTechIcons} />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neon-cyan font-mono text-sm tracking-widest uppercase mb-4"
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
            >
              {personalInfo.name.split(' ').map((word, i) => (
                <span key={word}>
                  {i === 1 ? (
                    <span className="gradient-text block sm:inline">{word} </span>
                  ) : (
                    <span>{word} </span>
                  )}
                </span>
              ))}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="h-8 sm:h-10 mb-6"
            >
              <span
                ref={typedRef}
                className="font-mono text-lg sm:text-xl md:text-2xl text-gray-400"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-sm sm:text-base max-w-lg mb-8 leading-relaxed"
            >
              {personalInfo.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Button onClick={() => scrollToSection('contact')} icon={HiMail}>
                Hire Me
              </Button>
              <Button
                variant="secondary"
                href={personalInfo.resumePath}
                download
                icon={HiDownload}
              >
                Download Resume
              </Button>
              <Button variant="outline" onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-pink/20 blur-3xl"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />

              <motion.div
                className="relative w-full h-full glass-strong rounded-3xl flex items-center justify-center neon-glow-cyan overflow-hidden"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                
                <div className="relative text-center p-8">
                    <motion.div>
                    <img className="w-100 h-80 mx-auto mb-6 rounded-full" src={personalInfo.profilepic} alt="MyPic"/>
                  </motion.div>
                  {/* <p className="font-display text-2xl font-bold text-white">Dev</p>
                  <p className="text-gray-400 text-sm mt-1 font-mono">&lt;/&gt; Builder</p> */}
                </div>

                <motion.div
                  className="absolute top-4 right-4 w-3 h-3 rounded-full bg-neon-cyan"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-6 left-6 w-2 h-2 rounded-full bg-neon-purple"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-600 font-mono uppercase tracking-widest">Scroll</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-neon-cyan"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
