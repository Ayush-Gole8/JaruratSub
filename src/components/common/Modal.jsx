import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'react-feather';
import GlassIcon from './GlassIcon';

/**
 * Modal Component
 * Premium modal with glassmorphism close button and smooth animations
 */
const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title,
  size = 'md',
  closeOnOverlayClick = true
}) => {
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-full mx-4'
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleOverlayClick}
          />
          
          {/* Modal Container */}
          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div
              className={`
                relative 
                w-full 
                ${sizes[size]} 
                bg-white 
                rounded-2xl 
                shadow-2xl 
                border border-gray-100
                overflow-hidden
              `}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              {title && (
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
                  <GlassIcon onClick={onClose} size="sm" variant="default">
                    <X size={18} className="text-gray-600" />
                  </GlassIcon>
                </div>
              )}
              
              {/* Close button (top-right) if no title */}
              {!title && (
                <div className="absolute top-4 right-4 z-10">
                  <GlassIcon onClick={onClose} size="sm" variant="default">
                    <X size={18} className="text-gray-600" />
                  </GlassIcon>
                </div>
              )}
              
              {/* Content */}
              <div className={`${title ? 'p-6' : 'p-8'} max-h-[calc(100vh-8rem)] overflow-y-auto`}>
                {children}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
