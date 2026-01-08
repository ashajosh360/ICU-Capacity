import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const EmergencyEscalation = () => {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);

  const emergencyContacts = [
    { name: 'Dr. Sarah Johnson', role: 'ICU Director', phone: '(555) 0123' },
    { name: 'Nurse Manager', role: 'Charge Nurse', phone: '(555) 0124' },
    { name: 'Emergency Response', role: 'Code Team', phone: '(555) 0911' }
  ];

  const handleEmergencyToggle = () => {
    setIsEmergencyMode(!isEmergencyMode);
    if (!isEmergencyMode) {
      // Simulate emergency escalation
      console.log('Emergency escalation activated');
    }
  };

  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Phone" size={20} className="text-error" />
        <h3 className="font-heading font-semibold text-text-primary">Emergency Escalation</h3>
      </div>

      {/* Emergency Button */}
      <button
        onClick={handleEmergencyToggle}
        className={`w-full p-4 rounded-clinical font-bold text-white transition-all duration-150 mb-4 ${
          isEmergencyMode 
            ? 'bg-error hover:bg-red-700 pulse-critical' :'bg-error hover:bg-red-700'
        }`}
      >
        <div className="flex items-center justify-center space-x-2">
          <Icon name="AlertTriangle" size={20} />
          <span>{isEmergencyMode ? 'EMERGENCY ACTIVE' : 'ACTIVATE EMERGENCY'}</span>
        </div>
      </button>

      {/* Quick Contacts */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-text-secondary mb-2">Quick Contacts</h4>
        {emergencyContacts.map((contact, index) => (
          <button
            key={index}
            className="w-full p-2 text-left rounded-clinical hover:bg-primary-50 transition-colors duration-150 border border-border"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-text-primary">{contact.name}</div>
                <div className="text-xs text-text-secondary">{contact.role}</div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-text-secondary">{contact.phone}</span>
                <Icon name="Phone" size={14} className="text-primary" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {isEmergencyMode && (
        <div className="mt-4 p-3 bg-error-50 rounded-clinical border border-error-100">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error" />
            <span className="text-sm font-medium text-error">Emergency mode activated</span>
          </div>
          <p className="text-xs text-error mt-1">All emergency contacts have been notified</p>
        </div>
      )}
    </div>
  );
};

export default EmergencyEscalation;