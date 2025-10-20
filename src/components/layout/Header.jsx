import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Heart } from 'react-feather';

/**
 * Header Component
 * Premium glassmorphic header with scroll-based backdrop blur
 */
const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-premium border-b border-gray-200/60' 
          : 'bg-white/95 backdrop-blur-md border-b border-gray-200/40 shadow-sm'
      }`}
      style={{
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(10px) saturate(150%)',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'blur(10px) saturate(150%)',
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-primary-950 via-primary-900 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Heart size={24} className="text-white" fill="white" strokeWidth={2} />
            </motion.div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-900 via-primary-800 to-secondary-600">
                Jarurat Care
              </h1>
              <p className="text-xs text-gray-500 font-medium tracking-wide -mt-0.5">
                Patient Records Dashboard
              </p>
            </div>
          </motion.div>
          
          {/* User Info */}
          <motion.div 
            className="hidden md:flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">Welcome Back</p>
              <p className="text-xs text-gray-500 font-medium">Healthcare Professional</p>
            </div>
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center shadow-md"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-bold text-sm">HP</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
