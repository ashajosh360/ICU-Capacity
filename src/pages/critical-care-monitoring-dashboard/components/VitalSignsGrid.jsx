import React from 'react';
import Icon from 'components/AppIcon';
import PatientCard from './PatientCard';

const VitalSignsGrid = ({ patients, expandedPatient, onPatientClick, getStatusColor }) => {
  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-4 lg:p-6 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 lg:mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary-50 rounded-clinical flex-shrink-0">
            <Icon name="Heart" size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg lg:text-xl font-heading font-bold text-text-primary">Patient Vital Signs</h2>
            <p className="text-xs lg:text-sm text-text-secondary">Real-time monitoring dashboard</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 lg:space-x-4 text-xs lg:text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full flex-shrink-0"></div>
            <span className="text-text-secondary whitespace-nowrap">Normal</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full flex-shrink-0"></div>
            <span className="text-text-secondary whitespace-nowrap">Warning</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full pulse-critical flex-shrink-0"></div>
            <span className="text-text-secondary whitespace-nowrap">Critical</span>
          </div>
        </div>
      </div>

      {/* Improved responsive grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 auto-rows-fr">
        {patients?.map((patient) => (
          <PatientCard
            key={patient?.id}
            patient={patient}
            isExpanded={expandedPatient === patient?.id}
            onClick={() => onPatientClick?.(patient?.id)}
            getStatusColor={getStatusColor}
          />
        ))}
      </div>

      {/* Empty state */}
      {!patients || patients.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Icon name="Heart" size={48} className="text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No Patient Data Available</h3>
          <p className="text-text-secondary max-w-md">
            Patient vital signs will appear here when monitoring equipment is connected and data is available.
          </p>
        </div>
      )}
    </div>
  );
};

export default VitalSignsGrid;