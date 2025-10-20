import { useContext } from 'react';
import { PatientContext } from '../contexts/PatientContext';

/**
 * Custom hook to use the Patient Context
 * Provides easy access to patient state and actions
 */
export const usePatientContext = () => {
  const context = useContext(PatientContext);
  
  if (!context) {
    throw new Error('usePatientContext must be used within a PatientProvider');
  }
  
  return context;
};
