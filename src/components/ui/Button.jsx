import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-neon-cyan to-neon-purple text-obsidian font-semibold hover:shadow-[0_0_30px_rgba(0,245,212,0.4)]',
  secondary: 'glass text-white border border-white/10 hover:border-neon-cyan/40 hover:shadow-[0_0_20px_rgba(0,245,212,0.15)]',
  outline: 'border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10',
  ghost: 'text-gray-300 hover:text-white hover:bg-white/5',
};

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  icon: Icon,
  type = 'button',
  download,
  target,
  rel,
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer';

  const combined = `${baseClasses} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={combined}
        download={download}
        target={target}
        rel={rel}
        {...motionProps}
      >
        {Icon && <Icon className="w-4 h-4" />}
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={combined} {...motionProps}>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  );
}
