import React from 'react';
import Icon from 'components/AppIcon';
import VitalChart from './VitalChart';

const PatientCard = ({ patient, isExpanded, onClick, getStatusColor }) => {
  const getVitalStatus = (vital, normal) => {
    if (Array.isArray(normal)) {
      if (vital < normal[0] || vital > normal[1]) {
        return vital < normal[0] * 0.8 || vital > normal[1] * 1.2 ? 'critical' : 'warning';
      }
    }
    return 'normal';
  };

  const getVitalColor = (status) => {
    switch (status) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-success';
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'critical':
        return 'bg-error text-white';
      case 'stable':
        return 'bg-success text-white';
      case 'improving':
        return 'bg-secondary text-white';
      default:
        return 'bg-text-secondary text-white';
    }
  };

  const hrStatus = getVitalStatus(patient.vitals.heartRate.current, patient.vitals.heartRate.normal);
  const o2Status = getVitalStatus(patient.vitals.oxygenSat.current, patient.vitals.oxygenSat.normal);
  const rrStatus = getVitalStatus(patient.vitals.respRate.current, patient.vitals.respRate.normal);

  return (
    <div 
      className={`bg-background rounded-clinical border-2 transition-all duration-150 cursor-pointer hover:shadow-clinical-lg ${
        patient.status === 'critical' ? 'border-error' : 'border-border hover:border-primary'
      }`}
      onClick={onClick}
    >
      <div className="p-4">
        {/* Patient Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="font-heading font-semibold text-text-primary">{patient.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(patient.status)}`}>
                {patient.status}
              </span>
            </div>
            <div className="text-sm text-text-secondary space-y-1">
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} />
                <span>{patient.room}</span>
                <span>•</span>
                <span>Age {patient.age}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} />
                <span>Updated {Math.floor((Date.now() - patient.lastUpdate) / 1000)}s ago</span>
              </div>
            </div>
          </div>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={20} 
            className="text-text-secondary" 
          />
        </div>

        {/* Vital Signs Summary */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className={`text-lg font-bold ${getVitalColor(hrStatus)}`}>
              {patient.vitals.heartRate.current}
            </div>
            <div className="text-xs text-text-secondary">HR (bpm)</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getVitalColor(o2Status)}`}>
              {patient.vitals.oxygenSat.current}%
            </div>
            <div className="text-xs text-text-secondary">SpO2</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getVitalColor(rrStatus)}`}>
              {patient.vitals.respRate.current}
            </div>
            <div className="text-xs text-text-secondary">RR</div>
          </div>
        </div>

        {/* Mini Charts */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <VitalChart
            data={patient.vitals.heartRate.history}
            label="Heart Rate"
            color={hrStatus === 'critical' ? '#DC2626' : hrStatus === 'warning' ? '#D97706' : '#16A34A'}
            height={40}
          />
          <VitalChart
            data={patient.vitals.oxygenSat.history}
            label="Oxygen Sat"
            color={o2Status === 'critical' ? '#DC2626' : o2Status === 'warning' ? '#D97706' : '#16A34A'}
            height={40}
          />
        </div>

        {/* Equipment Status */}
        <div className="flex flex-wrap gap-1">
          {patient.equipment.map((equipment, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary-50 text-primary text-xs rounded-clinical"
            >
              {equipment}
            </span>
          ))}
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-border p-4 bg-primary-50">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Condition</h4>
              <p className="text-sm text-text-secondary">{patient.condition}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-text-primary mb-2">Detailed Vitals</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Blood Pressure:</span>
                  <span className="ml-2 font-medium">
                    {patient.vitals.bloodPressure.systolic}/{patient.vitals.bloodPressure.diastolic} mmHg
                  </span>
                </div>
                <div>
                  <span className="text-text-secondary">Temperature:</span>
                  <span className="ml-2 font-medium">{patient.vitals.temperature.current}°C</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-primary text-white px-3 py-2 rounded-clinical text-sm font-medium hover:bg-primary-700 transition-colors duration-150">
                View Full Chart
              </button>
              <button className="flex-1 bg-surface border border-border text-text-primary px-3 py-2 rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150">
                Add Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientCard;