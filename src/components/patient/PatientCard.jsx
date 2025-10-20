import { motion } from 'framer-motion';
import { User, Phone, Calendar } from 'react-feather';
import { usePatientContext } from '../../hooks/usePatientContext';
import Button from '../common/Button';

/**
 * PatientCard Component
 * Premium glassmorphic card with enhanced typography and smooth animations
 */
const PatientCard = ({ patient }) => {
  const { viewPatientDetails } = usePatientContext();

  return (
    <motion.div
      className="group bg-white/95 backdrop-blur-sm rounded-2xl shadow-premium border border-gray-100/50 p-7 transition-all duration-500 hover:shadow-premium-lg cursor-pointer overflow-hidden relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      onClick={() => viewPatientDetails(patient)}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header: Icon + ID */}
        <div className="flex items-start justify-between mb-5">
          <motion.div 
            className="w-16 h-16 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <User size={30} className="text-white" strokeWidth={2.5} />
          </motion.div>
          
          {/* Patient ID Badge */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-50 px-4 py-1.5 rounded-full shadow-sm">
            <span className="text-xs font-semibold text-gray-700">#{patient.id}</span>
          </div>
        </div>

        {/* Patient Name */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
          {patient.name}
        </h3>

        {/* Patient Details */}
        <div className="space-y-2.5 mb-5">
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
              <User size={16} className="text-gray-500" strokeWidth={2} />
            </div>
            <span className="text-sm font-medium">{patient.age} years old</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
              <Phone size={16} className="text-gray-500" strokeWidth={2} />
            </div>
            <span className="text-sm font-medium">{patient.contact}</span>
          </div>

          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
              <Calendar size={16} className="text-gray-500" strokeWidth={2} />
            </div>
            <span className="text-sm font-medium">Joined {new Date(patient.joinedDate).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Recent Diagnosis Badge */}
        <div className="mb-5">
          <div className="inline-flex items-center bg-gradient-to-r from-secondary-50 to-secondary-100/50 border border-secondary-200/60 px-4 py-2 rounded-xl shadow-sm">
            <div className="w-2 h-2 bg-secondary-500 rounded-full mr-2.5 animate-pulse" />
            <span className="text-xs font-semibold text-secondary-900 tracking-wide">
              {patient.recentDiagnosis}
            </span>
          </div>
        </div>

        {/* View Details Button */}
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={(e) => {
            e.stopPropagation();
            viewPatientDetails(patient);
          }}
          className="mt-2"
        >
          View Full Details
        </Button>
      </div>
    </motion.div>
  );
};

export default PatientCard;
