import React from 'react';
import Icon from 'components/AppIcon';

const PatientModal = ({ bed, onClose }) => {
  const { patient } = bed;
  
  const getDaysInICU = (admissionDate) => {
    return Math.floor((new Date() - admissionDate) / (1000 * 60 * 60 * 24));
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'critical':
        return 'text-error bg-error-50 border-error';
      case 'stable':
        return 'text-success bg-success-50 border-success';
      case 'improving':
        return 'text-primary bg-primary-50 border-primary';
      default:
        return 'text-text-secondary bg-background border-border';
    }
  };

  // Mock vital signs data
  const vitalSigns = {
    heartRate: 78 + Math.floor(Math.random() * 40),
    bloodPressure: `${120 + Math.floor(Math.random() * 40)}/${80 + Math.floor(Math.random() * 20)}`,
    temperature: (98.6 + (Math.random() - 0.5) * 4).toFixed(1),
    oxygenSaturation: 95 + Math.floor(Math.random() * 5),
    respiratoryRate: 16 + Math.floor(Math.random() * 8)
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-clinical">
      <div className="bg-surface rounded-clinical shadow-clinical-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Icon name="User" size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-semibold text-text-primary">
                {patient.name}
              </h2>
              <p className="text-sm text-text-secondary">
                Bed {bed.id} • Age {patient.age}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-primary-50 rounded-clinical transition-colors"
          >
            <Icon name="X" size={24} className="text-text-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Patient Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">
                Current Condition
              </label>
              <div className={`
                inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border
                ${getConditionColor(patient.condition)}
              `}>
                <Icon 
                  name={patient.condition === 'critical' ? 'AlertTriangle' : 
                        patient.condition === 'improving' ? 'TrendingUp' : 'CheckCircle'} 
                  size={16} 
                  className="mr-2" 
                />
                {patient.condition.charAt(0).toUpperCase() + patient.condition.slice(1)}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">
                Length of Stay
              </label>
              <div className="text-lg font-semibold text-text-primary">
                {getDaysInICU(patient.admissionDate)} days
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">
                Admission Date
              </label>
              <div className="text-lg font-semibold text-text-primary">
                {patient.admissionDate.toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Vital Signs */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Current Vital Signs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-primary-50 rounded-clinical p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Heart" size={20} className="text-error" />
                  <span className="text-sm font-medium text-text-secondary">Heart Rate</span>
                </div>
                <div className="text-xl font-bold text-text-primary">
                  {vitalSigns.heartRate} <span className="text-sm font-normal">bpm</span>
                </div>
              </div>

              <div className="bg-primary-50 rounded-clinical p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Activity" size={20} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">Blood Pressure</span>
                </div>
                <div className="text-xl font-bold text-text-primary">
                  {vitalSigns.bloodPressure} <span className="text-sm font-normal">mmHg</span>
                </div>
              </div>

              <div className="bg-primary-50 rounded-clinical p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Thermometer" size={20} className="text-warning" />
                  <span className="text-sm font-medium text-text-secondary">Temperature</span>
                </div>
                <div className="text-xl font-bold text-text-primary">
                  {vitalSigns.temperature}°F
                </div>
              </div>

              <div className="bg-primary-50 rounded-clinical p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Droplets" size={20} className="text-secondary" />
                  <span className="text-sm font-medium text-text-secondary">O2 Saturation</span>
                </div>
                <div className="text-xl font-bold text-text-primary">
                  {vitalSigns.oxygenSaturation}%
                </div>
              </div>

              <div className="bg-primary-50 rounded-clinical p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Wind" size={20} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">Respiratory Rate</span>
                </div>
                <div className="text-xl font-bold text-text-primary">
                  {vitalSigns.respiratoryRate} <span className="text-sm font-normal">rpm</span>
                </div>
              </div>

              {patient.ventilator && (
                <div className="bg-warning-50 rounded-clinical p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Wind" size={20} className="text-warning" />
                    <span className="text-sm font-medium text-text-secondary">Ventilator</span>
                  </div>
                  <div className="text-xl font-bold text-warning">
                    Active
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 pt-4 border-t border-border">
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-white rounded-clinical hover:bg-primary-700 transition-colors">
              <Icon name="FileText" size={20} />
              <span>View Full Chart</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-secondary text-white rounded-clinical hover:bg-secondary-600 transition-colors">
              <Icon name="UserCheck" size={20} />
              <span>Discharge Planning</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-surface border border-border text-text-primary rounded-clinical hover:bg-primary-50 transition-colors">
              <Icon name="ArrowRightLeft" size={20} />
              <span>Transfer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientModal;