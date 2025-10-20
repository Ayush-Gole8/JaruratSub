import { motion } from 'framer-motion';

/**
 * GlassIcon Component
 * Premium iOS 18-style glassmorphism icon container
 * Features enhanced backdrop blur, subtle borders, and smooth animations
 */
const GlassIcon = ({ 
  children, 
  onClick, 
  className = '', 
  size = 'md',
  variant = 'default'
}) => {
  const sizes = {
    sm: 'w-10 h-10 text-base',
    md: 'w-14 h-14 text-xl',
    lg: 'w-20 h-20 text-3xl',
    xl: 'w-24 h-24 text-4xl'
  };

  const variants = {
    default: 'bg-white/60 border-white/60',
    primary: 'bg-primary-500/20 border-primary-300/40',
    secondary: 'bg-secondary-500/20 border-secondary-300/40',
    accent: 'bg-accent-500/20 border-accent-300/40'
  };

  return (
    <motion.div
      className={`
        ${sizes[size]}
        ${variants[variant]}
        rounded-3xl
        flex items-center justify-center
        border
        shadow-glass
        transition-all duration-500
        hover:shadow-premium
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={{
        WebkitBackdropFilter: 'blur(20px) saturate(150%)',
        backdropFilter: 'blur(20px) saturate(150%)',
      }}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.08, 
        rotate: [0, -2, 2, 0],
        transition: { duration: 0.4, ease: "easeInOut" }
      }}
      whileTap={{ scale: 0.92 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default GlassIcon;
