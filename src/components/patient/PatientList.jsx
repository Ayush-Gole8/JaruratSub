import { motion } from 'framer-motion';
import { AlertCircle, Search } from 'react-feather';
import { usePatientContext } from '../../hooks/usePatientContext';
import PatientCard from './PatientCard';
import Spinner from '../common/Spinner';
import GlassIcon from '../common/GlassIcon';

/**
 * PatientList Component
 * Responsive grid of patient cards with stagger animation
 */
const PatientList = () => {
  const { filteredPatients, loading, error, searchQuery } = usePatientContext();

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Spinner size="lg" color="primary" />
        <p className="mt-4 text-lg font-medium text-gray-600">Loading patients...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <motion.div 
        className="flex flex-col items-center justify-center py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <GlassIcon size="lg" variant="accent" className="mb-6 mx-auto">
            <AlertCircle className="text-accent-600" size={40} />
          </GlassIcon>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Something went wrong</h3>
          <p className="text-lg text-gray-600 mb-1">{error}</p>
          <p className="text-sm text-gray-500">Please try again later</p>
        </div>
      </motion.div>
    );
  }

  // Empty state
  if (filteredPatients.length === 0) {
    return (
      <motion.div 
        className="flex flex-col items-center justify-center py-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <GlassIcon size="lg" variant="secondary" className="mb-6 mx-auto">
            <Search className="text-secondary-600" size={40} />
          </GlassIcon>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">
            {searchQuery ? 'No Patients Found' : 'No Patients Available'}
          </h3>
          <p className="text-gray-600">
            {searchQuery 
              ? `No patients match your search for "${searchQuery}"`
              : 'There are no patients in the system yet.'
            }
          </p>
        </div>
      </motion.div>
    );
  }

  // Container and item animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {filteredPatients.map((patient) => (
        <motion.div key={patient.id} variants={itemVariants}>
          <PatientCard patient={patient} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default PatientList;
