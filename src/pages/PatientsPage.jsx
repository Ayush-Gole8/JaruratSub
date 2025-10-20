import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, RefreshCw } from 'react-feather';
import { usePatientContext } from '../hooks/usePatientContext';
import SearchBar from '../components/patient/SearchBar';
import PatientList from '../components/patient/PatientList';
import Modal from '../components/common/Modal';
import PatientDetails from '../components/patient/PatientDetails';
import AddPatientForm from '../components/patient/AddPatientForm';
import Button from '../components/common/Button';

/**
 * PatientsPage Component
 * Main patients dashboard with search, list, and add functionality
 */
const PatientsPage = () => {
  const { 
    selectedPatient, 
    isModalOpen, 
    closePatientModal, 
    filteredPatients,
    refreshPatients,
    loading 
  } = usePatientContext();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleRefresh = async () => {
    await refreshPatients();
  };

  return (
    <motion.div
      className="container mx-auto px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Patient Records
            </h1>
            <p className="text-gray-600">
              Manage and view all patient information
            </p>
          </div>
          
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button
              variant="ghost"
              size="md"
              onClick={handleRefresh}
              disabled={loading}
            >
              <RefreshCw size={18} className="mr-2" />
              Refresh
            </Button>
            
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus size={18} className="mr-2" />
              Add Patient
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <SearchBar />
        
        {/* Results Count */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-primary-900">{filteredPatients.length}</span> patient(s)
          </p>
        </div>
      </div>

      {/* Patient List */}
      <PatientList />

      {/* Patient Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closePatientModal}
        title="Patient Details"
        size="lg"
      >
        <PatientDetails patient={selectedPatient} />
      </Modal>

      {/* Add Patient Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Patient"
        size="lg"
        closeOnOverlayClick={false}
      >
        <AddPatientForm onClose={() => setIsAddModalOpen(false)} />
      </Modal>
    </motion.div>
  );
};

export default PatientsPage;
