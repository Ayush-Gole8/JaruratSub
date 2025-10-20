import { useState } from 'react';
import { User, Mail, Phone, MapPin, Heart, Activity } from 'react-feather';
import Input from '../common/Input';
import Button from '../common/Button';
import { usePatientContext } from '../../hooks/usePatientContext';

/**
 * AddPatientForm Component
 * Form to add new patient with validation
 */
const AddPatientForm = ({ onClose }) => {
  const { addPatient } = usePatientContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    contact: '',
    address: '',
    primaryPhysician: '',
    recentDiagnosis: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || formData.age < 0 || formData.age > 150) {
      newErrors.age = 'Valid age is required (0-150)';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.contact.trim()) newErrors.contact = 'Contact is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.primaryPhysician.trim()) newErrors.primaryPhysician = 'Physician is required';
    if (!formData.recentDiagnosis.trim()) newErrors.recentDiagnosis = 'Diagnosis is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const result = await addPatient({
        ...formData,
        age: parseInt(formData.age, 10)
      });

      if (result.success) {
        // Reset form
        setFormData({
          name: '',
          age: '',
          email: '',
          contact: '',
          address: '',
          primaryPhysician: '',
          recentDiagnosis: ''
        });
        setErrors({});
        
        // Close modal immediately and show success
        onClose();
        
        // Show success message after a brief delay for smooth UX
        setTimeout(() => {
          alert(`✅ Patient "${result.patient.name}" has been added successfully!`);
        }, 300);
      } else {
        alert(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      alert('❌ Failed to add patient. Please try again.');
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          icon={User}
          required
          error={errors.name}
        />

        <Input
          label="Age"
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="45"
          icon={User}
          required
          error={errors.age}
        />

        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john.doe@example.com"
          icon={Mail}
          required
          error={errors.email}
        />

        <Input
          label="Contact"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          icon={Phone}
          required
          error={errors.contact}
        />
      </div>

      <Input
        label="Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="123 Main St, Anytown, USA"
        icon={MapPin}
        required
        error={errors.address}
      />

      <Input
        label="Primary Physician"
        name="primaryPhysician"
        value={formData.primaryPhysician}
        onChange={handleChange}
        placeholder="Dr. Emily White"
        icon={Heart}
        required
        error={errors.primaryPhysician}
      />

      <Input
        label="Recent Diagnosis"
        name="recentDiagnosis"
        value={formData.recentDiagnosis}
        onChange={handleChange}
        placeholder="Hypertension"
        icon={Activity}
        required
        error={errors.recentDiagnosis}
      />

      <div className="flex space-x-4 pt-4">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding Patient...' : 'Add Patient'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          fullWidth
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default AddPatientForm;
