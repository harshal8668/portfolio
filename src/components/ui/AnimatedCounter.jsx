import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

export default function AnimatedCounter({ value, suffix = '', duration = 2 }) {
  const [ref, isInView] = useInView({ threshold: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);
  const spring = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(Math.round(latest * 100) / 100);
    });
    return unsubscribe;
  }, [spring]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </motion.span>
  );
}
