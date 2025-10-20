import { createContext, useState, useEffect, useMemo } from 'react';
import { fetchPatients, addPatient as addPatientAPI } from '../api/patientService';

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  // State management
  const [allPatients, setAllPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch patients on mount
  useEffect(() => {
    const loadPatients = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPatients();
        setAllPatients(data);
      } catch (err) {
        setError(err.message || 'Failed to load patients');
        console.error('Error loading patients:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  // Filter patients based on search query (optimized with useMemo)
  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) {
      return allPatients;
    }

    const query = searchQuery.toLowerCase();
    return allPatients.filter(patient => {
      return (
        patient.name.toLowerCase().includes(query) ||
        patient.email.toLowerCase().includes(query) ||
        patient.contact.includes(query) ||
        patient.primaryPhysician.toLowerCase().includes(query) ||
        patient.recentDiagnosis.toLowerCase().includes(query) ||
        patient.id.toLowerCase().includes(query)
      );
    });
  }, [allPatients, searchQuery]);

  // Handle search input change
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // View patient details in modal
  const viewPatientDetails = (patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  // Close patient details modal
  const closePatientModal = () => {
    setIsModalOpen(false);
    // Delay clearing selected patient for smooth animation
    setTimeout(() => {
      setSelectedPatient(null);
    }, 300);
  };

  // Add new patient
  const addPatient = async (patientData) => {
    try {
      const newPatient = await addPatientAPI(patientData);
      setAllPatients(prev => [...prev, newPatient]);
      // Clear search query to show the new patient immediately
      setSearchQuery('');
      return { success: true, patient: newPatient };
    } catch (err) {
      console.error('Error adding patient:', err);
      return { success: false, error: err.message };
    }
  };

  // Refresh patients list
  const refreshPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPatients();
      setAllPatients(data);
    } catch (err) {
      setError(err.message || 'Failed to refresh patients');
      console.error('Error refreshing patients:', err);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    // State
    allPatients,
    filteredPatients,
    loading,
    error,
    searchQuery,
    selectedPatient,
    isModalOpen,
    
    // Actions
    handleSearch,
    viewPatientDetails,
    closePatientModal,
    addPatient,
    refreshPatients
  };

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};
