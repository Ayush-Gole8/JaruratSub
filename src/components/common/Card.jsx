import { motion } from 'framer-motion';

/**
 * Card Component
 * Premium styled card container with shadow and animations
 */
const Card = ({ 
  children, 
  className = '',
  onClick,
  hoverable = false,
  padding = 'normal'
}) => {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    normal: 'p-6',
    lg: 'p-8'
  };

  const baseStyles = `
    bg-white 
    rounded-xl 
    shadow-md 
    border border-gray-100 
    transition-all duration-300
    ${paddingStyles[padding]}
    ${onClick ? 'cursor-pointer' : ''}
  `;

  const hoverStyles = hoverable || onClick ? 'hover:shadow-xl hover:scale-[1.01]' : '';

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      onClick={onClick}
      whileHover={hoverable || onClick ? { scale: 1.01, y: -2 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export default Card;
