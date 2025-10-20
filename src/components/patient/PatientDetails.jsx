import { User, Mail, Phone, MapPin, Calendar, Heart, Activity } from 'react-feather';

/**
 * PatientDetails Component
 * Displays comprehensive patient information inside a modal
 */
const PatientDetails = ({ patient }) => {
  if (!patient) return null;

  const detailItems = [
    { icon: User, label: 'Full Name', value: patient.name },
    { icon: User, label: 'Age', value: `${patient.age} years old` },
    { icon: Mail, label: 'Email', value: patient.email },
    { icon: Phone, label: 'Contact', value: patient.contact },
    { icon: MapPin, label: 'Address', value: patient.address },
    { icon: Calendar, label: 'Joined Date', value: new Date(patient.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
    { icon: Heart, label: 'Primary Physician', value: patient.primaryPhysician },
    { icon: Activity, label: 'Recent Diagnosis', value: patient.recentDiagnosis }
  ];

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <div className="text-center pb-6 border-b border-gray-200">
        <div className="w-24 h-24 bg-gradient-to-br from-primary-900 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <User size={48} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{patient.name}</h2>
        <p className="text-gray-500">Patient ID: {patient.id}</p>
      </div>

      {/* Patient Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {detailItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div 
              key={index} 
              className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                  <Icon size={20} className="text-primary-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                    {item.label}
                  </p>
                  <p className="text-base font-semibold text-gray-900 break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Information Section */}
      <div className="bg-secondary-50 border border-secondary-200 rounded-xl p-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <Activity size={20} className="mr-2 text-secondary-600" />
          Medical Summary
        </h3>
        <div className="space-y-2">
          <p className="text-sm text-gray-700">
            <span className="font-medium">Current Diagnosis:</span> {patient.recentDiagnosis}
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-medium">Under Care Of:</span> {patient.primaryPhysician}
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-medium">Patient Since:</span> {new Date(patient.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
