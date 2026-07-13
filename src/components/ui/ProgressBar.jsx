import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

export default function ProgressBar({ label, value, delay = 0 }) {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <div ref={ref} className="space-y-1">
      <div className={`flex text-sm ${label ? 'justify-between' : 'justify-end'}`}>
        {label && <span className="text-gray-300 font-medium">{label}</span>}
        <span className="text-neon-cyan font-mono text-xs">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
