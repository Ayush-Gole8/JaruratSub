import { motion } from 'framer-motion';

/**
 * Button Component
 * Premium styled button with gradient backgrounds and smooth animations
 */
const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  fullWidth = false,
  loading = false,
  icon = null,
  iconPosition = 'left'
}) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5';
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white focus:ring-accent-400/50 shadow-lg hover:shadow-premium',
    secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white focus:ring-secondary-400/50 shadow-lg hover:shadow-premium',
    outline: 'bg-transparent border-2 border-primary-900 text-primary-900 hover:bg-primary-900 hover:text-white focus:ring-primary-400/50 shadow-md hover:shadow-lg',
    ghost: 'bg-white/60 backdrop-blur-sm text-gray-700 hover:bg-white/80 shadow-md hover:shadow-lg focus:ring-gray-300/50',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white focus:ring-red-400/50 shadow-lg hover:shadow-premium',
    glass: 'bg-white/40 backdrop-blur-md border border-white/60 text-gray-800 hover:bg-white/60 focus:ring-secondary-400/50 shadow-glass hover:shadow-premium'
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-10 py-4 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${widthClass}
        ${className}
      `}
      style={{
        WebkitBackdropFilter: variant === 'glass' ? 'blur(20px) saturate(150%)' : undefined,
        backdropFilter: variant === 'glass' ? 'blur(20px) saturate(150%)' : undefined,
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={!disabled && !loading ? { scale: 1.02, y: -3 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25
      }}
    >
      {loading ? (
        <>
          <motion.div
            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
          <span>{children}</span>
          {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
        </>
      )}
    </motion.button>
  );
};

export default Button;
