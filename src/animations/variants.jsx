import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export { fadeUp, staggerContainer, scaleIn };

export function SectionWrapper({ children, id, className = '' }) {
  return (
    <section id={id} className={`section-padding relative ${className}`}>
      <div className="container-custom">{children}</div>
    </section>
  );
}

export function AnimatedSection({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeUpItem({ children, delay = 0, className = '' }) {
  return (
    <motion.div custom={delay} variants={fadeUp} className={className}>
      {children}
    </motion.div>
  );
}
