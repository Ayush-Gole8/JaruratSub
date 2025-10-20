import axios from 'axios';

const API_BASE_URL = '/mock-patients.json';

const simulateNetworkDelay = (ms = 1000) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * @returns {Promise<Array>} Array of patient objects
 */
export const fetchPatients = async () => {
  try {
    // Simulate network latency
    await simulateNetworkDelay(1000);
    
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching patients:', error);
    throw new Error('Failed to fetch patient data. Please try again later.');
  }
};

/**
 * Add a new patient (mock implementation)
 * In a real application, this would POST to an API endpoint
 * @param {Object} patientData - Patient data object
 * @returns {Promise<Object>} The created patient object with generated ID
 */
export const addPatient = async (patientData) => {
  try {
    await simulateNetworkDelay(800);
    
    const newId = `p${String(Date.now()).slice(-3).padStart(3, '0')}`;
    
    const newPatient = {
      id: newId,
      ...patientData,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    
    return newPatient;
  } catch (error) {
    console.error('Error adding patient:', error);
    throw new Error('Failed to add patient. Please try again.');
  }
};

/**
 * Update patient information (mock implementation)
 * @param {string} patientId - Patient ID
 * @param {Object} updates - Patient data updates
 * @returns {Promise<Object>} The updated patient object
 */
export const updatePatient = async (patientId, updates) => {
  try {
    await simulateNetworkDelay(800);
    
    return { id: patientId, ...updates };
  } catch (error) {
    console.error('Error updating patient:', error);
    throw new Error('Failed to update patient. Please try again.');
  }
};

/**
 * Delete a patient (mock implementation)
 * @param {string} patientId - Patient ID
 * @returns {Promise<boolean>} Success status
 */
export const deletePatient = async (patientId) => {
  try {
    await simulateNetworkDelay(500);

    return true;
  } catch (error) {
    console.error('Error deleting patient:', error);
    throw new Error('Failed to delete patient. Please try again.');
  }
};

export default {
  fetchPatients,
  addPatient,
  updatePatient,
  deletePatient
};
